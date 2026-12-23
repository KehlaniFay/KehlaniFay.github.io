(function(){
  var r=document.documentElement,b=document.getElementById('theme'),l=matchMedia('(prefers-color-scheme: light)');
  function cur(){return r.getAttribute('data-theme')||(l.matches?'light':'dark')}
  function lab(){var d=cur()==='light';b.setAttribute('aria-label','Switch to '+(d?'night':'day')+' mode');b.innerHTML='<i class="fas fa-'+(d?'moon':'sun')+'"></i>'}
  b.onclick=function(){var t=cur()==='light'?'dark':'light';r.setAttribute('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}lab()};
  l.addEventListener('change',lab);lab();
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // clips play only while on screen
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!still)v.play().catch(function(){});else v.pause()})},{threshold:.15});
  document.querySelectorAll('video').forEach(function(v){io.observe(v)});
  document.querySelectorAll('.pick button').forEach(function(x){x.onclick=function(){
    var p=x.parentNode,v=document.getElementById(p.dataset.for);
    p.querySelectorAll('button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});
    v.poster='img/'+x.dataset.clip+'_poster.jpg';v.src='img/'+x.dataset.clip+'.mp4';if(!still)v.play().catch(function(){});
    document.getElementById(p.dataset.note).textContent=x.dataset.note}});
})();
