/* Copy trang bán coaching 1-1. Headline kiểu King Kong; số liệu case lấy từ bản gốc, không bịa. */
window.COACHING = {

  apiUrl: '', /* dán URL Worker sau khi deploy, ví dụ https://coaching-dat-lich.xxx.workers.dev */
  slotsPerWeek: 4,
  assets: '../sales-page-full/assets',

  hero: {
    kicker: 'Chính thức xuất hiện tại Việt Nam',
    title: 'Chuyên gia 10 năm ‘thả bom’ công thức 3 câu hỏi khiến khách ngừng mặc cả giá',
    quote: 'Copy hệ thống hình ảnh mà 100+ thương hiệu doanh thu 3–100 tỷ đang dùng — case đồng hành tăng 30–2000% sau 6 tháng, không cần đổi sản phẩm, không cần thuê agency.',
    line: 'Buổi meet này bạn được tặng 30 phút audit chiến lược hình ảnh. Trợ lý gọi xác nhận trước. Mỗi tuần chỉ nhận 4 buổi.',
    cta: 'Nhận buổi audit miễn phí',
    ctaPlus: '+ Bản rà feed trong 30 phút',
    stars: '30+ video cảm nhận',
    starsNote: 'từ chủ thương hiệu đã đi cùng',
    poster: 'img/grid/vsl-poster.avif',
    vslNote: 'Video sẽ được gắn vào khung này.',
    bar: 'Coaching 1-1'
  },

  marquee: 'Mỗi tuần chỉ nhận 4 buổi audit · Trợ lý gọi xác nhận trước · Không giữ chỗ khi mới gửi form',
  brandMarquee: 'Thiên Mộc Hương · Nami Space · Fonci · KLJ by dulahu · Kronos · Vingo · Lencis · Thưởng Trà · Skin Lab by Chiyo · Rosea Crystal',

  trust: [
    { n: '100+', l: 'thương hiệu đã trực tiếp tư vấn' },
    { n: '08+', l: 'ngành — thời trang, trang sức, nội thất, F&B, spa, khách sạn' },
    { n: '10', l: 'năm làm hình ảnh cho brand Việt' },
    { n: '30+', l: 'video chia sẻ từ chủ thương hiệu' }
  ],

  cases: {
    kicker: 'Không mockup, không template',
    h2: 'Feed thật sau khi có bản định hướng',
    sub: 'Tám thương hiệu dưới đây. Mỗi feed do chính chủ dựng, sau khi trả lời xong ba câu hỏi.'
  },

  quotes: {
    kicker: 'Người đã đi cùng nói gì',
    h2: 'Kết quả không nằm ở một tấm ảnh đẹp hơn',
    items: [
      { q: 'Sau khi làm lại hình ảnh theo hệ thống, doanh thu tăng 40%. Không chạy một ngày quảng cáo nào trong giai đoạn đó.', n: 'Đoan Trang', r: 'Founder Spa Skin Lab by Chiyo' },
      { q: 'Chị đã dẫn dắt được team của chị.', n: 'Tường Giang', r: 'Founder Rosea Crystal' },
      { q: 'Mọi thứ rất logic, hướng đi rõ ràng hơn rất nhiều.', n: 'Hiên Hiên', r: 'Founder KLJ by dulahu' },
      { q: 'Chưa gì đã thấy lời rồi. Học xong mới biết nó không khó như vậy.', n: 'Phi Thảo Võ', r: 'Founder Healjn Spa' },
      { q: 'Chị hơi tiếc tại sao chúng ta không gặp nhau sớm hơn.', n: 'Vũ Đoàn Ngọc Hoàn', r: 'Founder December Beauty & Academy' },
      { q: 'Như chị bị stuck ở đâu đó mà em đã gỡ rối được vậy.', n: 'Huyen Nguyen', r: 'Chủ thương hiệu' }
    ]
  },

  videos: {
    kicker: 'Nghe trực tiếp từ chủ brand',
    h2: 'Hơn 30 video chia sẻ',
    items: [
      { id: 'Z4Ll04jqnB0', name: 'Phi Thảo Võ — Healjn Spa', d: '04:22' },
      { id: 'CUJANdjDqp0', name: 'Đoan Trang — Skin Lab by Chiyo', d: '12:56' },
      { id: '7M4SXiwqQCA', name: 'Tường Giang — Rosea Crystal', d: '07:29' },
      { id: 'vGtSxjc4yn0', name: 'Hiên Hiên — KLJ by dulahu', d: '06:48' },
      { id: 'PKY3NpbaXWw', name: 'Thu Thu Nguyễn — Fonci Spa', d: '05:42' },
      { id: 'l0_37TMpci4', name: "Thảo Dung Nguyễn — D'art Beauté", d: '06:41' }
    ]
  },

  mechanism: {
    kicker: 'Cơ chế',
    h2: 'Ba câu hỏi, và vì sao thứ tự lại quan trọng',
    intro: [
      'Vấn đề không phải tấm ảnh xấu. Vấn đề là chưa trả lời xong ba câu này — theo đúng thứ tự — nên mọi quyết định hình ảnh phía sau đều là đoán.',
      'Không phải câu hỏi về máy ảnh hay phần mềm. Ba câu này một chủ brand không biết thiết kế vẫn trả lời được. Trả lời xong thì book mẫu, chọn bối cảnh, chuỗi ảnh, nhịp đăng — đều thành một hệ thống.'
    ],
    questions: [
      { n: '01', q: 'Thương hiệu này là ai?', img: 'img/grid/step-01.avif', body: 'Không phải tính cách brand kiểu “sang trọng, tinh tế, hiện đại”. Nếu thương hiệu là một người cụ thể thì người đó bao nhiêu tuổi, làm nghề gì, sáng dậy uống gì, mặc gì đi làm. Trả lời xong là biết book mẫu thế nào, posing ra sao.' },
      { n: '02', q: 'Người đó sống ở đâu?', img: 'img/grid/step-02.avif', body: 'Nhà có ánh sáng thế nào. Uống cà phê ở quán kiểu gì. Chạm gỗ, vải thô, kim loại lạnh, hay đá. Trả lời xong là ra ngay địa điểm, background, chất liệu, tone màu.' },
      { n: '03', q: 'Một ngày kể theo thứ tự nào?', img: 'img/grid/step-03.avif', body: 'Câu quyết định, và câu gần như không chủ brand nào trả lời. Đây là chỗ tạo ra chuỗi ảnh liên quan tới nhau — không phải một bộ ảnh sản phẩm. Có tuyến bắt buộc của ngành, và tuyến chỉ brand bạn mới kể được.' }
    ],
    punch: 'Khách không định giá sản phẩm. Họ định giá thế giới mà sản phẩm đó xuất hiện trong đó.',
    close: 'Rolex không bán đồng hồ. Họ bán buổi chiều trên sân Wimbledon. Người duy nhất trả lời được ba câu đó cho brand bạn — đó chính là bạn. Buổi audit 30 phút là chỗ mình ngồi cùng bạn tìm ra câu đang sai, trước khi nói tới giải pháp.'
  },

  run: {
    kicker: 'Cách mình chạy một case',
    h2: 'Từ vấn đề thật tới giải pháp thật — không nhảy cóc vào chụp',
    intro: 'Mỗi case mentor dài hạn đi cùng một đường: tìm đúng chỗ kẹt, trả lời ba câu theo thứ tự, rồi mới ra hệ thống hình ảnh. Không bắt đầu từ moodboard.',
    featured: {
      name: 'Spa Skin Lab by Chiyo',
      cat: 'Spa',
      cover: 'case-spa-01.jpg',
      who: 'Đoan Trang — Founder',
      metric: '+40% doanh thu',
      problem: 'Spa đã mở sáu tháng mà khách cũ gặp ngoài đời còn hỏi “Ủa, cô mở spa rồi hả?”. Người vào trang thì thấy loạn, không đọc ra được dịch vụ đang bán.',
      ask: 'Thương hiệu này là ai với khách cũ và khách mới? Họ sống trong không gian spa nào? Một ngày điều trị kể theo thứ tự nào — thay vì gộp một album loạn?',
      solution: 'Ghim bài feedback giá trị nhất. Tách album theo từng mảng dịch vụ. Đổi ảnh đại diện album định kỳ. Dọn trang cá nhân. Không chạy thêm một ngày quảng cáo nào.',
      result: 'Doanh thu tăng 40%. Tăng học phí đào tạo hai lần, mỗi lần 20% — học viên cũ vẫn đóng, khách mới vẫn chốt.'
    },
    items: [
      {
        slug: 'fonci', name: 'Fonci', cat: 'Spa & Beauty', cover: 'fonci-10.jpg',
        problem: 'Spa đầu tư máy móc và bác sĩ tầm 4–5 sao, nhưng hình online không đọc ra được chất lượng đó — “chỉ lẹt đẹt dưới trung bình, chả bằng một nửa những gì spa thật sự có”.',
        ask: 'Thương hiệu là ai trong mắt khách cao cấp? Họ sống trong không gian nào — clinical lạnh hay spa có chất liệu? Một ngày của họ bắt đầu từ đâu trước khi bước vào giường dịch vụ?',
        solution: 'Tách thế giới của khách khỏi ảnh máy móc. Chuỗi ảnh kể một ngày điều trị thay vì ghép album dịch vụ. Ảnh đại diện và ghim chọn lại theo đúng nhân vật.',
        result: 'Founder Thu Thu Nguyễn: “Rất dễ hiểu và rất dễ áp dụng.” Case đồng hành dài hạn — feed sau định hướng nằm ở gallery phía trên.'
      },
      {
        slug: 'nami', name: 'Nami Space', cat: 'Trang sức', cover: 'nami-8.jpg',
        problem: 'Trang sức thủ công, chi tiết kỳ công khi cầm trên tay — đăng lên nền trắng thì khách so giá, tin nhắn kiểu “sao đắt vậy em”.',
        ask: 'Người đeo món này là ai, không phải “sang trọng”. Họ sống ở đâu — gỗ, vải, ánh sáng cửa sổ? Một ngày của họ, món trang sức xuất hiện lúc nào, không phải lúc nào cũng là ảnh sản phẩm?',
        solution: 'Đưa món ra khỏi nền trắng, đặt vào đời sống của nhân vật. Tuyến ảnh bắt buộc của ngành trang sức vẫn có, nhưng không còn là toàn bộ feed.',
        result: 'Case mentor dài hạn. Feed sau ba câu hỏi nằm ở gallery — khách đọc ra thế giới, không còn đọc như hàng hoá trên nền trắng.'
      },
      {
        slug: 'tmh', name: 'Thiên Mộc Hương', cat: 'Trang sức', cover: 'tmh-9.jpg',
        problem: 'Trầm hương có câu chuyện nguyên liệu và nghi thức, nhưng feed đọc như catalog. Khách không thấy thế giới, chỉ thấy món hàng.',
        ask: 'Thương hiệu là người như thế nào khi đeo trầm? Không gian sống có mùi, có ánh sáng ra sao? Ngày của họ mở bằng nghi thức nào — không phải bằng tấm ảnh hộp?',
        solution: 'Ba câu trả lời thành bản định hướng. Ekip và chủ brand chụp cùng một chất, vì không còn brief bằng cảm giác.',
        result: 'Vừa là dự án hình ảnh trực tiếp vừa mentor dài hạn. Cùng nhóm case công thức này đã đi qua — tăng 30–2000% sau 6 tháng ở các brand đồng hành.'
      },
      {
        slug: 'klj', name: 'KLJ by dulahu', cat: 'Trang sức', cover: 'klj-9.jpg',
        problem: 'Chủ brand biết hình đang lệch nhưng không gọi tên được chỗ lệch. Team làm theo gu từng người, nên ra nhiều phong cách trong một feed.',
        ask: 'KLJ là ai — một người cụ thể, không phải ba tính từ. Người đó sống ở chất liệu nào? Một ngày kể theo thứ tự nào thì team không còn phải đoán?',
        solution: 'Bản định hướng thay brief cảm giác. Ba câu đã chốt thì founder dẫn được team, không còn sửa bốn vòng theo gu từng người.',
        result: 'Founder Hiên Hiên: “Mọi thứ rất logic, hướng đi rõ ràng hơn rất nhiều.” Team chạy được trên một hệ thống, không còn trên cảm giác.'
      },
      {
        slug: 'kronos', name: 'Kronos Luxury Timepieces', cat: 'Đồng hồ', cover: 'kronos-8.jpg',
        problem: 'Đồng hồ cao cấp bị chụp như hàng hoá: mặt máy, ánh studio, nền sạch. Rolex không bán bằng mặt máy. Kronos cũng không nên.',
        ask: 'Người đeo Kronos là ai vào buổi chiều? Họ sống ở đâu — sân, gỗ, kim loại lạnh? Một ngày của họ, chiếc đồng hồ xuất hiện ở nhịp nào?',
        solution: 'Chuỗi ảnh đặt đồng hồ vào đời sống có thứ tự, không phải catalog chi tiết máy. Thế giới rõ thì giá không còn bị so từng thông số.',
        result: 'Dự án hình ảnh trực tiếp. Cùng logic Rolex: không bán mặt máy — bán buổi chiều người đó sống trong đó. Feed sau định hướng ở gallery.'
      }
    ]
  },

  form: {
    kicker: 'Đặt lịch',
    h2: 'Buổi meet này bạn được tặng 30 phút audit chiến lược hình ảnh',
    gift: 'Miễn phí — với điều kiện điền hết các thông tin bên dưới. Trợ lý sẽ gọi xác nhận trước buổi. Gửi form xong chưa phải đã có chỗ.',
    scarcity: function (n) { return 'Mỗi tuần chỉ nhận ' + n + ' buổi. Form đầy không giữ chỗ — chờ cuộc gọi xác nhận.'; },
    next: 'Tiếp',
    back: 'Trước',
    submit: 'Gửi đăng ký',
    sending: 'Đang gửi…',
    enterHint: 'Nhấn Enter để tiếp',
    submitHint: 'Chọn xong, nhấn gửi',
    otherLabel: 'Ghi rõ giúp mình',
    otherPh: 'Một câu là đủ',
    thanksTitle: 'Đã nhận. Trợ lý sẽ gọi để xác nhận.',
    thanksBody: 'Đừng tự vào calendar. Chỗ chỉ được giữ sau cuộc gọi. Nếu máy lỡ, mình gọi lại trong khung giờ bạn chọn.',
    heldTitle: 'Đã điền đủ. Đăng ký online đang được gắn.',
    heldBody: 'Chín câu đã đủ. Kênh nhận form sẽ mở khi hệ thống sẵn. Nhắn Messenger để trợ lý gọi xác nhận sớm — đừng tự vào calendar.',
    heldCta: { x: 'Nhắn Messenger', h: 'https://m.me/vietnguyenhuu' },
    errorApi: 'Kênh nhận form đang được gắn. Nhắn Messenger để trợ lý gọi xác nhận.',
    errorNet: 'Gửi chưa tới. Kiểm tra mạng hoặc thử lại — thông tin bạn nhập vẫn còn.',
    errorVal: 'Điền nốt câu này rồi mình sang câu tiếp.',
    steps: [
      { key: 'name', type: 'text', q: 'Bạn muốn mình gọi bạn là gì?', ph: 'Ví dụ: Minh', auto: 'given-name', inputMode: 'text' },
      { key: 'phone', type: 'tel', q: 'Số điện thoại để trợ lý gọi xác nhận?', ph: '09xx xxx xxx', auto: 'tel', inputMode: 'tel' },
      { key: 'email', type: 'email', q: 'Email nhận lịch sau khi đã xác nhận?', ph: 'ban@email.com', auto: 'email', inputMode: 'email' },
      { key: 'brand', type: 'text', q: 'Tên thương hiệu bạn đang làm?', ph: 'Tên brand', auto: 'organization', inputMode: 'text' },
      { key: 'industry', type: 'choice', q: 'Bạn đang làm ngành nào?', options: ['Trang sức', 'Thời trang', 'Spa', 'F&B', 'Nội thất', 'Đồng hồ'], allowOther: true },
      { key: 'revenue', type: 'choice', q: 'Doanh thu năm nay khoảng?', options: ['Đang xây', 'Dưới 3 tỷ', '3–10 tỷ', '10–30 tỷ', '30 tỷ+'] },
      { key: 'stuck', type: 'choice', q: 'Việc đang kẹt nhất lúc này?', options: ['Khách hỏi giá rồi biến', 'Feed không ra đúng tầm', 'Thuê ekip vẫn lệch', 'Không biết chụp gì'], allowOther: true },
      { key: 'audit_goal', type: 'choice', q: 'Buổi 30 phút này bạn muốn audit gì?', options: ['Feed hiện tại', 'Định vị hình ảnh', 'Kế hoạch 90 ngày'] },
      { key: 'call_window', type: 'choice', q: 'Khung giờ trợ lý nên gọi xác nhận?', options: ['Sáng', 'Chiều', 'Tối'] }
    ]
  },

  sticky: {
    note: '4 buổi / tuần · trợ lý gọi xác nhận',
    cta: 'Nhận buổi audit miễn phí'
  },

  footer: {
    blurb: 'Định hướng hình ảnh cho thương hiệu tầm trung và cao cấp.',
    legal: [
      { x: 'Điều khoản dịch vụ', h: '../sales-page-full/ui_kits/sales-page/legal/terms.html' },
      { x: 'Chính sách bảo mật', h: '../sales-page-full/ui_kits/sales-page/legal/privacy.html' },
      { x: 'Chính sách cookie', h: '../sales-page-full/ui_kits/sales-page/legal/cookie.html' }
    ],
    contact: [
      { x: 'Messenger', h: 'https://m.me/vietnguyenhuu' },
      { x: 'Fanpage', h: 'https://www.facebook.com/vietnguyenhuu' },
      { x: '@vietnguyenhuu_', h: 'https://www.instagram.com/vietnguyenhuu_' }
    ]
  }
};
