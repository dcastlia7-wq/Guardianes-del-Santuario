(function(){
  'use strict';
  var $=function(s,c){return (c||document).querySelector(s);};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s));};

  /* Menú móvil */
  var burger=$('.burger'), nav=$('nav[aria-label="Principal"]');
  function closeMenu(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');}
  burger.addEventListener('click',function(){
    var open=nav.classList.toggle('open'); burger.setAttribute('aria-expanded',String(open));
  });
  $$('.menu a').forEach(function(a){a.addEventListener('click',closeMenu);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu();});

  /* Enlace activo según la sección visible */
  var links=$$('.menu a'), secs=links.map(function(a){return $(a.getAttribute('href'));});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(en.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id);});}
      });
    },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){if(s)io.observe(s);});
    var rv=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target);}});},{threshold:.12});
    $$('.reveal').forEach(function(r){rv.observe(r);});
  }else{$$('.reveal').forEach(function(r){r.classList.add('in');});}

  /* Pestañas accesibles (flechas, Inicio y Fin) */
  $$('[data-tabs]').forEach(function(box){
    var tabs=$$('[role="tab"]',box);
    function select(t,focus){
      tabs.forEach(function(x){
        var on=x===t; x.setAttribute('aria-selected',String(on)); x.tabIndex=on?0:-1;
        var pid=x.getAttribute('aria-controls'), p=pid&&document.getElementById(pid);
        if(p&&!box.classList.contains('enemies')) p.hidden=!on;
      });
      if(box.classList.contains('enemies')){
        var img=$('#en-img'); img.src=t.dataset.img; img.alt=t.dataset.alt;
        $('#en-panel').setAttribute('aria-labelledby',t.id);
      }
      if(focus)t.focus();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){select(t);});
      t.addEventListener('keydown',function(e){
        var k=e.key,n=tabs.length,j=-1;
        if(k==='ArrowRight'||k==='ArrowDown')j=(i+1)%n;
        else if(k==='ArrowLeft'||k==='ArrowUp')j=(i-1+n)%n;
        else if(k==='Home')j=0; else if(k==='End')j=n-1;
        if(j>-1){e.preventDefault();select(tabs[j],true);}
      });
    });
  });

  /* Guardianes */
  var chars=$$('.char'), chosen=$('#chosen b');
  function pick(c){
    chars.forEach(function(x){x.setAttribute('aria-pressed',String(x===c));});
    chosen.textContent=c.dataset.name;
  }
  chars.forEach(function(c){c.setAttribute('aria-pressed','false');c.addEventListener('click',function(){pick(c);});});
  var first=chars.filter(function(c){return c.dataset.name==='Horseman';})[0]; if(first)pick(first);

  /* Filtros de galería */
  var chips=$$('.chip'), items=$$('#gallery li');
  chips.forEach(function(ch){
    ch.addEventListener('click',function(){
      chips.forEach(function(x){x.setAttribute('aria-pressed',String(x===ch));});
      var f=ch.dataset.filter;
      items.forEach(function(li){li.hidden=!(f==='todo'||li.dataset.cat===f);});
    });
  });

  /* Visor de imágenes */
  var lb=$('#lightbox'), lbImg=$('#lb-img'), lbCap=$('#lb-cap'), set=[], idx=0, opener=null;
  function show(i){
    idx=(i+set.length)%set.length; var b=set[idx];
    lbImg.src=b.dataset.full; lbImg.alt=b.dataset.cap; lbCap.textContent=b.dataset.cap;
    var many=set.length>1; $('.lb-prev').hidden=!many; $('.lb-next').hidden=!many;
  }
  function open(b){
    opener=b;
    var inGallery=!!b.closest('#gallery');
    set=inGallery?$$('#gallery li:not([hidden]) .shot'):[b];
    show(set.indexOf(b)); lb.hidden=false; document.body.style.overflow='hidden'; $('.lb-close').focus();
  }
  function close(){lb.hidden=true;document.body.style.overflow='';if(opener)opener.focus();}
  $$('.shot').forEach(function(b){b.addEventListener('click',function(){open(b);});});
  $('.lb-close').addEventListener('click',close);
  $('.lb-prev').addEventListener('click',function(){show(idx-1);});
  $('.lb-next').addEventListener('click',function(){show(idx+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')close();
    else if(e.key==='ArrowLeft')show(idx-1);
    else if(e.key==='ArrowRight')show(idx+1);
    else if(e.key==='Tab'){ // mantener el foco dentro del visor
      var f=$$('button',lb).filter(function(x){return !x.hidden;}), a=document.activeElement;
      if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus();}
      else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus();}
    }
  });
})();
