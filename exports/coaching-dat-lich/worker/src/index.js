/**
 * Cloudflare Worker — nhận POST /book, ghi D1, optionally forward Google Apps Script.
 *
 * wrangler d1 create coaching-leads
 * dán database_id vào wrangler.toml
 * wrangler d1 execute coaching-leads --file=schema.sql --remote
 * wrangler secret put SHEET_WEBHOOK   # optional
 * wrangler deploy
 */
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS, GET',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400'
};

const KEYS = ['name', 'phone', 'email', 'brand', 'industry', 'revenue', 'stuck', 'audit_goal', 'call_window'];

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, CORS)
  });
}

function clean(s) {
  return String(s == null ? '' : s).trim().slice(0, 500);
}

function normPhone(s) {
  let t = String(s == null ? '' : s).replace(/[\s.\-()]/g, '');
  if (t.indexOf('0084') === 0) t = t.slice(2);
  if (t.indexOf('+84') === 0) t = '0' + t.slice(3);
  else if (t.indexOf('84') === 0 && t.length >= 11) t = '0' + t.slice(2);
  return t;
}

function validate(b) {
  const out = {};
  for (let i = 0; i < KEYS.length; i++) {
    const k = KEYS[i];
    out[k] = clean(b[k]);
    if (!out[k]) return { error: 'Thiếu trường: ' + k };
  }
  const phone = normPhone(out.phone);
  if (!/^0[0-9]{9}$/.test(phone)) return { error: 'Số điện thoại không hợp lệ' };
  out.phone = phone;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(out.email)) return { error: 'Email không hợp lệ' };
  if (out.name.length < 2 || out.brand.length < 2) return { error: 'Tên hoặc thương hiệu quá ngắn' };
  return { ok: out };
}

async function book(request, env) {
  let raw;
  try { raw = await request.json(); }
  catch (e) { return json({ error: 'JSON không đọc được' }, 400); }

  const v = validate(raw);
  if (v.error) return json({ error: v.error }, 400);
  const d = v.ok;
  if (!env.DB) return json({ error: 'D1 chưa bind (DB)' }, 500);

  const id = crypto.randomUUID();
  const created = new Date().toISOString();
  const ua = (request.headers.get('User-Agent') || '').slice(0, 400);
  const ip = request.headers.get('CF-Connecting-IP') || '';

  await env.DB.prepare(
    `INSERT INTO leads (id, created_at, name, phone, email, brand, industry, revenue, stuck, audit_goal, call_window, status, user_agent, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`
  ).bind(id, created, d.name, d.phone, d.email, d.brand, d.industry, d.revenue, d.stuck, d.audit_goal, d.call_window, ua, ip).run();

  let sheet = 'skipped';
  const hook = env.SHEET_WEBHOOK;
  if (hook) {
    try {
      const sr = await fetch(hook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.assign({ id: id, created_at: created, status: 'new' }, d))
      });
      sheet = sr.ok ? 'ok' : ('http_' + sr.status);
    } catch (e) {
      sheet = 'error';
    }
  }

  return json({ ok: true, id: id, sheet: sheet }, 201);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return json({ ok: true, service: 'coaching-dat-lich' });
    }
    if (request.method === 'POST' && (url.pathname === '/book' || url.pathname === '/')) {
      try { return await book(request, env); }
      catch (e) { return json({ error: 'Không ghi được lead' }, 500); }
    }
    return json({ error: 'Not found' }, 404);
  }
};
