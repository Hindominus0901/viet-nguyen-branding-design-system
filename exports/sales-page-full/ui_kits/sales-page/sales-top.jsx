/* Sales page — Viet Nguyen Branding. Conversion-first, dựng trên hệ thống editorial. */
const SP = window.SP;

/* ── nguyên thể dùng chung ── */
const M = 'clamp(24px, 5vw, 80px)';
const MEASURE = '720px';
const CENTER = {marginLeft: 'auto', marginRight: 'auto'};

/* nhấn mạnh trong nội dung: **đậm**  *nghiêng*  ==tô sáng== */
function rich(t, tone) {
  if (typeof t !== 'string') return t;
  const ink = tone === 'ink';
  return t.split(/(\*\*[^*]+\*\*|\*[^*]+\*|==[^=]+==|"[^"]+")/g).filter(Boolean).map((s, i) => {
    if (s.startsWith('**') && s.endsWith('**'))
      return <strong key={i} style={{fontWeight: 700, color: ink ? 'var(--ed-text-on-dark)' : 'var(--ed-text)'}}>{s.slice(2, -2)}</strong>;
    if (s.startsWith('==') && s.endsWith('=='))
      return <mark key={i} style={{background: ink ? 'rgba(201,169,110,.3)' : 'rgba(168,144,90,.22)',
        color: ink ? 'var(--ed-text-on-dark)' : 'var(--ed-text)', fontWeight: 600, padding: '.08em .18em',
        boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{s.slice(2, -2)}</mark>;
    if (s.startsWith('"') && s.endsWith('"') && s.length > 2)
      return <em key={i} style={{fontStyle: 'italic'}}>{s}</em>;
    if (s.startsWith('*') && s.endsWith('*'))
      return <em key={i} style={{fontStyle: 'italic'}}>{s.slice(1, -1)}</em>;
    return s;
  });
}

/* đồ hoạ: một tấm ảnh vs một chuỗi ảnh */
function ChainDiagram() {
  return (
    <div style={{margin: '52px auto', maxWidth: MEASURE, ...CENTER}}>
      <div style={{fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-gold)', marginBottom: 16}}>Cách của thương hiệu cao cấp</div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8}}>
        {Array.from({length: 9}).map((_, i) => (
          <div key={i} style={{aspectRatio: '1 / 1', overflow: 'hidden'}}>
            <img src={'../../assets/img/chain/a' + (i + 1) + '.jpg'} alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
          </div>
        ))}
      </div>
    </div>
  );
}

/* đồ hoạ: ba câu hỏi theo thứ tự */
function OrderDiagram() {
  const steps = [{n: '01', t: 'Thương hiệu là ai'}, {n: '02', t: 'Người đó sống ở đâu'}, {n: '03', t: 'Một ngày kể theo thứ tự nào'}];
  return (
    <div style={{display: 'flex', alignItems: 'stretch', flexWrap: 'wrap', margin: '48px auto', maxWidth: 780}}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{flex: '1 1 190px', border: '1px solid var(--ed-rule)', padding: '26px 24px', background: 'var(--ed-bone)'}}>
            <div style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 30, color: 'var(--ed-gold)', lineHeight: 1, marginBottom: 12}}>{s.n}</div>
            <div style={{fontSize: 19, fontWeight: 600, lineHeight: 1.45}}>{s.t}</div>
          </div>
          {i < steps.length - 1 ? <div style={{display: 'flex', alignItems: 'center', padding: '0 10px', color: 'var(--ed-gold)', fontSize: 19}}>→</div> : null}
        </React.Fragment>
      ))}
    </div>
  );
}

/* khung ảnh trống — kéo ảnh vào, tự lưu lại */
function Slot({id, hint, ratio = '3 / 2', caption, src, sub}) {
  return (
    <figure style={{margin: 0}}>
      <div style={{width: '100%', aspectRatio: ratio}}>
        <image-slot id={id} shape="rect" fit="cover" placeholder={hint} src={src}></image-slot>
      </div>
      {caption ? <figcaption style={{paddingTop: 12}}>
        <div style={{fontSize: 12, fontWeight: 700, lineHeight: 1.35}}>{caption}</div>
        {sub ? <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 3}}>{sub}</div> : null}
      </figcaption> : null}
    </figure>
  );
}

function SlotRow({items, cols = 'repeat(auto-fit,minmax(240px,1fr))', label}) {
  return (
    <div style={{margin: '44px 0'}}>
      {label ? <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-text-faint)', marginBottom: 16}}>{label}</div> : null}
      <div style={{display: 'grid', gridTemplateColumns: cols, gap: 16}}>
        {items.map(it => <Slot key={it.id} {...it}/>)}
      </div>
    </div>
  );
}

function Marquee() {
  const line = SP.marquee;
  return (
    <div className="vnb-mq" style={{background: 'var(--ed-ink)', borderBottom: '1px solid rgba(244,240,230,.14)',
      overflow: 'hidden', whiteSpace: 'nowrap', padding: '13px 0'}}>
      <div style={{display: 'inline-block', animation: 'vnb-marquee 46s linear infinite'}}>
        {Array.from({length: 6}).map((_, i) => (
          <span key={i} style={{fontSize: 12, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase',
            color: 'var(--ed-text-on-dark)', paddingRight: 34}}>
            {line}<span style={{color: 'var(--ed-gold-on-dark)', paddingLeft: 34}}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* dải số ngay dưới hero — bằng chứng trước khi nói về vấn đề */
function TrustBar() {
  return (
    <div style={{background: 'var(--ed-ink)', padding: '0 ' + M + ' clamp(44px,5vw,64px)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto', display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 1, background: 'rgba(244,240,230,.14)'}}>
        {SP.trust.map((s, i) => (
          <div key={i} style={{background: 'var(--ed-ink)', padding: '30px 26px'}}>
            <div style={{fontSize: 'clamp(30px,3.6vw,42px)', fontWeight: 700, letterSpacing: '-.02em',
              color: 'var(--ed-gold-on-dark)', lineHeight: 1}}>{s.n}</div>
            <div style={{marginTop: 12, fontSize: 12, lineHeight: 1.6, color: 'var(--ed-text-on-dark-dim)'}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* thẻ đánh giá — mượn khuôn quen thuộc của các nền tảng review */
function ReviewCard({q, name, role}) {
  const initials = name.replace(/^(Anh|Chị)\s+/, '').split(' ').slice(-2).map(w => w[0]).join('');
  return (
    <figure style={{margin: 0, background: 'var(--ed-bone)', border: '1px solid var(--ed-rule)', padding: '26px 26px 24px'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 13}}>
        <div style={{width: 44, height: 44, borderRadius: '50%', background: 'var(--ed-ink)', color: 'var(--ed-bone)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0}}>{initials}</div>
        <div style={{minWidth: 0}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700}}>
            {name}
            <span title="Đã xác thực" style={{width: 16, height: 16, borderRadius: '50%', background: 'var(--ed-gold)',
              color: '#fff', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>✓</span>
          </div>
          <div style={{fontSize: 12, color: 'var(--ed-text-faint)', marginTop: 3}}>{role}</div>
        </div>
      </div>
      <blockquote style={{margin: '18px 0 0', fontSize: 19, lineHeight: 1.75, color: 'var(--ed-text)'}}>“{q}”</blockquote>
      <figcaption style={{marginTop: 16, fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>
        Học viên chương trình Định Hướng Hình Ảnh
      </figcaption>
    </figure>
  );
}

/* khối bằng chứng ngắn đặt ngay sau hero, trước phần nói về vấn đề */
function ProofStrip() {
  return (
    <Section tone="paper">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16, maxWidth: MEASURE, ...CENTER}}>
        {SP.proof.quotes.slice(0, 3).map((q, i) => <ReviewCard key={i} {...q}/>)}
      </div>
    </Section>
  );
}

function Section({children, tone = 'bone', id, pad = true, tightBottom}) {
  const bg = tone === 'paper' ? 'var(--ed-paper)' : tone === 'ink' ? 'var(--ed-ink)' : 'var(--ed-bone)';
  const p = pad ? 'clamp(64px,9vw,128px) ' + M + ' ' + (tightBottom ? 'clamp(28px,4vw,52px)' : 'clamp(64px,9vw,128px)') : 0;
  return (
    <section id={id} style={{background: bg, padding: p,
      color: tone === 'ink' ? 'var(--ed-text-on-dark)' : 'var(--ed-text)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto'}}>{children}</div>
    </section>
  );
}

function Kicker({children, tone}) {
  return <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 600,
    color: tone === 'ink' ? 'var(--ed-gold-on-dark)' : 'var(--ed-gold)', marginBottom: 20}}>{children}</div>;
}

/* số chương — đã tắt theo yêu cầu; đổi về `false` để bật lại */
const HIDE_CHAPTERS = true;
function Chapter({n, total, label, tone}) {
  if (HIDE_CHAPTERS) return null;
  const ink = tone === 'ink';
  return (
    <div style={{display: 'flex', alignItems: 'baseline', gap: 18, paddingBottom: 18, marginBottom: 44,
      maxWidth: MEASURE, ...CENTER,
      borderBottom: '1px solid ' + (ink ? 'var(--ed-rule-dark)' : 'var(--ed-rule)')}}>
      <span style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 30, lineHeight: 1,
        color: ink ? 'var(--ed-gold-on-dark)' : 'var(--ed-gold)'}}>{n}</span>
      <span style={{fontSize: 12, letterSpacing: '.22em', textTransform: 'uppercase', fontWeight: 600,
        color: ink ? 'var(--ed-text-on-dark-dim)' : 'var(--ed-text-faint)'}}>{label}</span>
      <span style={{marginLeft: 'auto', fontSize: 12, letterSpacing: '.2em',
        color: ink ? 'rgba(244,240,230,.45)' : 'var(--ed-text-faint)'}}>{n} / {total}</span>
    </div>
  );
}

/* câu dẫn mở khối — to hơn, đậm màu hơn body */
function Lede({children, tone}) {
  return <p style={{fontSize: 19, lineHeight: 1.85, fontWeight: 600, margin: '0 0 34px',
    maxWidth: MEASURE, ...CENTER, color: tone === 'ink' ? 'var(--ed-text-on-dark)' : 'var(--ed-text)'}}>{rich(children, tone)}</p>;
}

/* dải ảnh tràn viền giữa hai chương — chỗ nghỉ cho mắt */
function ImageBreak({src, position = '50% 40%', caption}) {
  return (
    <div style={{background: 'var(--ed-ink)', padding: 'clamp(40px,5vw,64px) ' + M}}>
      <figure style={{margin: '0 auto', maxWidth: MEASURE, ...CENTER}}>
        <img src={'../../assets/img/' + src} alt="" style={{width: '100%', height: 'clamp(200px,24vw,320px)',
          objectFit: 'cover', objectPosition: position, display: 'block'}}/>
        {caption ? <figcaption style={{marginTop: 12, fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase',
          color: 'rgba(244,240,230,.5)'}}>{caption}</figcaption> : null}
      </figure>
    </div>
  );
}

function Diagram({src, caption}) {
  return (
    <figure style={{margin: '44px auto', maxWidth: MEASURE, ...CENTER}}>
      <img src={'../../assets/img/' + src} alt="" style={{width: '100%', display: 'block', border: '1px solid var(--ed-rule)'}}/>
      {caption ? <figcaption style={{marginTop: 12, fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase',
        color: 'var(--ed-text-faint)'}}>{caption}</figcaption> : null}
    </figure>
  );
}

function H2({children, tone}) {
  return <h2 style={{fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-.02em',
    margin: '0 0 40px', maxWidth: MEASURE, textWrap: 'balance', ...CENTER, color: tone === 'ink' ? 'inherit' : 'var(--ed-text)'}}>{children}</h2>;
}

function H3({children, style}) {
  return <h3 style={{fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 700, lineHeight: 1.25,
    margin: '0 0 28px', maxWidth: MEASURE, ...CENTER, ...style}}>{children}</h3>;
}

function P({children, size = 19, tone, style}) {
  return <p style={{fontSize: size, lineHeight: 1.85, margin: '0 0 28px', maxWidth: MEASURE, ...CENTER,
    color: tone === 'ink' ? 'var(--ed-text-on-dark-dim)' : 'var(--ed-text-body)', ...style}}>{rich(children, tone)}</p>;
}

function Paras({items, size, tone}) {
  return <>{items.map((t, i) => <P key={i} size={size} tone={tone}>{t}</P>)}</>;
}

function Pull({children, tone}) {
  return (
    <blockquote style={{margin: '38px auto', maxWidth: MEASURE, padding: '22px 0 0',
      borderTop: '2px solid var(--ed-gold)',
      fontSize: 'clamp(21px,2.5vw,28px)', lineHeight: 1.5, fontWeight: 500,
      color: tone === 'ink' ? 'var(--ed-text-on-dark)' : 'var(--ed-text)'}}>{rich(children, tone)}</blockquote>
  );
}

/* buộc các từ ghép tiếng Việt không bị tách qua hai dòng */
const BOUND = ['hệ thống','hình ảnh','duy nhất','thương hiệu','khách hàng','cao cấp','sẵn sàng','chi trả','đơn hàng','đáng tiền','mặc cả','xuống tiền','hỏi giá','đóng gói','buổi tối','doanh thu','thiết kế','lộ trình','định hướng'];
function bindWords(t) {
  if (typeof t !== 'string') return t;
  let out = t;
  BOUND.forEach(function(w) {
    const re = new RegExp(w.replace(' ', '\\s+'), 'gi');
    out = out.replace(re, function(m) { return m.replace(/\s+/, '\u00A0'); });
  });
  return out;
}

/* mỗi lần bấm CTA đẩy một sự kiện có tên vị trí — cắm GA4/Pixel vào đây là đo được */
function trackCta(loc, label) {
  const ev = {event: 'cta_click', cta_location: loc || 'unknown', cta_label: label || ''};
  (window.dataLayer = window.dataLayer || []).push(ev);
  if (typeof window.fbq === 'function') window.fbq('trackCustom', 'CTAClick', ev);
  if (typeof window.gtag === 'function') window.gtag('event', 'cta_click', ev);
}

function Btn({children, kind = 'solid', onClick, href = '#offer', block, loc}) {
  const [h, setH] = React.useState(false);
  const solid = kind === 'solid';
  const click = e => { trackCta(loc, typeof children === 'string' ? children : ''); if (onClick) onClick(e); };
  return (
    <a href={href} onClick={click} data-cta={loc} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{display: block ? 'block' : 'inline-block', textAlign: 'center', textDecoration: 'none',
        fontSize: 12, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
        padding: '20px 38px', lineHeight: 1.3, whiteSpace: 'nowrap',
        background: solid ? (h ? '#000' : 'var(--ed-ink)') : 'transparent',
        color: solid ? 'var(--ed-bone)' : 'var(--ed-text)',
        border: '1px solid var(--ed-ink)', transition: 'all .2s'}}>{children}</a>
  );
}

function CtaRow({primary, secondary, loc, href = '#offer'}) {
  return <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 44, justifyContent: 'center'}}>
    <Btn loc={loc} href={href}>{primary}</Btn>{secondary ? <Btn kind="ghost" href="#program" loc={loc + '-phu'}>{secondary}</Btn> : null}
  </div>;
}

/* dải CTA chèn giữa các khối — mỗi dải một tên vị trí riêng để so tỉ lệ bấm */
function CtaBand({note, label, loc, tone, href = '#offer'}) {
  const ink = tone === 'ink';
  return (
    <div style={{background: ink ? 'var(--ed-ink)' : 'var(--ed-bone)', padding: 'clamp(40px,5vw,64px) ' + M}}>
      <div style={{maxWidth: MEASURE, ...CENTER, textAlign: 'center'}}>
        {note ? <p style={{fontSize: 19, lineHeight: 1.75, margin: '0 0 26px',
          color: ink ? 'var(--ed-text-on-dark-dim)' : 'var(--ed-text-body)'}}>{note}</p> : null}
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <a href={href} data-cta={loc} onClick={() => trackCta(loc, label)}
            style={{display: 'inline-block', textDecoration: 'none', fontSize: 12, fontWeight: 700,
              letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 38px', lineHeight: 1.3,
              background: ink ? 'var(--ed-bone)' : 'var(--ed-ink)', color: ink ? 'var(--ed-ink)' : 'var(--ed-bone)',
              border: '1px solid ' + (ink ? 'var(--ed-bone)' : 'var(--ed-ink)')}}>{label}</a>
        </div>
      </div>
    </div>
  );
}

function Rule({tone}) {
  return <div style={{height: 1, background: tone === 'ink' ? 'var(--ed-rule-dark)' : 'var(--ed-rule)', margin: '64px auto', maxWidth: MEASURE}}></div>;
}

/* ── KHỐI 1–2 · Hero ── */
function Hero({hook}) {
  const h = SP.hooks[hook];
  return (
    <section style={{background: 'var(--ed-ink)', color: 'var(--ed-text-on-dark)', padding: '0 0 clamp(48px,6vw,72px)'}}>
      <div style={{padding: 'clamp(24px,3vw,34px) ' + M, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <img src="../../assets/logo-mark.png" alt="Viet Nguyen Branding" style={{height: 34, filter: 'brightness(0) invert(1)'}}/>
        <span style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(244,240,230,.55)'}}>Khai giảng 25/8</span>
      </div>
      <div style={{padding: '0 ' + M}}>
        <img src="../../assets/img/hero-bia.avif" alt=""
          style={{width: '100%', height: 'clamp(220px,34vw,420px)', objectFit: 'cover', objectPosition: '50% 0%', display: 'block'}}/>
      </div>
      <div style={{padding: 'clamp(36px,5vw,56px) ' + M + ' 0', textAlign: 'center'}}>
        <Kicker tone="ink">{h.eyebrow}</Kicker>
        <h1 style={{fontSize: 'clamp(26px,3.1vw,46px)', fontWeight: 700, lineHeight: 1.16, letterSpacing: '-.022em',
          margin: '0 auto 24px', maxWidth: '48ch'}}>{h.title.split('\n').map((ln, i) => (
            <React.Fragment key={i}>{i ? <br/> : null}{bindWords(ln)}</React.Fragment>
          ))}</h1>
        {h.sub ? <P size={19} tone="ink" style={{maxWidth: '58ch'}}>{h.sub}</P> : null}
        <div style={{display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 34, justifyContent: 'center'}}>
          <a href="#program" style={{display: 'inline-block', textDecoration: 'none', fontSize: 12, fontWeight: 700,
            letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 38px', whiteSpace: 'nowrap',
            background: 'var(--ed-gold)', color: '#fff'}}>{SP.cta.secondary}</a>
        </div>
      </div>
    </section>
  );
}

/* ── KHỐI 3 · Lead ── */
function Lead({ch}) {
  const L = SP.lead;
  return (
    <Section>
      {ch ? <Chapter {...ch}/> : null}
      <div style={{display: 'flex', gap: 'clamp(12px,3vw,40px)', flexWrap: 'wrap', marginBottom: 34, justifyContent: 'center'}}>
        {L.brands.map((b, i) => <span key={i} style={{fontSize: 'clamp(30px,4.6vw,56px)', fontWeight: 700, letterSpacing: '-.03em'}}>{b}</span>)}
      </div>
      <Lede>{L.body[0]}</Lede>
      <P>{L.body[1]}</P>
      <div style={{margin: '34px auto', maxWidth: MEASURE, padding: '20px 0 0', borderTop: '1px solid var(--ed-rule)'}}>
        {L.examples.map((e, i) => <P key={i} size={19} style={{marginBottom: i === L.examples.length - 1 ? 0 : 14}}>{e}</P>)}
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 14, margin: '34px 0 8px'}}>
        {[{s: '../../assets/img/ads/chanel.jpg', c: 'Chanel — Brad Pitt & Penélope Cruz'},
          {s: '../../assets/img/ads/dior.jpeg', c: 'Dior Sauvage — Johnny Depp'},
          {s: '../../assets/img/ads/rolex.jpg', c: 'Rolex — Roger Federer'}].map(it => (
          <figure key={it.s} style={{margin: 0}}>
            <img src={it.s} alt="" loading="lazy" style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block'}}/>
            <figcaption style={{paddingTop: 10, fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>{it.c}</figcaption>
          </figure>
        ))}
      </div>
      <Pull>{L.punch}</Pull>
      <Paras items={L.body2}/>
      <div style={{background: 'var(--ed-paper)', padding: 'clamp(28px,4vw,44px)', margin: '40px 0'}}>
        <Kicker>Bài kiểm tra 30 giây</Kicker>
        <p style={{fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 700, lineHeight: 1.25, margin: '0 0 16px'}}>{L.test.title}</p>
        <p style={{fontSize: 19, lineHeight: 1.85, margin: '0 0 18px', color: 'var(--ed-text)'}}>{L.test.line}</p>
        <p style={{fontSize: 19, lineHeight: 1.85, margin: '0 0 18px', color: 'var(--ed-text-secondary)'}}>{L.test.note}</p>
        <p style={{fontSize: 19, fontWeight: 700, lineHeight: 1.85, margin: 0}}>{L.test.result}</p>
      </div>
      <P>{L.close}</P>
    </Section>
  );
}

/* ── KHỐI 4 · Pain ── */
function Pain({showFeedback, ch}) {
  const B = SP.pain;
  return (
    <Section tone="paper">
      {ch ? <Chapter {...ch}/> : null}
      <H2>{B.h2}</H2>
      <Lede>{B.intro[0]}</Lede>
      <Paras items={B.intro.slice(1)}/>
      <Diagram src="dia-van-de.jpg" caption="Feed mỗi bài một kiểu — nhìn như ba thương hiệu khác nhau"/>
      <Rule/>
      <Paras items={B.casesClose}/>
      <Diagram src="pain.avif" caption="Sản phẩm tốt hơn hình ảnh đang đại diện cho nó"/>
      <CtaRow primary="Bấm để tìm hiểu chương trình" href="#program" loc="sau-anh-van-de"/>
      {showFeedback ? <FeedbackStrip compact/> : null}
      <Rule/>
      <H3>{B.hireTitle}</H3>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 'clamp(28px,4vw,56px)', alignItems: 'start', marginBottom: 8, maxWidth: MEASURE, ...CENTER}}>
        <img src="../../assets/img/teach-1.avif" alt="" style={{width: '100%', height: 'clamp(280px,34vw,460px)', objectFit: 'cover', display: 'block'}}/>
        <div>
          {B.hire.map((t, i) => <p key={i} style={{fontSize: 19, lineHeight: 1.8, margin: '0 0 20px', color: 'var(--ed-text-body)'}}>{rich(t)}</p>)}
        </div>
      </div>
      <Pull>{B.hireQuote}</Pull>
      <Paras items={B.hire2}/>
      <Rule/>
      <H3>{B.costTitle}</H3>
      <Paras items={B.cost}/>
      <Rule/>
      <H3>{B.hiddenTitle}</H3>
      <Paras items={B.hidden}/>
      {B.hiddenQuote1 ? <Pull>{B.hiddenQuote1}</Pull> : null}
      <Paras items={B.hidden2}/>
      {B.hiddenQuote2 ? <Pull>{B.hiddenQuote2}</Pull> : null}
      <Paras items={B.hidden3}/>
    </Section>
  );
}

/* ── KHỐI 5 · Loại bỏ giải pháp cũ ── */
function OldWays({ch}) {
  const B = SP.oldways;
  return (
    <Section>
      <H3>{B.h2}</H3>
      <Paras items={B.body}/>
      <Diagram src="solution.jpg" caption="Ảnh sắc nét, bố cục sạch — vẫn sai mood thương hiệu"/>
      <Paras items={B.commonClose}/>
    </Section>
  );
}

/* ── KHỐI 6 · Cơ chế ── */
function Mechanism({ch}) {
  const B = SP.mechanism;
  return (
    <Section tone="paper">
      {ch ? <Chapter {...ch}/> : null}
      <H2>{B.h2}</H2>
      <Lede>{B.intro[0]}</Lede>
      <Paras items={B.intro.slice(1)}/>
      <OrderDiagram/>
      <div style={{margin: '44px 0', maxWidth: MEASURE, ...CENTER}}>
        {B.questions.map((q, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: 'minmax(56px,72px) 1fr', gap: 'clamp(20px,3vw,44px)',
            padding: '36px 0', borderTop: '1px solid var(--ed-rule)', borderBottom: i === B.questions.length - 1 ? '1px solid var(--ed-rule)' : 'none'}}>
            <div style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 'clamp(34px,4vw,46px)', color: 'var(--ed-gold)', lineHeight: 1}}>{q.n}</div>
            <div>
              <h3 style={{fontSize: 'clamp(20px,2.4vw,28px)', fontWeight: 700, lineHeight: 1.3, margin: '0 0 18px'}}>{q.q}</h3>
              <Paras items={q.body}/>
            </div>
          </div>
        ))}
      </div>
      <Diagram src="dia-3-cau-hoi.jpeg" caption="Ba câu hỏi, theo đúng thứ tự"/>
      <Paras items={B.why}/>
      <Pull>{B.whyPunch}</Pull>
      <Paras items={B.why2}/>
    </Section>
  );
}

/* ── KHỐI 7 · Chương trình ── */
function Program({ch}) {
  const B = SP.program;
  return (
    <Section id="program">
      {ch ? <Chapter {...ch}/> : null}
      <H2>{B.h2}</H2>
      <Lede>{B.intro[0]}</Lede>
      <Paras items={B.intro.slice(1)}/>
      <P>{B.flowNote}</P>
      <Diagram src="lotrinh-3-buoc.png" caption="Ba bước — chương trình đi sâu vào bước đầu"/>
      <div style={{margin: '48px 0', maxWidth: MEASURE, ...CENTER, display: 'grid'}}>
        <h3 style={{fontSize: 'clamp(24px,3vw,34px)', fontWeight: 700, lineHeight: 1.2, letterSpacing: '-.02em', margin: '0 0 26px', paddingBottom: 22, borderBottom: '1px solid var(--ed-rule)'}}><mark style={{background: 'rgba(168,144,90,.22)', color: 'inherit', padding: '2px 8px'}}>{B.knowTitle}</mark></h3>
        {B.know.map((k, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: 'minmax(38px,52px) 1fr', gap: 'clamp(14px,2vw,28px)', alignItems: 'start', padding: '24px 0', borderBottom: '1px solid var(--ed-rule)'}}>
            <div style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 'clamp(22px,2.6vw,30px)', color: 'var(--ed-gold)', lineHeight: 1.1}}>{String(i + 1).padStart(2, '0')}</div>
            <p style={{fontSize: 19, lineHeight: 1.75, margin: 0, color: 'var(--ed-text-body)'}}>{k}</p>
          </div>
        ))}
      </div>
      <SlotRow label="Bên trong chương trình" items={[
        {id: 'prog-zoom', src: '../../assets/img/workshop-room.jpg', hint: 'Buổi Zoom', ratio: '16 / 10', caption: 'Buổi học offline chữa bài trực tiếp'},
        {id: 'prog-template', src: '../../assets/img/bonus-4.png', hint: 'Template', ratio: '16 / 10', caption: 'Template bản định hướng'},
        {id: 'prog-lotrinh', src: '../../assets/img/lotrinh-chitiet.png', hint: 'Lộ trình', ratio: '16 / 10', caption: 'Lộ trình chi tiết'}
      ]}/>
    </Section>
  );
}

/* ── thư viện dự án, lọc theo ngành ── */
const CASE_SETS = [
  {key: 'trangsuc', label: 'Trang sức', n: 38},
  {key: 'spa', label: 'Spa & Beauty', n: 11},
  {key: 'thoitrang', label: 'Thời trang', n: 14},
  {key: 'fb', label: 'F&B', n: 7}
];

function CaseGallery() {
  const [tab, setTab] = React.useState('trangsuc');
  const [n, setN] = React.useState(9);
  const [zoom, setZoom] = React.useState(null);
  const set = CASE_SETS.find(s => s.key === tab);
  const all = Array.from({length: set.n}, (_, i) => '../../assets/img/case/' + set.key + '-' + String(i + 1).padStart(2, '0') + '.jpg');
  const pick = k => { setTab(k); setN(9); };
  return (
    <div style={{marginBottom: 48}}>
      <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-text-faint)', marginBottom: 18}}>Dự án đã thực hiện · chọn ngành</div>
      <div style={{display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20}}>
        {CASE_SETS.map(c => (
          <button key={c.key} data-tab="nganh" data-on={tab === c.key ? '1' : '0'} onClick={() => pick(c.key)} style={{backgroundColor: tab === c.key ? 'var(--ed-ink)' : 'transparent',
            color: tab === c.key ? 'var(--ed-bone)' : 'var(--ed-text)', borderWidth: 1, borderStyle: 'solid', borderColor: tab === c.key ? 'var(--ed-ink)' : 'var(--ed-rule)',
            padding: '15px 22px', fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700,
            fontFamily: 'inherit', cursor: 'pointer', transition: 'all .2s'}}>{c.label} <span style={{opacity: .55}}>{c.n}</span></button>
        ))}
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 12}}>
        {all.slice(0, n).map((src, i) => (
          <img key={src} src={src} alt="" loading="lazy" onClick={() => setZoom(src)}
            style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block', cursor: 'zoom-in'}}/>
        ))}
      </div>
      {n < all.length ? (
        <button onClick={() => setN(n + 9)} style={{marginTop: 18, background: 'none', border: '1px solid var(--ed-rule)',
          padding: '16px 26px', fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 700,
          fontFamily: 'inherit', color: 'var(--ed-text)', cursor: 'pointer'}}>Xem thêm ({all.length - n})</button>
      ) : null}
      {zoom ? (
        <div onClick={() => setZoom(null)} style={{position: 'fixed', inset: 0, background: 'rgba(23,21,15,.94)', zIndex: 400,
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 30, cursor: 'zoom-out'}}>
          <img src={zoom} alt="" style={{maxWidth: '100%', maxHeight: '100%', objectFit: 'contain'}}/>
        </div>
      ) : null}
    </div>
  );
}

/* ── album cảm nhận: bìa chạy ngang, bấm mở toàn bộ trang của người đó ── */
const FB_ALBUMS = [
  {from: 1, to: 4, name: 'Thuthu Nguyễn', role: 'Founder of FONCI Beauty Spa'},
  {from: 5, to: 7, name: 'Nguyen Thai Luy', role: 'Founder of Delphine Closet'},
  {from: 8, to: 10, name: 'Thuy Linh Nguyen', role: 'Founder of Eliz Home'},
  {from: 11, to: 13, name: 'Hiên Hiên', role: 'Founder of Nami Space'},
  {from: 14, to: 16, name: 'Van Anh Nguyen', role: 'Founder of Hemi Studios & Ichoosebox VN'},
  {from: 17, to: 18, name: 'Diệp Thành Luân', role: 'Founder of Lux98 Billiard'},
  {from: 19, to: 21, name: 'Jenny Chen', role: 'Founder of Nam Viet Optic'},
  {from: 22, to: 25, name: 'Chu Tran', role: 'Co-Founder of Floraison'},
  {from: 26, to: 27, name: 'Helen Thơ', role: 'Founder of Dallas Flower'},
  {from: 28, to: 29, name: 'Xuan Nguyen', role: 'Founder of Vingo Vietnam'},
  {from: 30, to: 32, name: 'Phi Thao Vo', role: 'Founder of Healjn Spa'}
].map(al => ({...al, imgs: Array.from({length: al.to - al.from + 1},
  (_, i) => '../../assets/img/fb/' + String(al.from + i).padStart(2, '0') + '.jpg')}));

function FeedbackCards() {
  const [open, setOpen] = React.useState(-1);
  const [page, setPage] = React.useState(0);
  const al = open >= 0 ? FB_ALBUMS[open] : null;
  React.useEffect(() => {
    if (!al) return;
    const h = e => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setPage(p => Math.min(p + 1, al.imgs.length - 1));
      if (e.key === 'ArrowLeft') setPage(p => Math.max(p - 1, 0));
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, al]);
  const openAlbum = i => { setOpen(i); setPage(0); };
  React.useEffect(() => { document.body.dataset.modal = open >= 0 ? '1' : '0'; window.dispatchEvent(new Event('scroll')); }, [open]);
  const navBtn = {background: 'rgba(255,255,255,.14)', border: 'none', color: '#fff', fontSize: 26,
    width: 46, height: 46, borderRadius: '50%', cursor: 'pointer', fontFamily: 'inherit', flex: '0 0 auto'};
  return (
    <div style={{marginTop: 'clamp(44px,6vw,72px)', marginBottom: 44}}>
      <div className="vnb-mq" data-noreveal="1" style={{overflow: 'hidden', paddingBottom: 6}}>
        <div style={{display: 'flex', width: 'max-content', gap: 16, animation: 'vnb-marquee 120s linear infinite'}}>
          {FB_ALBUMS.concat(FB_ALBUMS).map((x, i) => (
            <div key={i} onClick={() => openAlbum(i % FB_ALBUMS.length)}
              style={{flex: '0 0 auto', width: 250, cursor: 'pointer'}}>
              <img src={x.imgs[0]} alt={x.name} loading="lazy"
                style={{width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block'}}/>
              <div style={{fontSize: 15, fontWeight: 700, marginTop: 10}}>{x.name}</div>
              <div style={{fontSize: 13, color: 'var(--ed-text-secondary)', marginTop: 2}}>{x.role}</div>
              <div style={{fontSize: 11, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-gold)', fontWeight: 700, marginTop: 6}}>Xem {x.imgs.length} trang →</div>
            </div>
          ))}
        </div>
      </div>
      {al ? (
        <div onClick={() => setOpen(-1)} style={{position: 'fixed', inset: 0, background: 'rgba(23,21,15,.96)', zIndex: 500,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, padding: 'clamp(16px,4vw,44px)'}}>
          <div style={{textAlign: 'center', color: '#fff'}}>
            <div style={{fontSize: 20, fontWeight: 700}}>{al.name}</div>
            <div style={{fontSize: 13, color: 'rgba(244,240,230,.6)', marginTop: 4}}>{al.role}</div>
          </div>
          <img onClick={e => e.stopPropagation()} src={al.imgs[page]} alt={al.name}
            style={{maxWidth: '100%', maxHeight: '62vh', objectFit: 'contain', display: 'block'}}/>
          <div onClick={e => e.stopPropagation()} style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <button onClick={() => setPage(p => Math.max(p - 1, 0))} aria-label="Trước" style={{...navBtn, opacity: page === 0 ? .3 : 1}}>‹</button>
            <div style={{fontSize: 13, letterSpacing: '.16em', color: 'rgba(244,240,230,.75)', minWidth: 54, textAlign: 'center'}}>{page + 1} / {al.imgs.length}</div>
            <button onClick={() => setPage(p => Math.min(p + 1, al.imgs.length - 1))} aria-label="Sau" style={{...navBtn, opacity: page === al.imgs.length - 1 ? .3 : 1}}>›</button>
          </div>
          <button onClick={() => setOpen(-1)} aria-label="Đóng" style={{position: 'absolute', top: 16, right: 16, ...navBtn}}>✕</button>
        </div>
      ) : null}
    </div>
  );
}

/* ── ảnh feedback tin nhắn ── */
function FeedbackStrip({compact}) {
  const all = ['../../assets/img/fb-msg-01.jpg', '../../assets/img/fb-msg-02.jpg', '../../assets/img/fb-msg-03.jpg', '../../assets/img/fb-msg-04.jpg', '../../assets/img/fb-msg-05.jpg', '../../assets/img/fb-msg-06.jpg', '../../assets/img/fb-msg-07.jpg', '../../assets/img/fb-msg-08.jpg'];
  const imgs = all;
  const [open, setOpen] = React.useState(-1);
  React.useEffect(() => {
    if (open < 0) return;
    const h = e => {
      if (e.key === 'Escape') setOpen(-1);
      if (e.key === 'ArrowRight') setOpen(i => (i + 1) % imgs.length);
      if (e.key === 'ArrowLeft') setOpen(i => (i - 1 + imgs.length) % imgs.length);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open]);
  const h = compact ? 420 : 560;
  const nav = {position: 'fixed', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,.14)',
    border: 'none', color: '#fff', fontSize: 34, width: 52, height: 52, borderRadius: '50%', cursor: 'pointer', zIndex: 10001};
  return (
    <div style={{margin: '44px 0'}}>
      <div className="vnb-mq" data-noreveal="1" style={{overflow: 'hidden', paddingBottom: 10}}>
        <div style={{display: 'flex', width: 'max-content', gap: 14, animation: 'vnb-marquee 70s linear infinite'}}>
          {imgs.concat(imgs).map((s, i) => (
            <img key={i} src={s} alt="" onClick={() => setOpen(i % imgs.length)}
              style={{flex: '0 0 auto', height: h, width: 'auto', display: 'block', cursor: 'zoom-in'}}/>
          ))}
        </div>
      </div>
      {open >= 0 ? (
        <div onClick={() => setOpen(-1)} style={{position: 'fixed', inset: 0, background: 'rgba(12,11,10,.94)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <img src={imgs[open]} alt="" style={{maxWidth: '92vw', maxHeight: '88vh', objectFit: 'contain', display: 'block'}}/>
          <button onClick={() => setOpen(-1)} style={{position: 'fixed', top: 16, right: 20, background: 'none', border: 'none',
            color: '#fff', fontSize: 34, cursor: 'pointer', zIndex: 10001}}>×</button>
          <button onClick={e => {e.stopPropagation(); setOpen((open - 1 + imgs.length) % imgs.length);}} style={{...nav, left: 12}}>‹</button>
          <button onClick={e => {e.stopPropagation(); setOpen((open + 1) % imgs.length);}} style={{...nav, right: 12}}>›</button>
          <div style={{position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,.6)', fontSize: 13}}>{open + 1} / {imgs.length}</div>
        </div>
      ) : null}
    </div>
  );
}

/* ── KHỐI 8 · Bằng chứng ── */
function Proof({showFeedback, ch}) {
  const B = SP.proof;
  const videos = Array.from({length: 30}, (_, i) => i);
  const thumbs = ['about-webinar.avif', 'speaker.avif', 'workshop-room.jpg', 'teach-1.avif', 'about-2.avif', 'about-4.avif'];
  return (
    <Section tone="paper" id="proof">
      {ch ? <Chapter {...ch}/> : null}
      <H2>{B.h2}</H2>
      <div style={{background: 'var(--ed-bone)', padding: 'clamp(28px,4vw,48px)', marginBottom: 40}}>
        <div style={{fontSize: 'clamp(22px,2.6vw,28px)', fontWeight: 700, marginBottom: 4}}>{B.featured.name}</div>
        <div style={{fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-gold)', fontWeight: 600, marginBottom: 26}}>{B.featured.role}</div>
        <Paras items={B.featured.body}/>
      </div>
      <QuoteVideos/>
      <CaseGalleries/>
      <FeedbackCards/>
    </Section>
  );
}

/* bốn video mở đầu phần bằng chứng — tường video bên dưới sẽ bỏ qua đúng bốn cái này */
const FEATURED_VIDEOS = SP.proof.videoList.filter(v => v.q).slice(0, 4);
const FEATURED_IDS = FEATURED_VIDEOS.map(v => v.id);

/* trích dẫn có mặt người nói — mỗi thẻ mở đúng video của họ */
function QuoteVideos() {
  const list = FEATURED_VIDEOS;

  const [play, setPlay] = React.useState(-1);
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 22, marginBottom: 44, maxWidth: MEASURE, ...CENTER}}>
      {list.map((v, i) => (
        <div key={i}>
          <div style={{position: 'relative', width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', background: '#000', cursor: 'pointer'}}
            onClick={() => setPlay(i)}>
            {play === i ? (
              <iframe src={'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1'} title={v.name} allow="autoplay; encrypted-media" allowFullScreen
                style={{width: '100%', height: '100%', border: 0, display: 'block'}}></iframe>
            ) : (
              <>
                <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
                <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{width: 54, height: 54, borderRadius: '50%', background: 'rgba(23,21,15,.66)', border: '1px solid rgba(244,240,230,.7)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <div style={{width: 0, height: 0, marginLeft: 4, borderLeft: '13px solid #fff', borderTop: '9px solid transparent', borderBottom: '9px solid transparent'}}></div>
                  </div>
                </div>
                <div style={{position: 'absolute', right: 10, bottom: 10, background: 'rgba(23,21,15,.8)', color: '#fff',
                  fontSize: 11, letterSpacing: '.08em', padding: '4px 8px'}}>{v.d}</div>
              </>
            )}
          </div>
          <p style={{fontSize: 18, lineHeight: 1.6, fontWeight: 500, margin: '16px 0 10px', fontStyle: 'italic'}}>"{v.q}"</p>
          <div style={{fontSize: 12, fontWeight: 700}}>{v.name}</div>
        </div>
      ))}
    </div>
  );
}

/* ── dự án: chọn thương hiệu, lưới ảnh đều ── */
function CaseGalleries() {
  const list = window.SP_CASES || [];
  const [slug, setSlug] = React.useState(list.length ? list[0].slug : '');
  const b = list.find(x => x.slug === slug) || list[0];
  if (!b) return null;
  return (
    <div style={{marginTop: 'clamp(40px,5vw,64px)', maxWidth: MEASURE, ...CENTER}}>
      <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-gold)', marginBottom: 20}}>Dự án đã triển khai</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 26}}>
        {list.map(x => {
          const on = x.slug === b.slug;
          return (
            <button key={x.slug} data-tab="brand" data-on={on ? '1' : '0'} onClick={() => setSlug(x.slug)} style={{
              padding: '15px 20px', fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase',
              fontFamily: 'inherit', cursor: 'pointer', transition: 'all .2s',
              backgroundColor: on ? 'var(--ed-ink)' : 'transparent', color: on ? 'var(--ed-bone)' : 'var(--ed-text)',
              borderWidth: 1, borderStyle: 'solid', borderColor: on ? 'var(--ed-ink)' : 'var(--ed-rule)'}}>{x.name}</button>
          );
        })}
      </div>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 16}}>
        <div style={{fontSize: 22, fontWeight: 700}}>{b.name}</div>
        <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', fontWeight: 600}}>{b.cat}</div>
      </div>
      <div key={b.slug} data-noreveal="1" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 14}}>
        {b.imgs.map((f, i) => (
          <img key={i} src={'../../assets/img/case/' + f} alt={b.name} loading="lazy"
            style={{width: '100%', height: 'auto', display: 'block', border: '1px solid var(--ed-rule)',
              opacity: 0, animation: 'vnb-fade-up .28s ease-out forwards', animationDelay: Math.min(i, 6) * 20 + 'ms'}}/>
        ))}
      </div>
    </div>
  );
}

/* ── KHỐI 8b · Về mình ── */
function About({ch}) {
  const B = SP.about;
  return (
    <Section tightBottom>
      {ch ? <Chapter {...ch}/> : null}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 'clamp(28px,4vw,60px)', alignItems: 'center', maxWidth: MEASURE, ...CENTER}}>
        <img src="../../assets/img/viet-portrait-main.jpg" alt="" style={{width: '100%', height: 'clamp(320px,42vw,540px)', objectFit: 'cover', objectPosition: '50% 25%', display: 'block'}}/>
        <div>
          <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ed-gold)', fontWeight: 700, marginBottom: 16}}>Việt Nguyễn Hữu</div>
          <h2 style={{fontSize: 'clamp(28px,3.6vw,42px)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-.02em', margin: '0 0 22px'}}>Visual Branding<br/>Consultant &amp; Educator</h2>
          <p style={{fontSize: 19, lineHeight: 1.75, color: 'var(--ed-text-body)', margin: 0, maxWidth: '38ch'}}>{rich(B.speaker)}</p>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(148px,1fr))', gap: 0, borderTop: '1px solid var(--ed-rule)', marginTop: 'clamp(40px,5vw,64px)', maxWidth: MEASURE, ...CENTER}}>
        {B.stats.map((st, i) => (
          <div key={i} style={{padding: '30px 20px 30px 0', borderBottom: '1px solid var(--ed-rule)'}}>
            <div style={{fontFamily: 'var(--font-serif-display)', fontWeight: 300, fontSize: 'clamp(38px,4vw,52px)', color: 'var(--ed-gold)', lineHeight: 1}}>{st.n}</div>
            <div style={{fontSize: 15, lineHeight: 1.6, color: 'var(--ed-text-body)', marginTop: 12}}>{st.l}</div>
          </div>
        ))}
      </div>

      <div style={{marginTop: 'clamp(56px,7vw,96px)', paddingTop: 'clamp(40px,5vw,64px)', borderTop: '1px solid var(--ed-rule)'}}>
        <H2>{B.h2}</H2>
        <Lede>{B.body[0]}</Lede>
        <Paras items={B.body.slice(1, 3)}/>
        <div style={{maxWidth: MEASURE, ...CENTER, marginTop: 30}}>
          <a href="about.html" style={{fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase',
            color: 'var(--ed-text)', textDecoration: 'none', borderBottom: '1px solid var(--ed-gold)', padding: '14px 0'}}>Đọc tiếp câu chuyện nghề →</a>
        </div>
        <div style={{fontSize: 15, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', maxWidth: MEASURE, ...CENTER, marginTop: 30}}>{B.sign}</div>
      </div>
    </Section>
  );
}


/* ── chi tiết bổ sung ── */

/* dấu trám vàng giữa hai đường kẻ — nhịp nghỉ giữa các chương */
function Flourish({tone}) {
  const line = tone === 'ink' ? 'rgba(244,240,230,.18)' : 'var(--ed-rule)';
  const gold = tone === 'ink' ? 'var(--ed-gold-on-dark)' : 'var(--ed-gold)';
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: 'clamp(40px,6vw,72px) ' + M,
      background: tone === 'ink' ? 'var(--ed-ink)' : tone === 'paper' ? 'var(--ed-paper)' : 'var(--ed-bone)'}}>
      <div style={{flex: 1, height: 1, background: line}}></div>
      <div style={{width: 7, height: 7, background: gold, transform: 'rotate(45deg)'}}></div>
      <div style={{width: 5, height: 5, background: gold, transform: 'rotate(45deg)', opacity: .5}}></div>
      <div style={{width: 7, height: 7, background: gold, transform: 'rotate(45deg)'}}></div>
      <div style={{flex: 1, height: 1, background: line}}></div>
    </div>
  );
}

/* cặp ảnh có chú thích — dùng khi một tấm không kể đủ */
function ImagePair({items = [], tone}) {
  const bg = tone === 'ink' ? 'var(--ed-ink)' : tone === 'paper' ? 'var(--ed-paper)' : 'var(--ed-bone)';
  const cap = tone === 'ink' ? 'rgba(244,240,230,.5)' : 'var(--ed-text-faint)';
  return (
    <div style={{background: bg, padding: '0 ' + M}}>
      <div style={{maxWidth: 1080, margin: '0 auto', display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 'clamp(14px,2vw,24px)'}}>
        {items.map((it, i) => (
          <figure key={i} style={{margin: 0}}>
            <img src={'../../assets/img/' + it.src} alt="" style={{width: '100%', height: 'clamp(220px,26vw,340px)',
              objectFit: it.fit || 'cover', objectPosition: it.position || '50% 40%', display: 'block',
              background: it.fit === 'contain' ? '#fff' : 'transparent'}}/>
            {it.caption ? <figcaption style={{paddingTop: 12, fontSize: 12, fontWeight: 700, lineHeight: 1.35,
              color: tone === 'ink' ? 'var(--ed-text-on-dark)' : 'var(--ed-text)'}}>{it.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </div>
  );
}


/* ── tường video: một hàng, kéo trái phải ── */
function VideoWall() {
  const B = SP.proof;
  const list = B.videoList.filter(v => FEATURED_IDS.indexOf(v.id) === -1);
  const [play, setPlay] = React.useState(null);
  const ref = React.useRef(null);
  const nudge = d => {
    const el = ref.current; if (!el) return;
    const card = el.firstChild ? el.firstChild.getBoundingClientRect().width + 20 : 340;
    const step = Math.max(1, Math.round(el.clientWidth / card)) * card;
    el.scrollTo({left: el.scrollLeft + d * step, behavior: 'smooth'});
  };
  const arrow = {width: 46, height: 46, border: '1px solid var(--ed-ink)', background: 'transparent',
    color: 'var(--ed-text)', fontSize: 22, lineHeight: 1, cursor: 'pointer', fontFamily: 'inherit', flex: '0 0 auto'};
  return (
    <Section tone="paper">
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', maxWidth: MEASURE, ...CENTER, marginBottom: 26}}>
        <div>
          <H3 style={{margin: '0 0 6px'}}>{B.videoTitle}</H3>
          <p style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', margin: 0}}>{B.videoSub}</p>
        </div>
        <div style={{display: 'flex', gap: 10}}>
          <button onClick={() => nudge(-1)} aria-label="Trước" style={arrow}>‹</button>
          <button onClick={() => nudge(1)} aria-label="Sau" style={arrow}>›</button>
        </div>
      </div>
      <div ref={ref} data-noreveal="1" style={{display: 'flex', gap: 20, overflowX: 'auto', scrollSnapType: 'x proximity', paddingBottom: 10}}>
        {list.map(v => (
          <div key={v.id} style={{flex: '0 0 auto', width: 'min(80%, 340px)', scrollSnapAlign: 'start'}}>
            <div onClick={() => setPlay(v.id)}
              style={{position: 'relative', aspectRatio: '16 / 9', background: '#000', overflow: 'hidden', cursor: 'pointer'}}>
              {play === v.id ? (
                <iframe src={'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0&playsinline=1'} title={v.name} allow="autoplay; encrypted-media" allowFullScreen
                  style={{width: '100%', height: '100%', border: 0, display: 'block'}}></iframe>
              ) : (
                <React.Fragment>
                  <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt={v.name} loading="lazy"
                    style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
                  <span style={{position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 52, height: 52,
                    borderRadius: '50%', background: 'rgba(0,0,0,.66)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, paddingLeft: 4}}>▶</span>
                  <span style={{position: 'absolute', right: 8, bottom: 8, background: 'rgba(0,0,0,.78)', color: '#fff',
                    fontSize: 11, fontWeight: 600, padding: '3px 7px', letterSpacing: '.04em'}}>{v.d}</span>
                </React.Fragment>
              )}
            </div>
            <div style={{fontSize: 15, fontWeight: 600, marginTop: 12}}>{v.name}</div>
            {v.q ? <div style={{fontSize: 14, lineHeight: 1.6, color: 'var(--ed-text-secondary)', marginTop: 6}}>"{v.q}"</div> : null}
          </div>
        ))}
      </div>
    </Section>
  );
}


/* ── thanh CTA luôn hiện ở đáy màn hình ── */
function StickyCta() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 1.2;
      if (document.body.dataset.modal === '1') { setShow(false); return; }
      const end = document.getElementById('dangky');
      const atEnd = end ? end.getBoundingClientRect().top < window.innerHeight : false;
      setShow(past && !atEnd);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="sticky" style={{position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 140,
      background: 'var(--ed-ink)', borderTop: '1px solid rgba(244,240,230,.16)',
      transform: show ? 'none' : 'translateY(110%)', transition: 'transform .45s cubic-bezier(.16,1,.3,1)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto', padding: '14px ' + M, display: 'flex', alignItems: 'center',
        justifyContent: 'flex-end', gap: 20, flexWrap: 'wrap'}}>
        <div style={{fontSize: 13, color: 'var(--ed-text-on-dark-dim)', flex: '1 1 200px', minWidth: 0}}>
          Lớp Professional giới hạn 15–20 người · khai giảng tối thứ 3 ngày 25/8
        </div>
        <a href="#program" data-cta="thanh-day" onClick={() => trackCta('thanh-day', 'Bấm để tìm hiểu chương trình')}
          style={{flex: '0 0 auto', display: 'inline-block', textDecoration: 'none', fontSize: 12, fontWeight: 700,
            letterSpacing: '.06em', textTransform: 'uppercase', padding: '16px 30px', lineHeight: 1.3,
            background: 'var(--ed-bone)', color: 'var(--ed-ink)'}}>Bấm để tìm hiểu chương trình</a>
      </div>
    </div>
  );
}

Object.assign(window, {FeedbackCards, CaseGalleries, CaseGallery, FeedbackStrip, StickyCta, VideoWall, CtaBand, trackCta, rich, QuoteVideos, H3, Marquee, Flourish, ImagePair, TrustBar, ProofStrip, ReviewCard, SP_UI: {H3, Section, Kicker, Chapter, Lede, ImageBreak, Flourish, ImagePair, ChainDiagram, OrderDiagram, Slot, SlotRow, H2, P, Paras, Pull, Btn, CtaRow, Rule, M, MEASURE, rich, FeedbackStrip},
  Hero, Lead, Pain, OldWays, Mechanism, Program, Proof, About, Chapter, Lede, ImageBreak});
