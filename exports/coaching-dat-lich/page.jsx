/* Trang bán coaching 1-1 — editorial VNB, VSL trống, case, cơ chế, form đặt lịch. */
const C = window.COACHING;
const A = C.assets;
const M = 'clamp(24px, 5vw, 80px)';
const MEASURE = '720px';

function Kicker({children}) {
  return <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700,
    color: 'var(--ed-gold)', marginBottom: 16}}>{children}</div>;
}

function Section({tone, children, id}) {
  const paper = tone === 'paper';
  const ink = tone === 'ink';
  return (
    <section id={id} className="rv" style={{
      background: ink ? 'var(--ed-ink)' : paper ? 'var(--ed-paper)' : 'var(--ed-bone)',
      color: ink ? 'var(--ed-text-on-dark)' : 'var(--ed-text)',
      padding: 'clamp(64px,9vw,120px) ' + M
    }}>{children}</section>
  );
}

function H2({children, ink}) {
  return <h2 style={{fontSize: 'clamp(28px,3.6vw,44px)', fontWeight: 700, lineHeight: 1.15, letterSpacing: '-.022em',
    margin: '0 0 22px', maxWidth: '22ch', color: ink ? 'var(--ed-text-on-dark)' : 'var(--ed-ink)'}}>{children}</h2>;
}

function P({children, ink}) {
  return <p style={{fontSize: 18, lineHeight: 1.8, margin: '0 0 16px', maxWidth: MEASURE,
    color: ink ? 'rgba(244,240,230,.78)' : 'var(--ed-text-body)'}}>{children}</p>;
}

function Cta({href, loc, children}) {
  const h = C.hero;
  const label = children || h.cta;
  return (
    <a href={href} data-cta onClick={() => window.trackCta && window.trackCta(loc)} className="hero-cta">
      <span>{label}</span>
      {h.ctaPlus ? <span className="hero-cta-plus">{h.ctaPlus}</span> : null}
    </a>
  );
}

function Marquee() {
  const line = C.marquee;
  return (
    <div className="vnb-mq" style={{background: 'var(--ed-ink)', overflow: 'hidden', whiteSpace: 'nowrap', padding: '13px 0'}}>
      <div style={{display: 'inline-block', animation: 'vnb-marquee 42s linear infinite'}}>
        {Array.from({length: 8}).map((_, i) => (
          <span key={i} style={{fontSize: 12, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase',
            color: 'var(--ed-text-on-dark)', paddingRight: 34}}>
            {line}<span style={{color: 'var(--ed-gold-on-dark)', paddingLeft: 34}}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  const h = C.hero;
  return (
    <section className="hero">
      <div className="hero-bar">
        <a href="#top" aria-label="Về đầu trang"><img src={A + '/logo-mark.png'} alt="Viet Nguyen Branding" style={{height: 34}}/></a>
        <span className="hero-bar-k">{h.bar || h.kicker}</span>
      </div>
      <div className="hero-copy">
        <div className="hero-kicker">{h.kicker}</div>
        <h1 className="hero-h1">{h.title}</h1>
        <p className="hero-quote">“{h.quote}”</p>
        <p className="hero-line">{h.line}</p>
        <Cta href="#dat-lich" loc="hero" />
        <div className="hero-stars">
          <span className="hero-stars-marks" aria-hidden="true">★★★★★</span>
          <a href="#videos">{h.stars}</a>
          <span className="hero-stars-note">{h.starsNote}</span>
        </div>
      </div>
      <div className="hero-vsl-wrap">
        <div className="hero-vsl">
          <div style={{aspectRatio: '16 / 9'}}>
            <img src={A + '/' + h.poster} alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
          </div>
          <div className="hero-play" aria-hidden="true"><span>▶</span></div>
        </div>
        {h.vslNote ? <p className="hero-vsl-note">{h.vslNote}</p> : null}
      </div>
    </section>
  );
}

function BrandMarquee() {
  const line = C.brandMarquee;
  return (
    <div className="vnb-mq brand-mq">
      <div style={{display: 'inline-block', animation: 'vnb-marquee 48s linear infinite'}}>
        {Array.from({length: 6}).map((_, i) => (
          <span key={i} className="brand-mq-item">
            {line}<span className="brand-mq-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function TrustBar() {
  return (
    <div style={{background: 'var(--ed-ink)', padding: 'clamp(36px,4vw,52px) ' + M + ' clamp(44px,5vw,64px)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto', display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: 1, background: 'rgba(244,240,230,.14)'}}>
        {C.trust.map((s, i) => (
          <div key={i} style={{background: 'var(--ed-ink)', padding: '30px 26px'}}>
            <div style={{fontSize: 'clamp(30px,3.6vw,42px)', fontWeight: 700, letterSpacing: '-.02em',
              color: 'var(--ed-gold-on-dark)', lineHeight: 1}}>{s.n}</div>
            <div style={{marginTop: 12, fontSize: 13, lineHeight: 1.6, color: 'var(--ed-text-on-dark-dim)'}}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseGalleries() {
  const list = window.COACHING_CASES || [];
  const [slug, setSlug] = React.useState(list.length ? list[0].slug : '');
  const b = list.find(x => x.slug === slug) || list[0];
  if (!b) return null;
  return (
    <Section>
      <div style={{maxWidth: 1080, margin: '0 auto'}}>
        <Kicker>{C.cases.kicker}</Kicker>
        <H2>{C.cases.h2}</H2>
        <P>{C.cases.sub}</P>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, margin: '36px 0 26px'}}>
          {list.map(x => {
            const on = x.slug === b.slug;
            return (
              <button key={x.slug} type="button" data-tab="brand" aria-pressed={on ? 'true' : 'false'} onClick={() => setSlug(x.slug)}
                style={{padding: '14px 18px', fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase',
                  fontFamily: 'inherit', cursor: 'pointer', background: on ? 'var(--ed-ink)' : 'transparent',
                  color: on ? 'var(--ed-bone)' : 'var(--ed-text)', border: '1px solid ' + (on ? 'var(--ed-ink)' : 'var(--ed-rule)')}}>
                {x.name}
              </button>
            );
          })}
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 16}}>
          <div style={{fontSize: 22, fontWeight: 700}}>{b.name}</div>
          <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', fontWeight: 600}}>{b.cat}</div>
        </div>
        <div key={b.slug} data-noreveal="1" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(280px,100%),1fr))', gap: 14}}>
          {b.imgs.map((f, i) => (
            <img key={i} src={A + '/img/case/' + f} alt={b.name + ' — ' + (i + 1)} loading="lazy"
              style={{width: '100%', height: 'auto', display: 'block', border: '1px solid var(--ed-rule)',
                opacity: 0, animation: 'vnb-fade-up .28s ease-out forwards', animationDelay: Math.min(i, 6) * 20 + 'ms'}}/>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Quotes() {
  return (
    <Section tone="paper">
      <div style={{maxWidth: 1080, margin: '0 auto'}}>
        <Kicker>{C.quotes.kicker}</Kicker>
        <H2>{C.quotes.h2}</H2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(280px,100%),1fr))', gap: 16, marginTop: 36}}>
          {C.quotes.items.map((it, i) => (
            <figure key={i} style={{margin: 0, background: 'var(--ed-bone)', border: '1px solid var(--ed-rule)', padding: '26px 24px'}}>
              <div style={{color: 'var(--ed-gold)', letterSpacing: '.2em', marginBottom: 12}}>★★★★★</div>
              <blockquote style={{margin: 0, fontSize: 17, lineHeight: 1.65, fontWeight: 500}}>“{it.q}”</blockquote>
              <figcaption style={{marginTop: 18}}>
                <div style={{fontSize: 14, fontWeight: 700}}>{it.n}</div>
                <div style={{fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 4}}>{it.r}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Videos() {
  const ref = React.useRef(null);
  const nudge = d => { const el = ref.current; if (el) el.scrollBy({left: d * (el.clientWidth * .75), behavior: 'smooth'}); };
  return (
    <Section id="videos">
      <div style={{maxWidth: 1080, margin: '0 auto'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, marginBottom: 28, flexWrap: 'wrap'}}>
          <div>
            <Kicker>{C.videos.kicker}</Kicker>
            <h2 className="vid-h2">{C.videos.h2}</h2>
          </div>
          <div style={{display: 'flex', gap: 10}}>
            {[['‹', -1], ['›', 1]].map(([t, d]) => (
              <button key={t} type="button" onClick={() => nudge(d)} aria-label={d < 0 ? 'Lùi' : 'Tiến'}
                style={{cursor: 'pointer', width: 46, height: 46, border: '1px solid var(--ed-rule)', background: '#fff',
                  color: 'var(--ed-ink)', fontSize: 20, lineHeight: 1}}>{t}</button>
            ))}
          </div>
        </div>
        <div ref={ref} className="vid-row">
          {C.videos.items.map(v => (
            <a key={v.id} href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener noreferrer"
              className="vid-card">
              <div className="vid-thumb">
                <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt="" loading="lazy"/>
                <span className="vid-play" aria-hidden="true">▶</span>
                <span className="vid-dur">{v.d}</span>
              </div>
              <div className="vid-name">{v.name}</div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Mechanism() {
  const B = C.mechanism;
  return (
    <Section tone="paper">
      <div style={{maxWidth: 1000, margin: '0 auto'}}>
        <Kicker>{B.kicker}</Kicker>
        <H2>{B.h2}</H2>
        {B.intro.map((t, i) => <P key={i}>{t}</P>)}
        <div style={{marginTop: 28}}>
          {B.questions.map((q, i) => (
            <div key={q.n} style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(280px,100%),1fr))',
              gap: 'clamp(20px,4vw,48px)', alignItems: 'center', padding: 'clamp(28px,4vw,44px) 0',
              borderTop: '1px solid var(--ed-rule)'}}>
              <div style={{order: i % 2 ? 2 : 1}}>
                <div style={{fontSize: 12, letterSpacing: '.2em', fontWeight: 700, color: 'var(--ed-gold)', marginBottom: 14}}>BƯỚC {q.n}</div>
                <h3 style={{fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 700, lineHeight: 1.25, margin: '0 0 16px'}}>{q.q}</h3>
                <P>{q.body}</P>
              </div>
              <div style={{order: i % 2 ? 1 : 2}}>
                <img src={A + '/' + q.img} alt={'Bước ' + q.n + ': ' + q.q} loading="lazy"
                  style={{width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', display: 'block'}}/>
              </div>
            </div>
          ))}
        </div>
        <p style={{fontSize: 22, fontWeight: 600, lineHeight: 1.45, maxWidth: MEASURE, margin: '28px 0 16px'}}>{B.punch}</p>
        <P>{B.close}</P>
        <div style={{marginTop: 32}}><Cta href="#dat-lich" loc="sau-co-che">{C.hero.cta}</Cta></div>
      </div>
    </Section>
  );
}

function RunCases() {
  const B = C.run;
  const feat = B.featured;
  return (
    <Section>
      <div style={{maxWidth: 1000, margin: '0 auto'}}>
        <Kicker>{B.kicker}</Kicker>
        <H2>{B.h2}</H2>
        <P>{B.intro}</P>
        {feat ? (
          <article className="run-feat">
            <figure style={{margin: 0}}>
              <img src={A + '/img/' + feat.cover} alt={feat.name} loading="lazy"
                style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block'}}/>
              <figcaption style={{paddingTop: 12}}>
                <div style={{fontSize: 18, fontWeight: 700}}>{feat.name}</div>
                <div style={{fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 4}}>{feat.who} · {feat.cat}</div>
              </figcaption>
            </figure>
            <div>
              <div className="run-metric">{feat.metric}</div>
              <div className="run-lab">Vấn đề</div>
              <P>{feat.problem}</P>
              <div className="run-lab">Ba câu hỏi</div>
              <P>{feat.ask}</P>
              <div className="run-lab">Giải pháp</div>
              <P>{feat.solution}</P>
              <div className="run-lab">Kết quả</div>
              <P>{feat.result}</P>
            </div>
          </article>
        ) : null}
        {B.items.map(it => (
          <article key={it.slug} className="run-item">
            <figure style={{margin: 0}}>
              <img src={A + '/img/case/' + it.cover} alt={it.name} loading="lazy"
                style={{width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', display: 'block', border: '1px solid var(--ed-rule)'}}/>
              <figcaption style={{paddingTop: 12}}>
                <div style={{fontSize: 18, fontWeight: 700}}>{it.name}</div>
                <div style={{fontSize: 12, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 4}}>{it.cat}</div>
              </figcaption>
            </figure>
            <div>
              <div className="run-lab">Vấn đề</div>
              <P>{it.problem}</P>
              <div className="run-lab">Ba câu hỏi</div>
              <P>{it.ask}</P>
              <div className="run-lab">Giải pháp</div>
              <P>{it.solution}</P>
              <div className="run-lab">Kết quả</div>
              <P>{it.result}</P>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Booking() {
  const Form = window.CoachingForm;
  return (
    <Section tone="paper" id="dat-lich">
      <div style={{maxWidth: 720, margin: '0 auto'}}>
        <Kicker>{C.form.kicker}</Kicker>
        {Form ? <Form /> : <p style={{fontSize: 17, color: 'var(--ed-text-secondary)'}}>Đang tải form…</p>}
      </div>
    </Section>
  );
}

function Sticky() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const on = () => {
      const form = document.getElementById('dat-lich');
      let overForm = false;
      if (form) {
        const r = form.getBoundingClientRect();
        overForm = r.top < window.innerHeight - 72 && r.bottom > 96;
      }
      setShow(window.scrollY > 480 && !overForm);
    };
    on();
    window.addEventListener('scroll', on, {passive: true});
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return (
    <div className={'sticky' + (show ? ' on' : '')}>
      <div className="sticky-copy">
        <strong>Audit chiến lược 30 phút</strong>
        <span>{C.sticky.note}</span>
      </div>
      <a href="#dat-lich" data-cta className="sticky-cta">{C.sticky.cta}</a>
    </div>
  );
}

function Footer() {
  const f = C.footer;
  return (
    <footer style={{background: 'var(--ed-bone)', padding: 'clamp(56px,7vw,88px) ' + M + ' clamp(36px,4vw,52px)'}}>
      <div style={{maxWidth: 1080, margin: '0 auto'}}>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 'clamp(28px,4vw,56px)'}}>
          <div>
            <img src={A + '/logo-mark.png'} alt="Viet Nguyen Branding" style={{height: 52, marginBottom: 18}}/>
            <p style={{fontSize: 15, lineHeight: 1.7, color: 'var(--ed-text-secondary)', margin: 0, maxWidth: '30ch'}}>{f.blurb}</p>
          </div>
          <div>
            <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-text-faint)', marginBottom: 18}}>Liên hệ</div>
            {f.contact.map((it, j) => (
              <a key={j} href={it.h} target="_blank" rel="noopener noreferrer"
                style={{display: 'block', fontSize: 18, lineHeight: 1.5, color: 'var(--ed-text-body)', textDecoration: 'none', padding: '8px 0'}}>{it.x}</a>
            ))}
          </div>
          <div>
            <div style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ed-text-faint)', marginBottom: 18}}>Pháp lý</div>
            {f.legal.map((it, j) => (
              <a key={j} href={it.h}
                style={{display: 'block', fontSize: 18, lineHeight: 1.5, color: 'var(--ed-text-body)', textDecoration: 'none', padding: '8px 0'}}>{it.x}</a>
            ))}
          </div>
        </div>
        <div style={{marginTop: 'clamp(40px,5vw,64px)', paddingTop: 26, borderTop: '1px solid var(--ed-rule)',
          display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap',
          fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--ed-text-faint)'}}>
          <span>© Viet Nguyen Branding</span>
          <span>Coaching 1-1 · Đặt lịch audit</span>
        </div>
      </div>
    </footer>
  );
}

function Page() {
  return (
    <div className="page-pad" id="top">
      <Sticky />
      <Marquee />
      <Hero />
      <BrandMarquee />
      <TrustBar />
      <CaseGalleries />
      <Quotes />
      <Videos />
      <Mechanism />
      <RunCases />
      <Booking />
      <Footer />
    </div>
  );
}

window.trackCta = window.trackCta || function (loc) {
  try { if (window.fbq) window.fbq('trackCustom', 'CoachingCta', {loc: loc}); } catch (e) {}
  try { if (window.gtag) window.gtag('event', 'coaching_cta', {loc: loc}); } catch (e) {}
};

(function boot(n) {
  if (window.CoachingForm && window.ReactDOM && document.getElementById('root')) {
    ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
    return;
  }
  if (n > 80) return;
  setTimeout(function () { boot(n + 1); }, 50);
})(0);
