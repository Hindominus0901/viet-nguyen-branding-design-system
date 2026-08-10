/* Khối dùng chung cho phiên bản B (long-form) và C (short form) — long-form direct response, kiểu thư bán hàng dài:
   chữ to, câu ngắn, CTA lặp lại, bằng chứng dày. Copy lấy verbatim từ
   content-short.js (window.SPS) và content.js (window.SP). */
const SPB = window.SPS;
const SPL = window.SP;
const MB = 'clamp(24px,5vw,80px)';
const WRAP = {maxWidth: 1180, marginLeft: 'auto', marginRight: 'auto'};
const READ = {maxWidth: 760, marginLeft: 'auto', marginRight: 'auto'};

/* ── nguyên thể ── */
function VbBtn({children, href = '#offer', loc, size = 'lg', kind = 'gold', block}) {
  const pad = size === 'lg' ? '24px 46px' : '18px 32px';
  const bg = kind === 'gold' ? 'var(--ed-gold)' : kind === 'ink' ? 'var(--ed-ink)' : 'transparent';
  const fg = kind === 'ghost' ? 'var(--ed-ink)' : '#fff';
  return (
    <a href={href} data-cta onClick={() => window.trackCta(loc, String(children))}
      style={{display: block ? 'block' : 'inline-block', textAlign: 'center', textDecoration: 'none',
        background: bg, color: fg, border: kind === 'ghost' ? '2px solid var(--ed-ink)' : '2px solid transparent',
        padding: pad, fontSize: 'clamp(13px,1.3vw,16px)', fontWeight: 800, letterSpacing: '.04em', textTransform: 'uppercase'}}>
      {children}
    </a>
  );
}

function VbSection({children, tone = 'bone', id, pad = 'clamp(72px,10vw,150px)'}) {
  const bg = tone === 'ink' ? 'var(--ed-ink)' : tone === 'paper' ? 'var(--ed-paper)' : tone === 'white' ? '#fff' : 'var(--ed-bone)';
  return <section id={id} style={{background: bg, color: tone === 'ink' ? 'var(--ed-text-on-dark)' : 'var(--ed-text)', padding: pad + ' ' + MB}}>
    <div style={WRAP}>{children}</div></section>;
}

function VbDisplay({children, size = 'clamp(38px,6.4vw,86px)', align = 'left', style}) {
  return <h2 style={{fontSize: size, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-.035em', margin: 0, textAlign: align, textWrap: 'balance', ...style}}>{children}</h2>;
}

function VbEyebrow() {
  return null;
}

function VbP({children, size = 20, tone, style}) {
  return <p style={{fontSize: size, lineHeight: 1.7, margin: '0 0 24px',
    color: tone === 'ink' ? 'rgba(244,240,230,.8)' : 'var(--ed-text-secondary)', ...style}}>{children}</p>;
}

/* ── Hero ── */
function VbHero() {
  return (
    <section style={{background: 'var(--ed-ink)', color: 'var(--ed-text-on-dark)', padding: 'clamp(22px,3vw,32px) ' + MB + ' clamp(56px,8vw,110px)'}}>
      <div style={{...WRAP, display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'clamp(44px,7vw,90px)'}}>
        <img src="../../assets/logo-mark.png" alt="Viet Nguyen Branding" style={{height: 32, filter: 'brightness(0) invert(1)'}}/>
        <VbBtn href="#offer" loc="hero-nav" size="sm">Tham gia</VbBtn>
      </div>
      <div style={{...WRAP, textAlign: 'center', maxWidth: 980}}>
        <VbEyebrow tone="ink">{SPB.eyebrow}</VbEyebrow>
        <h1 style={{fontSize: 'clamp(38px,5.6vw,80px)', fontWeight: 800, lineHeight: 1.02, letterSpacing: '-.038em', margin: '0 auto 26px', maxWidth: '18ch'}}>
          Thương hiệu của bạn đáng giá hơn <span style={{color: 'var(--ed-gold-on-dark)'}}>những gì khách đang nhìn thấy</span>
        </h1>
        <p style={{fontSize: 'clamp(18px,2vw,23px)', lineHeight: 1.6, margin: '0 auto 34px', color: 'rgba(244,240,230,.8)', maxWidth: '44ch'}}>
          {SPB.h1}
        </p>
        <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginBottom: 'clamp(38px,5vw,60px)'}}>
          <VbBtn href="#offer" loc="hero-b">{SPB.cta}</VbBtn>
          <a href="#letter" style={{color: 'rgba(244,240,230,.62)', fontSize: 15, textDecoration: 'none', borderBottom: '1px solid rgba(244,240,230,.3)'}}>Đọc trước đã</a>
        </div>
        <div style={{maxWidth: 940, margin: '0 auto', position: 'relative'}}>
          <img src="../../assets/img/grid/vsl-poster.avif" alt="" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block'}}/>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none'}}>
            <span style={{width: 84, height: 84, borderRadius: '50%', background: 'var(--ed-gold)', display: 'grid', placeItems: 'center', fontSize: 26, color: '#fff'}}>▶</span>
          </div>
        </div>
        <div style={{fontSize: 13, letterSpacing: '.16em', textTransform: 'uppercase', color: 'rgba(244,240,230,.5)', marginTop: 14}}>{SPB.vslHint}</div>
        <p style={{fontSize: 13, color: 'rgba(244,240,230,.45)', marginTop: 22}}>Chương trình này không đụng gì tới sản phẩm của bạn. Nó sửa thứ khách nhìn thấy trước khi họ hỏi giá.</p>
      </div>
    </section>
  );
}

/* ── băng thương hiệu chạy ngang ── */
function VbBrandRail() {
  const names = ['Nami Space', 'KLJ by Dulahu', 'Kronos Luxury Timepieces', 'Fonci Skin Medical', 'Thiên Mộc Hương', 'Thưởng Trà', 'Lencis', 'Vingo Việt Nam', 'Healjn Spa', "D'art Beauté"];
  return (
    <div className="vnb-mq" style={{background: 'var(--ed-paper)', borderTop: '1px solid var(--ed-rule)', borderBottom: '1px solid var(--ed-rule)', overflow: 'hidden', whiteSpace: 'nowrap', padding: '22px 0'}}>
      <div style={{display: 'inline-block', animation: 'vnb-marquee 54s linear infinite'}}>
        {Array.from({length: 4}).map((_, k) => (
          <span key={k}>{names.map(n => (
            <span key={n} style={{fontSize: 'clamp(16px,1.8vw,22px)', fontWeight: 700, letterSpacing: '-.01em', color: 'var(--ed-text)', paddingRight: 42}}>
              {n}<span style={{color: 'var(--ed-gold)', paddingLeft: 42}}>◆</span></span>
          ))}</span>
        ))}
      </div>
    </div>
  );
}

/* ── dải số liệu ── */
function VbStats() {
  const stats = [['100', '+', 'thương hiệu đã trực tiếp tư vấn'], ['08', '+', 'ngành đã làm qua'], ['10', ' năm', 'làm hình ảnh cho brand Việt'], ['30', '+', 'video chia sẻ từ chủ thương hiệu']];
  return (
    <div style={{background: 'var(--ed-ink)', color: 'var(--ed-text-on-dark)', padding: 'clamp(56px,7vw,96px) ' + MB}}>
      <div style={{...WRAP, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap: 1, background: 'rgba(244,240,230,.16)'}}>
        {stats.map(s => (
          <div key={s[2]} style={{background: 'var(--ed-ink)', padding: 'clamp(24px,3vw,38px)'}}>
            <div style={{fontSize: 'clamp(44px,6vw,76px)', fontWeight: 800, letterSpacing: '-.04em', lineHeight: 1}}>
              {s[0]}<span style={{fontSize: '.38em', letterSpacing: 0}}>{s[1]}</span></div>
            <div style={{fontSize: 15, lineHeight: 1.55, color: 'rgba(244,240,230,.7)', marginTop: 14}}>{s[2]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── thân thư ── */
function VbLetter() {
  return (
    <VbSection id="letter" tone="white">
      <div style={READ}>
        <div style={{fontSize: 13, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginBottom: 30}}>
          Cập nhật ngày 10 tháng 8, 2026</div>
        <p style={{fontSize: 'clamp(22px,2.4vw,28px)', fontWeight: 700, lineHeight: 1.4, margin: '0 0 30px'}}>{SPB.salutation}</p>
        {SPB.open.map((t, i) => <VbP key={i} style={{color: 'var(--ed-text)'}}>{t}</VbP>)}
        <div style={{margin: '10px 0 36px'}}>
          {SPB.cases.map(c => (
            <div key={c.f} style={{padding: '20px 0', borderTop: '1px solid var(--ed-rule)'}}>
              <span style={{fontWeight: 800}}>{c.f}</span>
              <span style={{color: 'var(--ed-text-secondary)'}}> — {c.t}</span>
            </div>
          ))}
        </div>
        {SPB.after.map((t, i) => <VbP key={i} style={{color: 'var(--ed-text)'}}>{t}</VbP>)}
        <p style={{fontSize: 'clamp(26px,3.4vw,42px)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-.03em', margin: '40px 0 0'}}>{SPB.afterPunch}</p>
      </div>
    </VbSection>
  );
}

/* ── CTA lặp ── */
function VbCtaBand({note, label, loc, tone = 'gold'}) {
  const gold = tone === 'gold';
  return (
    <div style={{background: gold ? 'var(--ed-gold)' : 'var(--ed-ink)', color: '#fff', padding: 'clamp(44px,6vw,80px) ' + MB, textAlign: 'center'}}>
      <div style={{maxWidth: 820, margin: '0 auto'}}>
        <p style={{fontSize: 'clamp(22px,2.8vw,34px)', fontWeight: 800, lineHeight: 1.25, letterSpacing: '-.02em', margin: '0 0 30px'}}>{note}</p>
        <a href="#offer" data-cta onClick={() => window.trackCta(loc, label)}
          style={{display: 'inline-block', textDecoration: 'none', background: gold ? 'var(--ed-ink)' : 'var(--ed-gold)', color: '#fff',
            padding: '22px 44px', fontSize: 15, fontWeight: 800, letterSpacing: '.04em', textTransform: 'uppercase'}}>{label}</a>
      </div>
    </div>
  );
}

/* ── cơ chế ── */
function VbFix() {
  return (
    <VbSection tone="bone">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: 'clamp(30px,5vw,72px)', alignItems: 'start'}}>
        <div>
          <VbEyebrow>Cơ chế</VbEyebrow>
          <VbDisplay>{SPB.fixTitle}</VbDisplay>
        </div>
        <div>{SPB.fix.map((t, i) => <VbP key={i} style={i === 1 ? {color: 'var(--ed-text)', fontWeight: 600} : null}>{t}</VbP>)}</div>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(220px,100%),1fr))', gap: 16, marginTop: 'clamp(36px,5vw,64px)'}}>
        {[{s: '../../assets/img/ads/chanel.jpg', c: 'Chanel'}, {s: '../../assets/img/ads/dior.jpeg', c: 'Dior Sauvage'}, {s: '../../assets/img/ads/rolex.jpg', c: 'Rolex'}].map(it => (
          <figure key={it.s} style={{margin: 0}}>
            <img src={it.s} alt="" loading="lazy" style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block'}}/>
            <figcaption style={{paddingTop: 10, fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>{it.c}</figcaption>
          </figure>
        ))}
      </div>
    </VbSection>
  );
}

/* ── lịch 8 buổi ── */
function VbSessions() {
  return (
    <VbSection tone="ink">
      <VbEyebrow tone="ink">08 buổi</VbEyebrow>
      <VbDisplay style={{marginBottom: 44}}>Bạn có gì sau từng buổi</VbDisplay>
      <div>
        {SPB.sessions.map(s => (
          <div key={s[0]} style={{display: 'grid', gridTemplateColumns: 'clamp(70px,10vw,150px) 1fr', gap: 'clamp(16px,3vw,40px)',
            padding: 'clamp(20px,2.4vw,30px) 0', borderTop: '1px solid rgba(244,240,230,.16)', alignItems: 'baseline'}}>
            <div style={{fontSize: 'clamp(24px,3.4vw,46px)', fontWeight: 800, letterSpacing: '-.03em', color: 'var(--ed-gold-on-dark)'}}>{s[0]}</div>
            <div style={{fontSize: 'clamp(17px,1.8vw,22px)', lineHeight: 1.5, fontWeight: 600}}>{s[1]}</div>
          </div>
        ))}
      </div>
      <p style={{fontSize: 'clamp(19px,2vw,24px)', lineHeight: 1.6, marginTop: 40, maxWidth: '48ch', color: 'rgba(244,240,230,.8)'}}>{SPB.tableClose}</p>
    </VbSection>
  );
}

/* ── bạn sẽ biết ── */
function VbKnow() {
  return (
    <VbSection tone="white">
      <VbEyebrow>Nội dung</VbEyebrow>
      <VbDisplay style={{marginBottom: 48}}>{SPB.knowTitle}</VbDisplay>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(360px,100%),1fr))', gap: '0 clamp(30px,5vw,64px)'}}>
        {SPB.know.map((t, i) => (
          <div key={i} style={{display: 'grid', gridTemplateColumns: '54px 1fr', gap: 12, padding: '22px 0', borderTop: '1px solid var(--ed-rule)'}}>
            <span style={{fontSize: 15, fontWeight: 800, color: 'var(--ed-gold)'}}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{fontSize: 18, lineHeight: 1.6}}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{background: 'var(--ed-paper)', padding: 'clamp(30px,4vw,52px)', marginTop: 'clamp(36px,5vw,64px)'}}>
        <VbDisplay size="clamp(26px,3.4vw,44px)" style={{marginBottom: 18}}>{SPB.docTitle}</VbDisplay>
        <VbP style={{margin: 0, maxWidth: '60ch'}}>{SPB.doc}</VbP>
      </div>
    </VbSection>
  );
}

/* ── case: slide AFTER thật ── */
function VbCases() {
  const covers = {tmh: 'tmh-9.jpg', klj: 'klj-9.jpg', kronos: 'kronos-8.jpg', fonci: 'fonci-10.jpg', nami: 'nami-8.jpg', thuongtra: 'thuongtra-6.jpg', lencis: 'lencis-7.jpg', vingo: 'vingo-5.jpg'};
  const list = (window.SP_CASES || []).map(c => ({...c, cover: covers[c.slug] || c.imgs[c.imgs.length - 1]}));
  const [open, setOpen] = React.useState(-1);
  React.useEffect(() => {
    if (open < 0) return;
    const esc = e => { if (e.key === 'Escape') setOpen(-1); };
    document.addEventListener('keydown', esc);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = prev; };
  }, [open]);
  const cur = open >= 0 ? list[open] : null;
  return (
    <VbSection tone="bone">
      <VbEyebrow>Case study</VbEyebrow>
      <VbDisplay style={{marginBottom: 20}}>Feed sau khi có bản định hướng</VbDisplay>
      <VbP style={{marginBottom: 44, maxWidth: '52ch'}}>Bấm vào từng thương hiệu để xem trọn bộ hồ sơ: trước, quá trình làm việc, và feed sau khi có bản định hướng.</VbP>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(420px,100%),1fr))', gap: 24}}>
        {list.map((c, i) => (
          <button key={c.slug} onClick={() => setOpen(i)} style={{cursor: 'pointer', textAlign: 'left', border: 'none', background: 'none', padding: 0, font: 'inherit', color: 'inherit'}}>
            <div style={{background: '#fff', border: '1px solid var(--ed-rule)', position: 'relative'}}>
              <img src={'../../assets/img/case/' + c.cover} alt="" loading="lazy" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'contain', display: 'block'}}/>
              <span style={{position: 'absolute', right: 12, bottom: 12, background: 'var(--ed-ink)', color: '#fff', fontSize: 11, fontWeight: 700,
                letterSpacing: '.14em', textTransform: 'uppercase', padding: '7px 12px'}}>{c.imgs.length} trang</span>
            </div>
            <div style={{paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12}}>
              <div>
                <div style={{fontSize: 16, fontWeight: 800}}>{c.name}</div>
                <div style={{fontSize: 12, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 4}}>{c.cat}</div>
              </div>
              <span style={{fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ed-gold)', whiteSpace: 'nowrap'}}>Xem hồ sơ →</span>
            </div>
          </button>
        ))}
      </div>
      {cur ? (
        <div onClick={() => setOpen(-1)} style={{position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(0,0,0,.93)', overflowY: 'auto', padding: 'clamp(56px,7vw,80px) clamp(16px,4vw,60px)'}}>
          <div onClick={e => e.stopPropagation()} style={{maxWidth: 1080, margin: '0 auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, marginBottom: 26}}>
              <div>
                <div style={{fontSize: 'clamp(24px,3vw,38px)', fontWeight: 800, color: '#fff', letterSpacing: '-.03em'}}>{cur.name}</div>
                <div style={{fontSize: 12, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.5)', marginTop: 6}}>{cur.cat} · {cur.imgs.length} trang</div>
              </div>
              <button onClick={() => setOpen(-1)} style={{cursor: 'pointer', background: 'none', border: '1px solid rgba(255,255,255,.4)', color: '#fff', fontSize: 20, width: 46, height: 46, lineHeight: 1}}>×</button>
            </div>
            <div style={{display: 'grid', gap: 14}}>
              {cur.imgs.map(src => (
                <img key={src} src={'../../assets/img/case/' + src} alt="" loading="lazy" style={{width: '100%', display: 'block', background: '#fff'}}/>
              ))}
            </div>
            <div style={{textAlign: 'center', padding: '34px 0 10px'}}>
              <button onClick={() => setOpen(-1)} style={{cursor: 'pointer', background: 'var(--ed-gold)', border: 'none', color: '#fff', font: 'inherit',
                fontSize: 13, fontWeight: 800, letterSpacing: '.06em', textTransform: 'uppercase', padding: '18px 34px'}}>Đóng</button>
            </div>
          </div>
        </div>
      ) : null}
    </VbSection>
  );
}

/* ── trích dẫn + video ── */
function VbQuotes() {
  return (
    <VbSection tone="white">
      <VbEyebrow>{SPB.proofTitle}</VbEyebrow>
      <VbDisplay style={{marginBottom: 48}}>Họ nói gì sau khi làm xong</VbDisplay>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(300px,100%),1fr))', gap: 20}}>
        {SPB.quotes.map(q => (
          <a key={q.n} href={'https://www.youtube.com/watch?v=' + q.id} target="_blank" rel="noopener"
            style={{textDecoration: 'none', color: 'inherit', background: 'var(--ed-paper)', border: '1px solid var(--ed-rule)', padding: 'clamp(22px,3vw,32px)', display: 'block'}}>
            <div style={{position: 'relative', marginBottom: 20}}>
              <img src={'https://i.ytimg.com/vi/' + q.id + '/hqdefault.jpg'} alt="" loading="lazy" style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block'}}/>
              <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center'}}>
                <span style={{width: 52, height: 52, borderRadius: '50%', background: 'rgba(20,18,16,.6)', color: '#fff', display: 'grid', placeItems: 'center'}}>▶</span>
              </div>
            </div>
            <p style={{fontSize: 19, fontWeight: 700, lineHeight: 1.45, margin: '0 0 14px'}}>“{q.q}”</p>
            <div style={{fontSize: 13, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>{q.n}</div>
          </a>
        ))}
      </div>
    </VbSection>
  );
}

/* ── bảng giá ── */
function VbOffer() {
  return (
    <VbSection id="offer" tone="ink">
      <VbEyebrow tone="ink">{SPB.offerTitle}</VbEyebrow>
      <VbDisplay style={{marginBottom: 48}}>Chọn cách bạn muốn đi</VbDisplay>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: 20}}>
        {SPB.plans.map(p => (
          <div key={p.name} style={{background: p.highlight ? 'var(--ed-bone)' : 'transparent', color: p.highlight ? 'var(--ed-text)' : 'inherit',
            border: p.highlight ? '2px solid var(--ed-gold)' : '1px solid rgba(244,240,230,.22)', padding: 'clamp(28px,4vw,48px)', display: 'flex', flexDirection: 'column'}}>
            <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '.2em', color: p.highlight ? 'var(--ed-gold)' : 'var(--ed-gold-on-dark)', marginBottom: 18}}>{p.name}</div>
            <div style={{fontSize: 'clamp(34px,4.6vw,58px)', fontWeight: 800, letterSpacing: '-.035em', lineHeight: 1}}>{p.price}</div>
            <div style={{fontSize: 15, marginTop: 12, color: p.highlight ? 'var(--ed-text-secondary)' : 'rgba(244,240,230,.66)'}}>{p.when}</div>
            <div style={{fontSize: 13, marginTop: 6, color: p.highlight ? 'var(--ed-text-faint)' : 'rgba(244,240,230,.46)'}}>Chưa bao gồm VAT 8%</div>
            <div style={{margin: '28px 0 32px'}}>
              {p.items.map(it => (
                <div key={it} style={{display: 'grid', gridTemplateColumns: '24px 1fr', gap: 8, padding: '11px 0',
                  borderTop: '1px solid ' + (p.highlight ? 'var(--ed-rule)' : 'rgba(244,240,230,.16)')}}>
                  <span style={{color: p.highlight ? 'var(--ed-gold)' : 'var(--ed-gold-on-dark)', fontWeight: 700}}>✓</span>
                  <span style={{fontSize: 16, lineHeight: 1.55}}>{it}</span>
                </div>
              ))}
            </div>
            <div style={{marginTop: 'auto'}}>
              <a href="#offer" data-cta onClick={() => window.trackCta('offer-' + p.name, p.name)}
                style={{display: 'block', textAlign: 'center', textDecoration: 'none', padding: '20px 28px', fontSize: 14, fontWeight: 800,
                  letterSpacing: '.04em', textTransform: 'uppercase',
                  background: p.highlight ? 'var(--ed-gold)' : 'transparent',
                  color: p.highlight ? '#fff' : 'var(--ed-text-on-dark)',
                  border: p.highlight ? '2px solid var(--ed-gold)' : '1px solid rgba(244,240,230,.45)'}}>
                {p.highlight ? SPB.offerCtas[0] : SPB.offerCtas[1]}</a>
            </div>
          </div>
        ))}
      </div>
    </VbSection>
  );
}

/* ── bảo chứng ── */
function VbGuarantee() {
  return (
    <div style={{background: 'var(--ed-gold)', color: '#fff', padding: 'clamp(56px,8vw,120px) ' + MB}}>
      <div style={{...WRAP, textAlign: 'center'}}>
        <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '.24em', textTransform: 'uppercase', opacity: .82, marginBottom: 26}}>{SPB.guaranteeTitle}</div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))', gap: 'clamp(24px,4vw,56px)', textAlign: 'left'}}>
          {SPB.guarantee.map((t, i) => (
            <p key={i} style={{fontSize: 'clamp(20px,2.3vw,28px)', fontWeight: 700, lineHeight: 1.4, margin: 0}}>{t}</p>
          ))}
        </div>
        <p style={{fontSize: 17, lineHeight: 1.7, margin: '40px auto 0', maxWidth: '70ch', opacity: .88, textAlign: 'left'}}>{SPB.guaranteeClose}</p>
      </div>
    </div>
  );
}

/* ── không nên tham gia ── */
function VbReject() {
  return (
    <VbSection tone="paper">
      <VbEyebrow>Bộ lọc</VbEyebrow>
      <VbDisplay style={{marginBottom: 44}}>{SPB.rejectTitle}</VbDisplay>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: 20}}>
        {SPB.reject.map((t, i) => (
          <div key={i} style={{background: '#fff', border: '1px solid var(--ed-rule)', padding: 'clamp(24px,3vw,34px)'}}>
            <div style={{fontSize: 20, color: '#8b2635', fontWeight: 700, marginBottom: 12}}>✕</div>
            <p style={{fontSize: 17, lineHeight: 1.65, margin: 0}}>{t}</p>
          </div>
        ))}
      </div>
    </VbSection>
  );
}

/* ── FAQ dạng bài viết ── */
function VbFaq() {
  const [open, setOpen] = React.useState(-1);
  return (
    <VbSection tone="white">
      <VbEyebrow>Hỏi đáp</VbEyebrow>
      <VbDisplay style={{marginBottom: 40}}>Những gì bạn hay hỏi trước khi đăng ký</VbDisplay>
      <div style={READ}>
        {SPL.faq.map((f2, i) => (
          <div key={i} style={{borderTop: '1px solid var(--ed-rule)'}}>
            <button onClick={() => setOpen(open === i ? -1 : i)} style={{cursor: 'pointer', width: '100%', textAlign: 'left', background: 'none', border: 'none',
              padding: '28px 0', font: 'inherit', color: 'inherit', display: 'grid', gridTemplateColumns: '1fr 34px', gap: 16, alignItems: 'start'}}>
              <span style={{fontSize: 'clamp(19px,2vw,25px)', fontWeight: 800, lineHeight: 1.35, letterSpacing: '-.02em'}}>{f2.q}</span>
              <span style={{fontSize: 26, lineHeight: 1, color: 'var(--ed-gold)', textAlign: 'right'}}>{open === i ? '−' : '+'}</span>
            </button>
            {open === i ? (
              <p style={{fontSize: 18, lineHeight: 1.75, margin: '0 0 30px', color: 'var(--ed-text-secondary)', maxWidth: '64ch'}}>{f2.a}</p>
            ) : null}
          </div>
        ))}
      </div>
    </VbSection>
  );
}

/* ── chốt ── */
function VbClose() {
  return (
    <VbSection tone="ink">
      <div style={{textAlign: 'center', maxWidth: 900, margin: '0 auto'}}>
        <VbDisplay align="center" style={{marginBottom: 28}}>{SPB.closeLine}</VbDisplay>
        <VbBtn href="#offer" loc="chot-b">{SPB.closeCta}</VbBtn>
        <p style={{fontSize: 17, lineHeight: 1.7, color: 'rgba(244,240,230,.7)', margin: '30px auto 0', maxWidth: '52ch'}}>{SPB.closeNote}</p>
        <p style={{fontSize: 15, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(244,240,230,.5)', marginTop: 44}}>{SPB.sign}</p>
      </div>
    </VbSection>
  );
}

Object.assign(window, {VbBtn, VbSection, VbDisplay, VbEyebrow, VbP, VbHero, VbBrandRail, VbStats, VbLetter, VbCtaBand, VbFix, VbSessions, VbKnow, VbCases, VbQuotes, VbOffer, VbGuarantee, VbReject, VbFaq, VbClose});
