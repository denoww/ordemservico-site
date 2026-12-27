(function(){
  var d=document,MOV=d.documentElement.classList.contains('mov'),IO='IntersectionObserver' in window;
  function $$(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))}

    var rv=$$('.rv');
  if(!MOV||!IO){rv.forEach(function(e){e.classList.add('on')})}
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }

    var sec=d.getElementById('video'),caixa=d.getElementById('vid');
  if(sec&&caixa&&window.fetch&&!sec.hasAttribute('data-desligado')){
    var v=caixa.querySelector('video'),src=v.querySelector('source'),capa=caixa.querySelector('.vid-capa');
    var celular=window.matchMedia&&matchMedia('(max-width:600px)').matches;
    function existe(u){return fetch(u,{method:'HEAD',cache:'no-store'}).then(function(r){return r.ok&&!/text\/html/.test(r.headers.get('content-type')||'')}).catch(function(){return false})}
    function mostrar(u,vertical){
      src.src=u;if(vertical)caixa.classList.add('vertical');
      v.poster='s/video/capa-'+(vertical?'9x16':'16x9')+'.jpg';capa.classList.add('com-poster');
      sec.hidden=false;
      $$('.rv',sec).forEach(function(e){e.classList.add('on')});
    }
    var u9=src.getAttribute('data-9'),u16=src.getAttribute('data-16');
    (celular?existe(u9):Promise.resolve(false)).then(function(t9){
      if(t9){mostrar(u9,true);return}
      return existe(u16).then(function(t16){if(t16)mostrar(u16,false)});
    });
    capa.addEventListener('click',function(){capa.hidden=true;v.controls=true;v.load();var p=v.play();if(p&&p.catch)p.catch(function(){});v.focus()});
    src.addEventListener('error',function(){sec.hidden=true});
  }

    var f=d.getElementById('zap-fixo');
  if(f&&IO){
    var vis=[];
    var io2=new IntersectionObserver(function(es){
      es.forEach(function(e){var k=vis.indexOf(e.target);if(e.isIntersecting){if(k<0)vis.push(e.target)}else if(k>=0)vis.splice(k,1)});
      f.classList.toggle('some',vis.length>0);
    });
    $$('#topo,#fim,footer,main .bt').forEach(function(a){io2.observe(a)});
  }
})();
