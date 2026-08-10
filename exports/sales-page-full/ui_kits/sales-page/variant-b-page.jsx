/* Phiên bản B — long-form đầy đủ. Khối dựng trong VariantParts.jsx. */
const {FeedbackCards, CaseGalleries, ProofStrip, ImageBreak, ImagePair} = window;
const {FeedbackStrip} = window.SP_UI;
const {VbHero, VbBrandRail, VbLetter, VbCtaBand, VbFix, VbStats, VbSessions, VbKnow, VbCases, VbQuotes, VbOffer, VbGuarantee, VbReject, VbFaq, VbClose} = window;
const CTA_B = window.SPS.cta;

function VariantBPage() {
  const {VideoWall, Footer, StickyCta} = window;
  return (<>
    <StickyCta/>
    <VbHero/>
    <VbBrandRail/>
    <VbLetter/>
    <VbCtaBand loc="sau-thu-b" note="Nếu mấy dòng trên đúng với brand của bạn, phần còn lại đáng đọc." label={CTA_B}/>
    <ImageBreak src="viet-teaching-2.avif" position="50% 35%" caption="Việt trên lớp — Hà Nội"/>
    <VbFix/>
    <VbStats/>
    <VbSessions/>
    <VbKnow/>
    <ImagePair items={[{src: 'bonus-1.png', caption: 'Bài giảng trong hệ thống e-learning'}]}/>
    <FeedbackCards/>
    <VbCtaBand tone="ink" loc="sau-noi-dung-b" note="Tám buổi tối, một tài liệu cầm về." label="Xem hai lựa chọn tham gia"/>
    <VbCases/>
    <VbQuotes/>
    <FeedbackStrip/>
    <VbOffer/>
    <VbGuarantee/>
    <VbReject/>
    <VbFaq/>
    <VbClose/>
    <VideoWall/>
    <Footer/>
  </>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<VariantBPage/>);
