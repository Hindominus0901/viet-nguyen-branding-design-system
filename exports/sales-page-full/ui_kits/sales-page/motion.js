/* reveal on scroll — chậm, một hướng, chỉ chạy một lần.
   Chờ React render xong mới gắn (Babel transpile mất vài trăm ms).
   Trang ẩn (chụp ảnh, in) thì mở hết ngay thay vì bỏ qua. */
function vnbMotion(){
  var all=[],px=[];
  function reveal(n){n.classList.add('in');}
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){if(e.isIntersecting){reveal(e.target);io.unobserve(e.target);}});
  },{rootMargin:'0px 0px -8% 0px',threshold:.06});
  function add(n,cls,delay){
    if(n.dataset.rvDone)return;
    n.dataset.rvDone='1';
    n.classList.add(cls);
    if(delay)n.style.transitionDelay=delay+'ms';
    all.push(n);io.observe(n);
    /* thứ đã nằm trong màn hình đầu thì mở thẳng, không chờ bộ theo dõi cuộn */
    if(n.getBoundingClientRect().top<innerHeight)requestAnimationFrame(function(){reveal(n);io.unobserve(n);});
  }

  /* 1 — khối: con trực tiếp của lưới/hàng flex vào nguyên cụm, không tách từng dòng chữ */
  var inBlock=[];
  document.querySelectorAll('#root div').forEach(function(c){
    if(c.closest('#vt')||c.closest('[data-noreveal]'))return;
    var cs=getComputedStyle(c);
    if(cs.display!=='grid'&&cs.display!=='flex')return;
    var kids=[].filter.call(c.children,function(k){return k.offsetHeight>70});
    if(kids.length<2)return;
    kids.forEach(function(k,i){
      if(k.classList.contains('rv-blk'))return;
      add(k,'rv-blk',Math.min(i,5)*90);
      var ks=getComputedStyle(k),card=(ks.backgroundColor&&ks.backgroundColor!=='rgba(0, 0, 0, 0)')||parseFloat(ks.borderTopWidth)>0;
      if(card&&k.offsetHeight<520)k.classList.add('hv');
      inBlock.push(k);
    });
  });
  function insideBlock(n){return inBlock.some(function(b){return b!==n&&b.contains(n)});}

  /* 2 — ảnh: mở dần từ dưới lên, ảnh lớn thì trôi chậm hơn trang */
  document.querySelectorAll('#root img').forEach(function(n){
    if(n.closest('#vt')||n.closest('[data-noreveal]')||n.offsetHeight===0)return;
    add(n,'rv-wipe',0);
  });

  /* 3 — đường kẻ ngang kéo dài ra */
  document.querySelectorAll('#root div,#root hr').forEach(function(n){
    if(n.closest('#vt')||n.children.length)return;
    if(n.offsetHeight>2||n.offsetWidth<180)return;
    var bg=getComputedStyle(n).backgroundColor;
    if(!bg||bg==='rgba(0, 0, 0, 0)')return;
    add(n,'rv-rule',0);
  });

  /* 3b — nút: nền dâng từ đáy khi rê chuột */
  document.querySelectorAll('#root a[href],#root button').forEach(function(n){
    if(n.closest('#vt')||n.children.length>1||n.hasAttribute('data-tab'))return;
    var cs=getComputedStyle(n),pad=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
    if(pad<20||cs.textTransform!=='uppercase')return;
    var bg=(cs.backgroundColor||'').replace(/\s/g,'');
    var rs=getComputedStyle(document.documentElement);
    function rgb(v){var d=document.createElement('div');d.style.color=v;document.body.appendChild(d);var c=getComputedStyle(d).color.replace(/\s/g,'');d.remove();return c;}
    var INK=rgb(rs.getPropertyValue('--ed-ink')),GOLD=rgb(rs.getPropertyValue('--ed-gold'));
    if(bg===INK){                       /* nền ink → dâng vàng */
      n.style.setProperty('--sw-bg','var(--ed-gold)');
      n.style.setProperty('--sw-fg','#fff');
    }else if(bg===GOLD){                /* nền vàng → dâng ink */
      n.style.setProperty('--sw-bg','var(--ed-ink)');
      n.style.setProperty('--sw-fg','var(--ed-gold)');
    }else{                              /* viền rỗng → dâng vàng */
      n.style.setProperty('--sw-bg','var(--ed-gold)');
      n.style.setProperty('--sw-fg','#fff');
    }
    n.classList.add('btn-sw');
  });

  /* 3c — số liệu đếm lên: chỉ số liệu thật, bỏ số thứ tự và giá tiền */
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!reduce){
    var nio=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        nio.unobserve(e.target);
        var n=e.target,to=+n.dataset.numTo,pre=n.dataset.numPre,suf=n.dataset.numSuf,pad=+n.dataset.numPad,t0=0;
        function step(ts){
          if(!t0)t0=ts;
          var p=Math.min((ts-t0)/1200,1);
          p=1-Math.pow(1-p,3);
          n.textContent=pre+String(Math.round(to*p)).padStart(pad,'0')+suf;
          if(p<1)requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    },{threshold:.6});
    document.querySelectorAll('#root div,#root span').forEach(function(n){
      if(n.children.length||n.closest('#vt')||n.dataset.cntDone)return;
      var t=(n.textContent||'').trim();
      if(!t||t.length>10)return;
      var fs=parseFloat(getComputedStyle(n).fontSize);
      if(fs<30)return;
      if(t.indexOf('.')>-1||t.indexOf('–')>-1)return;      /* giá tiền, khoảng giá */
      if(/^0\d$/.test(t)&&fs<50)return;                    /* số thứ tự khối */
      var m=t.match(/^(\D*)(\d+)(\D*)$/);
      if(!m)return;
      var val=+m[2];
      if(val<3||val>2000)return;
      n.classList.add('num-run');
      n.dataset.cntDone='1';
      n.dataset.numPre=m[1];n.dataset.numSuf=m[3];n.dataset.numTo=val;n.dataset.numPad=m[2].length;
      n.textContent=m[1]+'0'.repeat(m[2].length)+m[3];
      nio.observe(n);
    });
  }

  /* 4 — chữ lẻ không nằm trong khối nào */
  document.querySelectorAll('#root h1,#root h2,#root h3,#root p,#root blockquote,#root li,#root table').forEach(function(n){
    if(n.closest('#vt')||n.offsetHeight===0||insideBlock(n))return;
    var sib=0,p=n.previousElementSibling;
    while(p&&sib<6){sib++;p=p.previousElementSibling;}
    add(n,'rv',sib*70);
  });

  /* 5 — câu chốt: hiện nguyên khối, không tách từ */

  /* 6 — gạch chân trượt cho liên kết chữ, nhấc nhẹ cho thẻ có viền */
  document.querySelectorAll('#root a[href]').forEach(function(n){
    if(n.closest('#vt'))return;
    var cs=getComputedStyle(n);
    if(cs.backgroundColor!=='rgba(0, 0, 0, 0)')return;      /* nút có nền thì bỏ qua */
    if(parseFloat(cs.borderTopWidth)>0)return;                /* nút viền thì bỏ qua */
    if((n.textContent||'').trim().length>60)return;
    n.classList.add('uw');
  });
  document.querySelectorAll('.rv-blk').forEach(function(n){
    var cs=getComputedStyle(n);
    var bordered=parseFloat(cs.borderTopWidth)>0||parseFloat(cs.borderLeftWidth)>0;
    var filled=cs.backgroundColor!=='rgba(0, 0, 0, 0)';
    if((bordered||filled)&&n.offsetHeight>90)n.classList.add('lift');
  });

  /* trôi chậm — chỉ dịch tối đa 18px, đủ để thấy chiều sâu mà không thành trò */
  if(px.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var tick=false;
    function frame(){
      tick=false;
      var vh=innerHeight;
      px.forEach(function(n){
        var r=n.getBoundingClientRect();
        if(r.bottom<-200||r.top>vh+200)return;
        var d=((r.top+r.height/2)-vh/2)/vh;
        n.style.transform='';
      });
    }
    addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame);}},{passive:true});
    addEventListener('resize',frame,{passive:true});
    frame();
  }

  if(document.visibilityState==='hidden'){all.forEach(reveal);return;}
  document.addEventListener('visibilitychange',function(){
    if(document.visibilityState==='hidden')all.forEach(reveal);
  });
}
/* nội dung nạp thêm sau cũng nhận cùng hiệu ứng */
var vnbRerun;
function vnbWatch(){
  var r=document.getElementById('root');
  if(!r||vnbWatch.on)return;
  vnbWatch.on=1;
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++)if(ms[i].addedNodes.length){
      clearTimeout(vnbRerun);
      vnbRerun=setTimeout(function(){vnbMotion();},90);
      return;
    }
  }).observe(r,{childList:true,subtree:true});
}
(function wait(t){
  var r=document.getElementById('root');
  if(r&&r.querySelectorAll('h2,p').length>20){vnbMotion();vnbWatch();return;}
  if(t>60)return;
  setTimeout(function(){wait(t+1);},50);
})(0);
