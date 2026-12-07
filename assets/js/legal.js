/* Legal pages: table of contents, active clause, reading progress, back-to-top, reveal */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar=document.createElement('div'); bar.className='progress-line'; bar.setAttribute('aria-hidden','true'); document.body.prepend(bar);
  var top=document.createElement('button'); top.type='button'; top.className='to-top'; top.setAttribute('aria-label','Back to top / إلى الأعلى');
  top.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5l7 7-1.4 1.4L13 8.8V20h-2V8.8l-4.6 4.6L5 12z"/></svg>';
  top.addEventListener('click',function(){ scrollTo({top:0,behavior:reduce?'auto':'smooth'}); }); document.body.appendChild(top);
  var main=document.querySelector('main'); if(!main) return;
  function build(){
    var old=main.querySelector('.toc'); if(old) old.remove();
    var lang=document.body.classList.contains('en')?'en':'ar';
    var box=main.querySelector('[data-l="'+lang+'"]')||main;
    var arts=[].slice.call(box.querySelectorAll('article.clause'));
    var nav=document.createElement('nav'); nav.className='toc'; nav.setAttribute('aria-label',lang==='ar'?'المحتويات':'Contents');
    nav.innerHTML='<p>'+(lang==='ar'?'المحتويات':'Contents')+'</p><ol></ol>';
    var ol=nav.querySelector('ol'), links=[];
    arts.forEach(function(a,i){
      var h=a.querySelector('h2'); if(!h) return;
      if(!a.id) a.id=lang+'-'+(i+1);
      var n=h.querySelector('.n'), num=n?n.textContent.trim():String(i+1);
      var title=h.textContent.replace(num,'').trim();
      var li=document.createElement('li'), l=document.createElement('a');
      l.href='#'+a.id; l.innerHTML='<b></b><span></span>'; l.querySelector('b').textContent=num; l.querySelector('span').textContent=title;
      li.appendChild(l); ol.appendChild(li); links.push([a,l]);
    });
    main.prepend(nav);
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){ es.forEach(function(e){
        if(e.isIntersecting){ links.forEach(function(p){ var on=p[0]===e.target; p[1].classList.toggle('on',on); p[0].classList.toggle('on',on); if(on&&ol.scrollWidth>ol.clientWidth){ var r=ol.getBoundingClientRect(), lr=p[1].getBoundingClientRect(); ol.scrollBy({left:(lr.left+lr.width/2)-(r.left+r.width/2),behavior:'smooth'}); } }); }
      }); },{rootMargin:'-30% 0px -60% 0px'});
      arts.forEach(function(a){ io.observe(a); });
    }
  }
  build();
  document.querySelectorAll('.lang button').forEach(function(b){ b.addEventListener('click',function(){ setTimeout(build,0); }); });
  if(!reduce && 'IntersectionObserver' in window){
    document.documentElement.classList.add('js-reveal');
    var rv=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); rv.unobserve(e.target);} }); },{threshold:.08});
    document.querySelectorAll('article.clause').forEach(function(a){ rv.observe(a); });
  }
  var t=false;
  addEventListener('scroll',function(){ if(t) return; t=true; requestAnimationFrame(function(){ t=false;
    var h=document.documentElement, p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);
    bar.style.transform='scaleX('+p.toFixed(4)+')'; top.classList.toggle('show',h.scrollTop>600); }); },{passive:true});
})();
