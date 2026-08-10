/* Sales page — khối 9 → 13 */
const {H3, Section, Kicker, Chapter, Lede, ImageBreak, Slot, SlotRow, H2, P, Paras, Pull, Btn, Rule, M} = window.SP_UI;
const SPC = window.SP;

/* ── KHỐI 9 · Offer ── */
function Offer({layout, ch}) {
  const B = SPC.offer;
  const stacked = layout === 'stacked';
  return (
    <Section tone="ink" id="offer">
      {ch ? <Chapter {...ch} tone="ink"/> : null}
      <H2 tone="ink">{B.h2}</H2>
      <Lede tone="ink">{B.intro}</Lede>
      <div style={{display: 'grid', gridTemplateColumns: stacked ? '1fr' : 'repeat(auto-fit,minmax(320px,1fr))', gap: 20, margin: '40px 0 20px'}}>
        {B.plans.map(p => (
          <div key={p.key} style={{background: p.highlight ? 'var(--ed-bone)' : 'transparent',
            border: '1px solid ' + (p.highlight ? 'var(--ed-bone)' : 'var(--ed-rule-dark)'),
            color: p.highlight ? 'var(--ed-text)' : 'var(--ed-text-on-dark)',
            padding: 'clamp(28px,3.4vw,42px)', display: 'flex', flexDirection: 'column'}}>
            <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 600,
              color: p.highlight ? 'var(--ed-gold)' : 'var(--ed-gold-on-dark)', marginBottom: 14}}>{p.eyebrow}</div>
            <div style={{fontSize: 'clamp(26px,3vw,34px)', fontWeight: 700, letterSpacing: '-.02em', marginBottom: 10}}>{p.name}</div>
            <div style={{fontSize: 'clamp(28px,3.2vw,38px)', fontWeight: 700, color: p.highlight ? 'var(--ed-gold)' : 'var(--ed-gold-on-dark)', lineHeight: 1}}>{p.price}</div>
            <div style={{fontSize: 12, marginTop: 6, color: p.highlight ? 'var(--ed-text-faint)' : 'var(--ed-text-on-dark-dim)'}}>Giá chưa bao gồm VAT 8%</div>
            <div style={{fontSize: 15, lineHeight: 1.6, marginTop: 12, marginBottom: p.highlight ? 14 : 26,
              color: p.highlight ? 'var(--ed-text-secondary)' : 'var(--ed-text-on-dark-dim)'}}>{p.note}</div>
            {p.highlight ? <div style={{fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', fontWeight: 600,
              color: 'var(--ed-gold)', border: '1px solid var(--ed-gold)', padding: '9px 12px', marginBottom: 26,
              textAlign: 'center', lineHeight: 1.5}}>{SPC.seats}</div> : null}
            <ul style={{listStyle: 'none', margin: '0 0 30px', padding: 0, flex: 1}}>
              {p.features.map((f, i) => (
                <li key={i} style={{position: 'relative', paddingLeft: 26, fontSize: 19, lineHeight: 1.65, marginBottom: 14,
                  color: p.highlight ? 'var(--ed-text-secondary)' : 'var(--ed-text-on-dark-dim)'}}>
                  <span style={{position: 'absolute', left: 0, color: p.highlight ? 'var(--ed-gold)' : 'var(--ed-gold-on-dark)', fontWeight: 700}}>—</span>{f}
                </li>
              ))}
            </ul>
            <a href="#dangky" style={{display: 'block', textAlign: 'center', textDecoration: 'none', fontSize: 12, fontWeight: 700,
              letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 24px', lineHeight: 1.4,
              background: p.highlight ? 'var(--ed-ink)' : 'transparent',
              color: p.highlight ? 'var(--ed-bone)' : 'var(--ed-text-on-dark)',
              border: '1px solid ' + (p.highlight ? 'var(--ed-ink)' : 'rgba(244,240,230,.45)')}}>{p.cta}</a>
          </div>
        ))}
      </div>
      <Rule tone="ink"/>
      <Bonuses/>
      <Rule tone="ink"/>
      <H3>{B.chooseTitle}</H3>
      <Paras items={B.choose} tone="ink" />

    </Section>
  );
}

function Bonuses() {
  const B = SPC.offer;
  return (
    <div style={{margin: '0 0 56px'}}>
      <h3 className="rv" style={{fontSize: 'clamp(20px,2.4vw,28px)', fontWeight: 700, margin: '0 0 14px', maxWidth: MEASURE, ...CENTER}}>{B.bonusTitle}</h3>
      <p className="rv" style={{fontSize: 19, lineHeight: 1.8, color: 'var(--ed-text-on-dark-dim)', margin: '0 0 40px', maxWidth: MEASURE, ...CENTER}}>{B.bonusSub}</p>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 28, maxWidth: MEASURE, ...CENTER}}>
        {B.bonuses.map((g, i) => (
          <div key={i} className="rv" style={{display: 'flex', flexDirection: 'column', gap: 16}}>
            <img src={'../../assets/img/' + g.img} alt="" loading="lazy"
              style={{width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', display: 'block',
                border: '1px solid rgba(244,240,230,.14)'}}/>
            <div>
              <div style={{fontSize: 11.5, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-gold-on-dark)', marginBottom: 8}}>{g.tag}</div>
              <div style={{fontSize: 18, fontWeight: 700, lineHeight: 1.35, marginBottom: 10}}>{g.name}</div>
              <div style={{fontSize: 15, lineHeight: 1.75, color: 'var(--ed-text-on-dark-dim)'}}>{g.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── KHỐI 10 · Bảo chứng ── */
function Guarantee({version}) {
  const B = SPC.guarantee;
  const A = B.versionA;
  return (
    <Section>
      <H2>{B.h2}</H2>
      <Paras items={B.intro}/>
      <Pull>{B.quote}</Pull>
      <P style={{fontWeight: 600, color: 'var(--ed-text)'}}>{B.lead}</P>
      {version === 'B' ? (
        <div style={{background: 'var(--ed-paper)', padding: 'clamp(26px,3.4vw,40px)', margin: '28px 0 40px'}}>
          <Paras items={B.versionB.body} size={19}/>
        </div>
      ) : (
        <>
          <div style={{margin: '28px 0 36px', maxWidth: MEASURE, ...CENTER}}>
            {A.items.map((it, i) => (
              <div key={i} style={{padding: '30px 0', borderTop: '1px solid var(--ed-rule)',
                borderBottom: i === A.items.length - 1 ? '1px solid var(--ed-rule)' : 'none'}}>
                <div style={{display: 'flex', gap: 14, alignItems: 'baseline', flexWrap: 'wrap', margin: '0 0 12px'}}>
                  <span style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 26, color: 'var(--ed-gold)', lineHeight: 1}}>{it.n}</span>
                  <h3 style={{fontSize: 'clamp(19px,2.2vw,24px)', fontWeight: 700, lineHeight: 1.35, margin: 0}}>{it.t}</h3>
                  {it.tag ? <span style={{fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 600,
                    color: 'var(--ed-gold)', border: '1px solid var(--ed-gold)', padding: '5px 10px', whiteSpace: 'nowrap'}}>{it.tag}</span> : null}
                </div>
                <div>
                  <p style={{fontSize: 19, lineHeight: 1.75, margin: 0, color: 'var(--ed-text-secondary)'}}>{it.d}</p>
                  {it.cond ? (
                    <ul style={{listStyle: 'none', margin: '18px 0 0', padding: 0}}>
                      {it.cond.map((c, j) => (
                        <li key={j} style={{position: 'relative', paddingLeft: 26, fontSize: 17, lineHeight: 1.7, marginBottom: 8, color: 'var(--ed-text-faint)'}}>
                          <span style={{position: 'absolute', left: 0, color: 'var(--ed-gold)', fontWeight: 700}}>—</span>{c}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      <Paras items={B.close}/>
      <div style={{marginTop: 32, maxWidth: 720, marginLeft: 'auto', marginRight: 'auto'}}><Btn loc="chot-offer">Đăng ký để nhận ưu đãi hôm nay</Btn></div>
    </Section>
  );
}

/* ── KHỐI 11 · Số lượng có hạn ── */
function Scarcity() {
  const B = SPC.scarcity;
  return (
    <Section tone="paper">
      <H2>{B.h2}</H2>
      <Paras items={B.body}/>
      <figure style={{margin: '44px auto 0', maxWidth: 900}}>
        <img src="../../assets/img/about-webinar.avif" alt="" style={{width: '100%', height: 'clamp(240px,32vw,440px)', objectFit: 'cover', display: 'block'}}/>
        <figcaption style={{marginTop: 14, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>Một buổi chữa bài của lớp Professional</figcaption>
      </figure>
    </Section>
  );
}

/* ── Danh sách từ chối ── */
function Reject() {
  const B = SPC.reject;
  return (
    <Section tone="ink">
      <H2 tone="ink">{B.h2}</H2>
      <Paras items={B.intro} tone="ink"/>
      <div style={{marginTop: 42, maxWidth: MEASURE, ...CENTER}}>
        {B.items.map((it, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '44px 1fr', gap: 22,
            padding: '28px 0', borderTop: '1px solid rgba(244,240,230,.14)',
            borderBottom: i === B.items.length - 1 ? '1px solid rgba(244,240,230,.14)' : 'none'}}>
            <div style={{fontSize: 19, color: 'var(--ed-gold-on-dark)', lineHeight: 1.2}}>✕</div>
            <div>
              <h3 style={{margin: 0, fontSize: 19, fontWeight: 700, lineHeight: 1.35, color: 'var(--ed-text-on-dark)'}}>{it.t}</h3>
              <p style={{margin: '12px 0 0', fontSize: 19, lineHeight: 1.8, color: 'var(--ed-text-on-dark-dim)'}}>{it.d}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── KHỐI 12 · CTA ── */
function Closing() {
  const B = SPC.close;
  const plans = SPC.offer.plans;
  return (
    <Section id="dangky">
      <H2>{B.h2}</H2>
      <Paras items={B.body}/>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16, margin: '36px 0 30px', maxWidth: MEASURE, ...CENTER}}>
        {[plans[1], plans[0]].map(p => (
          <a key={p.key} href="#dangky" style={{display: 'block', textDecoration: 'none', padding: 'clamp(24px,3vw,32px)',
            background: p.highlight ? 'var(--ed-ink)' : 'transparent', color: p.highlight ? 'var(--ed-bone)' : 'var(--ed-text)',
            border: '1px solid var(--ed-ink)'}}>
            <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 12,
              color: p.highlight ? 'var(--ed-gold-on-dark)' : 'var(--ed-gold)'}}>{p.name}</div>
            <div style={{fontSize: 'clamp(24px,3vw,32px)', fontWeight: 700, letterSpacing: '-.02em'}}>{p.price}</div>
            <div style={{fontSize: 15, marginTop: 10, opacity: .8}}>{p.note}</div>
          </a>
        ))}
      </div>
      <Paras items={B.after}/>
      <Rule/>
      <div style={{fontSize: 'clamp(20px,2.4vw,26px)', fontWeight: 700, marginBottom: 16, maxWidth: 720, marginLeft: 'auto', marginRight: 'auto'}}>{B.consultCta}</div>
      <P >{B.consultNote}</P>
      <div style={{marginTop: 24, maxWidth: 720, marginLeft: 'auto', marginRight: 'auto'}}><Btn kind="ghost" href="#dangky" loc="tu-van-1-1">Đặt lịch tư vấn 1-1</Btn></div>
    </Section>
  );
}

/* ── KHỐI 13 · FAQ + P.S. ── */
function FaqRow({q, a, open, onToggle}) {
  return (
    <div style={{borderBottom: '1px solid var(--ed-rule)'}}>
      <button onClick={onToggle} style={{width: '100%', background: 'none', border: 'none', cursor: 'pointer',
        fontFamily: 'var(--font-sans)', fontSize: 'clamp(17px,2vw,20px)', fontWeight: 600, color: 'var(--ed-text)',
        padding: '24px 0', display: 'flex', justifyContent: 'space-between', gap: 20, textAlign: 'left', lineHeight: 1.45}}>
        <span>{q}</span>
        <span style={{fontSize: 24, color: 'var(--ed-gold)', fontWeight: 300, lineHeight: 1, flexShrink: 0,
          display: 'inline-block', transform: open ? 'rotate(45deg)' : 'none',
          transition: 'transform .55s cubic-bezier(.16,1,.3,1)'}}>+</span>
      </button>
      <div style={{maxHeight: open ? 900 : 0, overflow: 'hidden',
        transition: 'max-height .6s cubic-bezier(.16,1,.3,1)'}}>
        <p style={{fontSize: 19, lineHeight: 1.8, color: 'var(--ed-text-secondary)', margin: '0 0 26px',
          maxWidth: '68ch', opacity: open ? 1 : 0, transition: 'opacity .5s ease ' + (open ? '.15s' : '0s')}}>{window.rich ? window.rich(a) : a}</p>
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = React.useState(-1);
  return (
    <Section tone="paper">
      <H2>Những điều mọi người hay hỏi</H2>
      <div>{SPC.faq.map((f, i) => <FaqRow key={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)}/>)}</div>
    </Section>
  );
}

function Ps() {
  const B = SPC.ps;
  return (
    <Section tone="ink">
      <Kicker tone="ink">{B.label}</Kicker>
      <Paras items={B.body} tone="ink" size={19}/>
      <div style={{marginTop: 34, display: 'flex', gap: 14, flexWrap: 'wrap', maxWidth: MEASURE, ...CENTER}}>
        <a href="#dangky" style={{display: 'inline-block', textDecoration: 'none', fontSize: 12, fontWeight: 700,
          letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 38px', background: 'var(--ed-gold)', color: '#fff'}}>Đăng ký ngay</a>
      </div>
      <div style={{marginTop: 40, fontSize: 19, color: 'var(--ed-text-on-dark-dim)', maxWidth: MEASURE, ...CENTER}}>{B.sign}</div>
    </Section>
  );
}

function StickyBar() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const h = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <div style={{position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 80, background: 'var(--ed-ink)',
      borderTop: '1px solid rgba(244,240,230,.15)', padding: '14px clamp(16px,4vw,40px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap',
      transform: show ? 'translateY(0)' : 'translateY(110%)', transition: 'transform .35s ease'}}>
      <div style={{color: 'var(--ed-text-on-dark)', fontSize: 12, lineHeight: 1.4}}>
        <strong style={{fontWeight: 700}}>Professional 15.900.000đ</strong>
        <span style={{color: 'var(--ed-text-on-dark-dim)', marginLeft: 10}}>Khai giảng 25/8 · 15–20 người</span>
      </div>
      <a href="#offer" style={{textDecoration: 'none', fontSize: 12, fontWeight: 700, letterSpacing: '.08em',
        textTransform: 'uppercase', padding: '14px 28px', background: 'var(--ed-gold)', color: '#fff'}}>Xem hai lựa chọn</a>
    </div>
  );
}

function Progress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const h = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setP(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    h();
    window.addEventListener('scroll', h);
    window.addEventListener('resize', h);
    return () => { window.removeEventListener('scroll', h); window.removeEventListener('resize', h); };
  }, []);
  return <div style={{position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'transparent', zIndex: 150}}>
    <div style={{height: '100%', width: p + '%', background: 'var(--ed-gold)'}}></div>
  </div>;
}

function Footer() {
  const cols = [
    {t: 'Liên hệ', l: [
      {x: 'Messenger', h: 'https://m.me/vietnguyenhuu'},
      {x: 'Fanpage Viet Nguyen Huu', h: 'https://www.facebook.com/vietnguyenhuu'},
      {x: '@vietnguyenhuu_', h: 'https://www.instagram.com/vietnguyenhuu_'}
    ]},
    {t: 'Pháp lý', l: [
      {x: 'Điều khoản dịch vụ', h: 'legal/terms.html'},
      {x: 'Chính sách bảo mật', h: 'legal/privacy.html'},
      {x: 'Chính sách cookie', h: 'legal/cookie.html'},
      {x: 'Chính sách hoàn tiền', h: 'legal/refund.html'}
    ]},
    {t: 'Về Việt', l: [{x: 'Câu chuyện nghề', h: 'about.html'}]}
  ];
  return (
    <footer style={{background: 'var(--ed-bone)', padding: 'clamp(56px,7vw,88px) ' + M + ' clamp(36px,4vw,52px)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 'clamp(28px,4vw,56px)', alignItems: 'start'}}>
          <div>
            <img src="../../assets/logo-mark.png" alt="Viet Nguyen Branding" style={{height: 52, marginBottom: 18}}/>
            <p style={{fontSize: 15, lineHeight: 1.7, color: 'var(--ed-text-secondary)', margin: 0, maxWidth: '30ch'}}>
              Định hướng hình ảnh cho thương hiệu tầm trung và cao cấp.
            </p>
          </div>
          {cols.map((c, i) => (
            <div key={i}>
              <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-text-faint)', marginBottom: 18}}>{c.t}</div>
              {c.l.map((it, j) => (
                <a key={j} href={it.h} target={it.h.indexOf('http') === 0 ? '_blank' : undefined} rel={it.h.indexOf('http') === 0 ? 'noopener' : undefined}
                  style={{display: 'block', fontSize: 19, lineHeight: 1.5, color: 'var(--ed-text-body)', textDecoration: 'none', padding: '9px 0'}}>{it.x}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{marginTop: 'clamp(40px,5vw,64px)', paddingTop: 26, borderTop: '1px solid var(--ed-rule)',
          display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap',
          fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>
          <span>© Viet Nguyen Branding</span>
          <span><span style={{background: 'rgba(168,144,90,.16)', padding: '2px 6px'}}>[Hộ kinh doanh · MST · Địa chỉ đăng ký]</span></span>
          <span>Lớp Professional khai giảng 25/8</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {Reject, Offer, Guarantee, Scarcity, Closing, Faq, Ps, StickyBar, Progress, Footer});
