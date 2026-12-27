/* 낮은 곳으로 간 60인 · 유튜브 쇼츠 목록 (도서출판 더웨이)
   데이터: /tw-history-7e43c62d/lowly-shorts.json  — publishAt 이 지난 쇼츠만 보여 준다. */
(function(){
  var SRC='/tw-history-7e43c62d/lowly-shorts.json';
  var boxes=document.querySelectorAll('[data-lowly-shorts]'); if(!boxes.length) return;
  var css='.ls-box{margin-top:56px;padding-top:44px;border-top:1px solid #dce3da}.shorts-sec .ls-box{margin-top:0;padding-top:0;border-top:0}'+
  '.ls-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-bottom:26px}'+
  '.ls-head h3{font-family:"Noto Serif KR",Batang,serif;font-size:clamp(24px,3vw,32px);letter-spacing:-.04em;margin:8px 0 0;color:#193b2d}'+
  '.ls-head p{margin:0;max-width:520px;color:#66776b;font-size:14.5px}.ls-head p a{color:#2d5846;font-weight:700;border-bottom:1px solid #bb945d}'+
  '.ls-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:22px}'+
  '.ls-card{margin:0}.ls-frame{position:relative;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#0e2118;box-shadow:0 10px 26px rgba(25,59,45,.16)}'+
  '.ls-frame button{all:unset;cursor:pointer;position:absolute;inset:0;display:block}.ls-frame img{width:100%;height:100%;object-fit:cover;transition:transform .4s}'+
  '.ls-frame button:hover img,.ls-frame button:focus-visible img{transform:scale(1.04)}'+
  '.ls-play{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border-radius:50%;background:rgba(14,33,24,.72);border:1px solid rgba(217,180,124,.8)}'+
  '.ls-play:after{content:"";position:absolute;left:25px;top:19px;border-left:18px solid #f6f1e4;border-top:12px solid transparent;border-bottom:12px solid transparent}'+
  '.ls-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
  '.ls-card figcaption{padding:12px 2px 0;line-height:1.5}.ls-card figcaption b{display:block;font-size:12px;letter-spacing:.08em;color:#bb945d}'+
  '.ls-card figcaption span{display:block;font-family:"Noto Serif KR",Batang,serif;font-weight:700;font-size:16px;color:#23392f}'+
  '.ls-card figcaption a{font-size:13px;color:#66776b;margin-right:12px}.ls-card figcaption a:hover{color:#2d5846}'+
  '.ls-next{margin:22px 0 0;font-size:14px;color:#66776b}.ls-next b{color:#2d5846}'+
  '.lowly-sec .ls-box{border-top-color:rgba(255,255,255,.18)}.lowly-sec .ls-head h3,.lowly-sec .ls-card figcaption span{color:#f6f1e4}.lowly-sec .ls-head p,.lowly-sec .ls-card figcaption a,.lowly-sec .ls-next{color:rgba(246,241,228,.74)}.lowly-sec .ls-head p a,.lowly-sec .ls-next b,.lowly-sec .ls-card figcaption b{color:#d9b47c}.lowly-sec .ls-head p a{border-bottom-color:#d9b47c}.lowly-sec .ls-frame{box-shadow:0 10px 26px rgba(0,0,0,.35)}'+
  '@media(max-width:640px){.ls-grid{grid-template-columns:repeat(2,1fr);gap:14px}.ls-card figcaption span{font-size:14.5px}}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function fmt(iso){var d=new Date(iso);var k=new Date(d.getTime()+9*3600e3);return (k.getUTCMonth()+1)+'월 '+k.getUTCDate()+'일('+'일월화수목금토'[k.getUTCDay()]+') 저녁 '+(k.getUTCHours()>12?k.getUTCHours()-12:k.getUTCHours())+'시';}
  function card(s){var f=document.createElement('figure');f.className='ls-card';
    f.innerHTML='<div class="ls-frame"><button type="button" aria-label="제'+s.ep+'편 '+esc(s.name)+' 쇼츠 재생"><img loading="lazy" src="https://i.ytimg.com/vi/'+esc(s.videoId)+'/hqdefault.jpg" alt="제'+s.ep+'편 '+esc(s.name)+' 쇼츠"><i class="ls-play"></i></button></div>'+
      '<figcaption><b>제'+s.ep+'편</b><span>'+esc(s.name)+'</span>'+(s.essay?'<a href="'+esc(s.essay)+'">글 읽기 ↗</a>':'')+'<a href="https://www.youtube.com/shorts/'+esc(s.videoId)+'" target="_blank" rel="noopener">유튜브 ↗</a></figcaption>';
    f.querySelector('button').addEventListener('click',function(){var fr=f.querySelector('.ls-frame');fr.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(s.videoId)+'?autoplay=1&rel=0&playsinline=1" title="제'+s.ep+'편 '+esc(s.name)+' 쇼츠" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';});
    return f;}
  fetch(SRC,{cache:'no-cache'}).then(function(r){return r.json();}).then(function(d){
    var now=Date.now(), all=(d.shorts||[]).slice().sort(function(a,b){return b.ep-a.ep;});
    var pub=all.filter(function(s){return Date.parse(s.publishAt)<=now;});
    var up=all.filter(function(s){return Date.parse(s.publishAt)>now;}).sort(function(a,b){return a.ep-b.ep;})[0];
    boxes.forEach(function(box){
      if(!pub.length&&!up) return;
      var lim=parseInt(box.getAttribute('data-limit')||'0',10)||pub.length, grid=box.querySelector('.ls-grid'), nx=box.querySelector('.ls-next');
      pub.slice(0,lim).forEach(function(s){grid.appendChild(card(s));});
      if(!pub.length) grid.style.display='none';
      if(nx&&up) nx.innerHTML='다음 쇼츠 · <b>제'+up.ep+'편 '+esc(up.name)+'</b> — '+fmt(up.publishAt)+' 공개';
      box.hidden=false;
    });
  }).catch(function(){});
})();
