/* Form đặt lịch — từng câu một, bắt buộc điền hết. */
function normPhone(s) {
  var t = String(s || '').replace(/[\s.\-()]/g, '');
  if (t.indexOf('0084') === 0) t = t.slice(2);
  if (t.indexOf('+84') === 0) t = '0' + t.slice(3);
  else if (t.indexOf('84') === 0 && t.length >= 11) t = '0' + t.slice(2);
  return t;
}

function validPhone(s) {
  return /^0[0-9]{9}$/.test(normPhone(s));
}

function validEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || '').trim());
}

function CoachingForm() {
  const C = window.COACHING;
  const F = C.form;
  const steps = F.steps;
  const [i, setI] = React.useState(0);
  const [vals, setVals] = React.useState({});
  const [other, setOther] = React.useState('');
  const [err, setErr] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [held, setHeld] = React.useState(false);
  const inputRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const step = steps[i];
  const total = steps.length;

  function clearTimer() {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
  }

  React.useEffect(() => {
    clearTimer();
    setErr('');
    const v = vals[steps[i].key] || '';
    setOther(v.indexOf('Khác:') === 0 ? v.slice(5).trim() : '');
    const t = setTimeout(function () { if (inputRef.current) inputRef.current.focus(); }, 80);
    return function () { clearTimeout(t); clearTimer(); };
  }, [i]);

  function setVal(k, v) {
    setVals(function (prev) {
      const next = Object.assign({}, prev);
      next[k] = v;
      return next;
    });
  }

  function currentValue() {
    const v = (vals[step.key] || '').trim();
    if (step.allowOther && (v === 'Khác' || v.indexOf('Khác:') === 0)) {
      const note = other.trim() || (v.indexOf('Khác:') === 0 ? v.slice(5).trim() : '');
      return note ? ('Khác: ' + note) : '';
    }
    return v;
  }

  function valid() {
    const v = currentValue();
    if (!v) return false;
    if (step.type === 'tel') return validPhone(v);
    if (step.type === 'email') return validEmail(v);
    if (step.type === 'text') return v.length >= 2;
    return true;
  }

  function goNext(e) {
    if (e) e.preventDefault();
    if (busy) return;
    if (!valid()) { setErr(F.errorVal); return; }
    const v = currentValue();
    setVal(step.key, v);
    setErr('');
    if (i < total - 1) setI(i + 1);
    else submit(Object.assign({}, vals, { [step.key]: v }));
  }

  function goBack() {
    if (i === 0 || busy) return;
    clearTimer();
    setErr('');
    setI(i - 1);
  }

  function pick(opt) {
    if (busy) return;
    clearTimer();
    setVal(step.key, opt);
    setErr('');
    if (opt === 'Khác') return;
    if (i >= total - 1) return;
    timerRef.current = setTimeout(function () { setI(i + 1); }, 200);
  }

  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      goNext();
    }
  }

  function submit(payload) {
    if (busy) return;
    const api = (C.apiUrl || '').trim();
    if (!api) { setHeld(true); return; }
    setBusy(true);
    setErr('');
    const body = {
      name: payload.name,
      phone: normPhone(payload.phone),
      email: payload.email.trim(),
      brand: payload.brand,
      industry: payload.industry,
      revenue: payload.revenue,
      stuck: payload.stuck,
      audit_goal: payload.audit_goal,
      call_window: payload.call_window
    };
    const url = /\/book$/.test(api.replace(/\/$/, '')) ? api.replace(/\/$/, '') : api.replace(/\/$/, '') + '/book';
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = {};
        try { j = t ? JSON.parse(t) : {}; } catch (err2) {}
        return { ok: r.ok, j: j };
      });
    }).then(function (res) {
      setBusy(false);
      if (!res.ok) { setErr((res.j && res.j.error) || F.errorNet); return; }
      setDone(true);
    }).catch(function () {
      setBusy(false);
      setErr(F.errorNet);
    });
  }

  if (done || held) {
    return (
      <div className="cf-done">
        <h3>{held ? F.heldTitle : F.thanksTitle}</h3>
        <p>{held ? F.heldBody : F.thanksBody}</p>
        {held && F.heldCta ? (
          <a className="hero-cta" href={F.heldCta.h} target="_blank" rel="noopener noreferrer" style={{marginTop: 28}}>
            <span>{F.heldCta.x}</span>
          </a>
        ) : null}
      </div>
    );
  }

  const raw = vals[step.key] || '';
  const selected = raw.indexOf('Khác:') === 0 ? 'Khác' : raw;
  const showOther = step.allowOther && selected === 'Khác';
  const last = i === total - 1;

  return (
    <form className="cf" onSubmit={goNext} noValidate>
      <div className="cf-gift">
        <h3>{F.h2}</h3>
        <p>{F.gift}</p>
        <div className="cf-scarce">{F.scarcity(C.slotsPerWeek)}</div>
      </div>
      <div className="cf-meta">
        <span>Câu {i + 1} / {total}</span>
        <span>Bắt buộc điền hết</span>
      </div>
      <div className="cf-bar" aria-hidden="true"><i style={{width: ((i + (valid() ? 1 : 0)) / total * 100) + '%'}}></i></div>
      <h3 className="cf-q" key={step.key}>{step.q}</h3>
      {step.type === 'choice' ? (
        <div>
          <div className="cf-chips" role="group" aria-label={step.q}>
            {step.options.concat(step.allowOther ? ['Khác'] : []).map(opt => (
              <button key={opt} type="button" className="cf-chip" data-on={selected === opt ? '1' : '0'}
                aria-pressed={selected === opt ? 'true' : 'false'}
                onClick={() => pick(opt)}>{opt}</button>
            ))}
          </div>
          {showOther ? (
            <input ref={inputRef} className="cf-field" style={{marginTop: 22}} placeholder={F.otherPh}
              value={other} onChange={e => { setOther(e.target.value); setErr(''); }} onKeyDown={onKey} />
          ) : null}
        </div>
      ) : (
        <input ref={inputRef} className="cf-field"
          type={step.type === 'email' ? 'email' : step.type === 'tel' ? 'tel' : 'text'}
          inputMode={step.inputMode || 'text'} autoComplete={step.auto || 'off'} placeholder={step.ph || ''}
          value={selected} onChange={e => { setVal(step.key, e.target.value); setErr(''); }} onKeyDown={onKey} />
      )}
      <div className="cf-err" role="alert" aria-live="polite">{err}</div>
      <div className="cf-nav">
        <button type="button" className="cf-btn cf-btn-ghost" onClick={goBack} disabled={i === 0 || busy}>{F.back}</button>
        <span className="cf-hint">{step.type === 'choice' && !showOther && !last ? '' : (last ? F.submitHint : F.enterHint)}</span>
        <button type="submit" className="cf-btn cf-btn-gold" disabled={busy}>
          {busy ? F.sending : (last ? F.submit : F.next)}
        </button>
      </div>
    </form>
  );
}

window.CoachingForm = CoachingForm;
window.COACHING_FORM_TEST = { normPhone: normPhone, validPhone: validPhone, validEmail: validEmail };
