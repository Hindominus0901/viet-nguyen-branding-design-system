/* Phiên bản C — SHORT FORM, VSL dẫn đầu. Ít đoạn văn, nặng bullets.
   Dùng cho retargeting, email list, người đã dự workshop hoặc đã inbox hỏi. */
const {FeedbackCards, ImageBreak} = window;
const {FeedbackStrip} = window.SP_UI;
const {VbHero, VbLetter, VbCtaBand, VbSessions, VbKnow, VbQuotes, VbOffer, VbGuarantee, VbReject, VbClose} = window;

function VariantCPage() {
  const {Footer, StickyCta} = window;
  return (<>
    <StickyCta/>
    <VbHero/>
    <VbLetter/>
    <VbCtaBand loc="sau-thu-c" note="Tám buổi tối, một tài liệu cầm về." label={window.SPS.cta}/>
    <ImageBreak src="viet-teaching-2.avif" position="50% 35%" caption="Việt trên lớp — Hà Nội"/>
    <VbSessions/>
    <VbKnow/>
    <VbQuotes/>
    <FeedbackCards/>
    <FeedbackStrip compact/>
    <VbOffer/>
    <VbGuarantee/>
    <VbReject/>
    <VbClose/>
    <Footer/>
  </>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<VariantCPage/>);
