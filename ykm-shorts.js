/* 이덕주 《너, 나 알아?》 · 유튜브 쇼츠 목록 (도서출판 더웨이)
   데이터: /ykm-shorts.json — publishAt 이 지난 쇼츠만 보여 준다. */
(function(){
  var SRC='/ykm-shorts.json';
  var boxes=document.querySelectorAll('[data-ykm-shorts]'); if(!boxes.length) return;
  var css='.yk-shorts{background:#193b2d;color:#f8f7f1}.yk-shorts .eyebrow{color:#d9b47c}.yk-shorts .eyebrow.rule:before{background:#d9b47c}.yk-shorts h2{color:#fff}.yk-shorts .sec-head p{color:rgba(248,247,241,.78)}'+
  '.ks-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:22px;margin-top:8px}'+
  '.ks-card{margin:0}.ks-frame{position:relative;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#0e2118;box-shadow:0 10px 26px rgba(0,0,0,.35)}'+
  '.ks-frame button{all:unset;cursor:pointer;position:absolute;inset:0;display:block}.ks-frame img{width:100%;height:100%;object-fit:cover;transition:transform .4s}'+
  '.ks-frame button:hover img,.ks-frame button:focus-visible img{transform:scale(1.04)}'+
  '.ks-play{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:rgba(14,33,24,.72);border:1px solid rgba(217,180,124,.8)}'+
  '.ks-play:after{content:"";position:absolute;left:25px;top:19px;border-left:18px solid #f6f1e4;border-top:12px solid transparent;border-bottom:12px solid transparent}'+
  '.ks-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
  '.ks-card figcaption{padding:12px 2px 0;line-height:1.5}.ks-card figcaption b{display:block;font-size:12px;letter-spacing:.06em;color:#d9b47c}'+
  '.ks-card figcaption span{display:block;font-weight:700;font-size:16px;color:#fff}'+
  '.ks-card figcaption a{font-size:13px;color:rgba(248,247,241,.72)}.ks-card figcaption a:hover{color:#fff}'+
  '.ks-next{margin:24px 0 0;font-size:15px;color:rgba(248,247,241,.8)}.ks-next b{color:#d9b47c}'+
  '.ks-buy{margin-top:40px;padding:26px 28px;border:1px solid rgba(217,180,124,.45);border-radius:16px;display:flex;flex-wrap:wrap;align-items:center;gap:14px 18px}'+
  '.ks-buy p{margin:0 auto 0 0;font-size:16px;color:#fff;font-weight:600}.ks-buy p small{display:block;font-weight:400;font-size:13.5px;color:rgba(248,247,241,.72)}'+
  '.ks-buy a{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:12px 20px;border-radius:999px;font-weight:700;font-size:15px;background:#fff;color:#193b2d;transition:background .2s}'+
  '.ks-buy a:hover{background:#ecf0e9}.ks-buy a.ks-order{background:#d9b47c;color:#193b2d}.ks-buy a.ks-order:hover{background:#e7c896}'+
  '@media(max-width:640px){.ks-grid{grid-template-columns:repeat(2,1fr);gap:14px}.ks-card figcaption span{font-size:14.5px}.ks-buy{padding:20px}.ks-buy a{flex:1 1 40%;justify-content:center}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function fmt(iso){var d=new Date(iso);var k=new Date(d.getTime()+9*3600e3);var h=k.getUTCHours();return (k.getUTCMonth()+1)+'월 '+k.getUTCDate()+'일('+'일월화수목금토'[k.getUTCDay()]+') '+(h<12?'아침 '+h:'저녁 '+(h-12))+'시';}
  function card(s){var f=document.createElement('figure');f.className='ks-card'; var lab=s.ch+'. '+s.title;
    f.innerHTML='<div class="ks-frame"><button type="button" aria-label="'+esc(lab)+' 쇼츠 재생"><img loading="lazy" src="https://i.ytimg.com/vi/'+esc(s.videoId)+'/oardefault.jpg" onload="if(this.naturalWidth<=120&&!this.dataset.f){this.dataset.f=1;this.src=\'https://i.ytimg.com/vi/'+esc(s.videoId)+'/hqdefault.jpg\'}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src=\'https://i.ytimg.com/vi/'+esc(s.videoId)+'/hqdefault.jpg\'}" alt="'+esc(lab)+' 쇼츠"><i class="ks-play"></i></button></div>'+
      '<figcaption><b>'+esc(s.ch)+'편</b><span>'+esc(s.title)+'</span><a href="https://www.youtube.com/shorts/'+esc(s.videoId)+'" target="_blank" rel="noopener">유튜브에서 보기 ↗</a></figcaption>';
    f.querySelector('button').addEventListener('click',function(){var fr=f.querySelector('.ks-frame');fr.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(s.videoId)+'?autoplay=1&rel=0&playsinline=1" title="'+esc(lab)+' 쇼츠" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';});
    return f;}
  fetch(SRC,{cache:'no-cache'}).then(function(r){return r.json();}).then(function(d){
    var now=Date.now(), all=(d.shorts||[]);
    var pub=all.filter(function(s){return Date.parse(s.publishAt)<=now;}).sort(function(a,b){return Date.parse(b.publishAt)-Date.parse(a.publishAt)||b.ch-a.ch;});
    var up=all.filter(function(s){return Date.parse(s.publishAt)>now;}).sort(function(a,b){return Date.parse(a.publishAt)-Date.parse(b.publishAt);})[0];
    boxes.forEach(function(box){
      var lim=parseInt(box.getAttribute('data-limit')||'0',10)||pub.length, grid=box.querySelector('.ks-grid'), nx=box.querySelector('.ks-next');
      pub.slice(0,lim).forEach(function(s){grid.appendChild(card(s));});
      if(nx&&up) nx.innerHTML='다음 쇼츠 · <b>'+esc(up.ch)+'. '+esc(up.title)+'</b> — '+fmt(up.publishAt)+' 공개';
    });
  }).catch(function(){});
})();
