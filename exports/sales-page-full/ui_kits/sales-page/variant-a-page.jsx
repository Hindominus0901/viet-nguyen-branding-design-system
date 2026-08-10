/* Phiên bản A — cấu trúc kiểu trang challenge: VSL trên đầu, tường bằng chứng dày,
   cơ chế 3 bước, bộ lọc từ chối, và một vòng phỏng vấn trước khi được mua.
   Chỉ mượn BỐ CỤC. Chữ, màu, kiểu chữ vẫn của Viet Nguyen Branding. */
const {Section, Kicker, H2, P, Paras, Pull, Slot, SlotRow, M, MEASURE} = window.SP_UI;
const SPA = window.SP;

/* ── Hero: VSL + ba gạch bảo chứng ── */
function VaHero() {
  const h = SPA.hooks.C;
  return (
    <section style={{background: 'var(--ed-ink)', color: 'var(--ed-text-on-dark)', padding: '0 0 clamp(48px,6vw,72px)'}}>
      <div style={{padding: 'clamp(24px,3vw,34px) ' + M, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <img src="../../assets/logo-mark.png" alt="Viet Nguyen Branding" style={{height: 34, filter: 'brightness(0) invert(1)'}}/>
        <span style={{fontSize: 12, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(244,240,230,.55)'}}>Khai giảng 25/8</span>
      </div>
      <div style={{padding: 'clamp(30px,4vw,52px) ' + M + ' 0', textAlign: 'center'}}>
        <Kicker tone="ink">{h.eyebrow}</Kicker>
        <h1 style={{fontSize: 'clamp(26px,3.1vw,46px)', fontWeight: 700, lineHeight: 1.16, letterSpacing: '-.022em',
          margin: '0 auto 22px', maxWidth: '46ch'}}>{h.title}</h1>
        <p style={{fontSize: 19, lineHeight: 1.8, margin: '0 auto 34px', maxWidth: '54ch', color: 'rgba(244,240,230,.78)'}}>
          Tám buổi tối để bạn tự viết ra bản <span style={{whiteSpace: 'nowrap'}}>định hướng</span> <span style={{whiteSpace: 'nowrap'}}>hình ảnh</span> của <span style={{whiteSpace: 'nowrap'}}>thương hiệu</span> mình.</p>
      </div>
      <div style={{padding: '0 ' + M}}>
        <div style={{maxWidth: 900, margin: '0 auto', position: 'relative'}}>
          <div style={{aspectRatio: '16 / 9'}}>
            <img src="../../assets/img/grid/vsl-poster.avif" alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
          </div>
          <div style={{position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none'}}>
            <span style={{width: 74, height: 74, borderRadius: '50%', background: 'rgba(20,18,16,.55)', border: '1px solid rgba(244,240,230,.5)',
              display: 'grid', placeItems: 'center', fontSize: 22, color: '#fff'}}>▶</span>
          </div>
        </div>
      </div>
      <div style={{padding: 'clamp(30px,4vw,44px) ' + M + ' 0', maxWidth: 720, margin: '0 auto'}}>
        {['100+ thương hiệu doanh thu 3–100 tỷ đã đi qua chương trình.',
          '01 buổi 1-1 riêng cho case của bạn, kèm 01 tháng hỗ trợ sau khoá.',
          'Lớp Professional giới hạn 15–20 người, chữa bài trực tiếp trên brand của bạn.'].map((t, i) => (
          <div key={i} style={{display: 'flex', gap: 14, padding: '14px 0', borderBottom: '1px solid rgba(244,240,230,.14)'}}>
            <span style={{color: 'var(--ed-gold-on-dark)', fontWeight: 700}}>✓</span>
            <span style={{fontSize: 17, lineHeight: 1.65, color: 'rgba(244,240,230,.86)'}}>{t}</span>
          </div>
        ))}
        <div style={{textAlign: 'center', marginTop: 34}}>
          <a href="#offer" data-cta onClick={() => window.trackCta('hero-a', 'dang-ky')} style={{display: 'inline-block', textDecoration: 'none', fontSize: 12,
            fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 38px', background: 'var(--ed-gold)', color: '#fff'}}>
            {SPA.cta.primary}</a>
        </div>
      </div>
    </section>
  );
}

/* ── Tường thumbnail video cảm nhận, ngay dưới hero ── */
function VaVideoGrid() {
  const list = SPA.proof.videoList;
  const ref = React.useRef(null);
  const nudge = d => { const el = ref.current; if (el) el.scrollBy({left: d * (el.clientWidth * .8), behavior: 'smooth'}); };
  return (
    <Section tone="paper" tightBottom>
      <Kicker>{SPA.proof.videoSub}</Kicker>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, maxWidth: 1080, margin: '0 auto 28px'}}>
        <H2 style={{margin: 0}}>{SPA.proof.videoTitle}</H2>
        <div style={{display: 'flex', gap: 10}}>
          {[['‹', -1], ['›', 1]].map(([t, d]) => (
            <button key={t} onClick={() => nudge(d)} aria-label={d < 0 ? 'Lùi' : 'Tiến'}
              style={{cursor: 'pointer', width: 46, height: 46, border: '1px solid var(--ed-rule)', background: '#fff', color: 'var(--ed-ink)', fontSize: 20, lineHeight: 1}}>{t}</button>
          ))}
        </div>
      </div>
      <div ref={ref} style={{display: 'flex', gap: 14, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingBottom: 8, maxWidth: 1080, margin: '0 auto'}}>
        {list.map(v => (
          <a key={v.id} href={'https://www.youtube.com/watch?v=' + v.id} target="_blank" rel="noopener"
            style={{textDecoration: 'none', color: 'inherit', flex: '0 0 clamp(220px,24vw,280px)', scrollSnapAlign: 'start'}}>
            <div style={{position: 'relative'}}>
              <img src={'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'} alt="" loading="lazy"
                style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block'}}/>
              <span style={{position: 'absolute', right: 8, bottom: 8, background: 'rgba(20,18,16,.8)', color: '#fff',
                fontSize: 11, padding: '3px 7px', letterSpacing: '.06em'}}>{v.d}</span>
            </div>
            <div style={{fontSize: 13, fontWeight: 600, lineHeight: 1.4, paddingTop: 9}}>{v.name}</div>
          </a>
        ))}
      </div>
    </Section>
  );
}

/* ── Lưới sản phẩm thật của học viên ── */
function VaStudentWork() {
  const items = [
    {src: 'nami-8.jpg', n: 'Nami Space', f: 'Trang sức thủ công'},
    {src: 'klj-9.jpg', n: 'KLJ by Dulahu', f: 'Trang sức'},
    {src: 'kronos-8.jpg', n: 'Kronos Luxury Timepieces', f: 'Đồng hồ'},
    {src: 'fonci-10.jpg', n: 'Fonci Skin Medical', f: 'Spa & Beauty'},
    {src: 'tmh-9.jpg', n: 'Thiên Mộc Hương', f: 'Trang sức trầm hương'},
    {src: 'thuongtra-6.jpg', n: 'Thưởng Trà', f: 'F&B'}
  ];
  return (
    <Section>
      <Kicker>Không mockup, không template</Kicker>
      <H2>Feed thật của các thương hiệu sau khi có bản định hướng</H2>
      <P>Mỗi feed dưới đây do chính chủ thương hiệu dựng, sau khi trả lời xong ba câu hỏi trong bản định hướng.</P>
      <div style={{maxWidth: 1180, margin: '44px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(420px,100%),1fr))', gap: 24}}>
        {items.map(it => (
          <figure key={it.src} style={{margin: 0}}>
            <div style={{background: '#fff', border: '1px solid var(--ed-rule)'}}>
              <img src={'../../assets/img/case/' + it.src} alt="" loading="lazy"
                style={{width: '100%', aspectRatio: '16 / 9', objectFit: 'contain', display: 'block'}}/>
            </div>
            <figcaption style={{paddingTop: 12}}>
              <div style={{fontSize: 15, fontWeight: 700, lineHeight: 1.35}}>{it.n}</div>
              <div style={{fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--ed-text-faint)', marginTop: 4}}>{it.f}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* ── Cơ chế ba bước, mỗi bước một ảnh ── */
function VaSteps() {
  const qs = SPA.mechanism.questions;
  return (
    <Section tone="paper">
      <Kicker>Cơ chế</Kicker>
      <H2>{SPA.mechanism.h2}</H2>
      <div style={{maxWidth: 1000, margin: '0 auto'}}>
        {qs.map((q, i) => (
          <div key={q.n} style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(280px,100%),1fr))', gap: 'clamp(20px,4vw,48px)',
            alignItems: 'center', padding: 'clamp(28px,4vw,44px) 0', borderTop: i ? '1px solid var(--ed-rule)' : 'none'}}>
            <div style={{order: i % 2 ? 2 : 1}}>
              <div style={{fontSize: 12, letterSpacing: '.2em', fontWeight: 700, color: 'var(--ed-gold)', marginBottom: 14}}>BƯỚC {q.n}</div>
              <h3 style={{fontSize: 'clamp(22px,2.6vw,30px)', fontWeight: 700, lineHeight: 1.25, margin: '0 0 18px'}}>{q.q}</h3>
              {q.body.slice(0, 2).map((t, k) => <P key={k} style={{maxWidth: 'none'}}>{t}</P>)}
            </div>
            <div style={{order: i % 2 ? 1 : 2}}>
              <img src={'../../assets/img/grid/step-0' + (i + 1) + '.avif'} alt="" loading="lazy"
                style={{width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', display: 'block'}}/>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Vòng phỏng vấn trước khi được mua ── */
function VaInterview() {
  const steps = [
    {n: '01', t: 'Điền đơn ứng tuyển', d: 'Bốn câu hỏi về thương hiệu bạn đang làm và thứ bạn đang kẹt.'},
    {n: '02', t: 'Mình đọc và trả lời', d: 'Nếu chương trình không giải đúng việc của bạn, mình nói thẳng và chỉ hướng khác.'},
    {n: '03', t: 'Nhận thông tin giữ chỗ', d: 'Chỉ những đơn phù hợp mới nhận được link thanh toán và chỗ trong lớp.'}
  ];
  return (
    <Section tone="ink">
      <Kicker tone="ink">Cách vào lớp</Kicker>
      <H2 tone="ink">Lớp Professional không mở bán tự do</H2>
      <P tone="ink">Mỗi buổi mình chữa bài trực tiếp trên thương hiệu của từng người, nên số chỗ phải giới hạn và phải chọn đúng người.</P>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: 1, background: 'rgba(244,240,230,.14)',
        maxWidth: 1000, margin: '44px auto 0'}}>
        {steps.map(s => (
          <div key={s.n} style={{background: 'var(--ed-ink)', padding: 'clamp(24px,3vw,34px)'}}>
            <div style={{fontSize: 34, fontWeight: 700, color: 'var(--ed-gold-on-dark)', marginBottom: 14}}>{s.n}</div>
            <div style={{fontSize: 18, fontWeight: 700, marginBottom: 10}}>{s.t}</div>
            <div style={{fontSize: 16, lineHeight: 1.7, color: 'rgba(244,240,230,.72)'}}>{s.d}</div>
          </div>
        ))}
      </div>
      <div style={{textAlign: 'center', marginTop: 44}}>
        <a href="#offer" data-cta onClick={() => window.trackCta('phong-van-a', 'nop-don')} style={{display: 'inline-block', textDecoration: 'none', fontSize: 12,
          fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', padding: '20px 38px', background: 'var(--ed-gold)', color: '#fff'}}>
          Nộp đơn ứng tuyển</a>
      </div>
    </Section>
  );
}

function VariantAPage() {
  const {FeedbackCards, CaseGalleries, ImagePair, Marquee, TrustBar, Pain, Program, Offer, Guarantee, Reject, Faq, Closing, Footer, StickyCta, CtaBand} = window;
  return (<>
    <StickyCta/>
    <Marquee/>
    <VaHero/>
    <TrustBar/>
    <VaVideoGrid/>
    <Pain showFeedback={true}/>
    <VaStudentWork/>
    <CtaBand href="#offer" loc="sau-feed-a" note="Bạn muốn feed của mình đọc ra như vậy?" label="Xem hai lựa chọn tham gia"/>
    <FeedbackCards/>
    <VaSteps/>
    <Program/>
    <ImagePair items={[{src: 'bonus-1.png', caption: 'Bài giảng trong hệ thống e-learning'}]}/>
    <Offer layout="side"/>
    <Guarantee version="A"/>
    <Reject/>
    <Faq/>
    <Closing/>
    <Footer/>
  </>);
}

ReactDOM.createRoot(document.getElementById('root')).render(<VariantAPage/>);
