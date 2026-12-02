/* Inline reel previews: hover (mouse) or tap to play, muted loop. Nothing loads until play.
   Tiles marked data-auto start when scrolled into view (not with reduced motion or Save-Data). */
(function(){
  var tiles=document.querySelectorAll('.reel[data-reel]');
  if(!tiles.length)return;
  var hover=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var saveData=navigator.connection&&navigator.connection.saveData;
  function play(t){
    var v=t.querySelector('video');if(!v)return;
    if(v.getAttribute('preload')==='none')v.setAttribute('preload','auto');
    v.muted=true;
    var p=v.play();if(p&&p.catch)p.catch(function(){});
    t.classList.add('is-on');
    var b=t.querySelector('.reel-hit');if(b)b.setAttribute('aria-pressed','true');
  }
  function stop(t){
    var v=t.querySelector('video');if(!v)return;
    v.pause();t.classList.remove('is-on');
    var b=t.querySelector('.reel-hit');if(b)b.setAttribute('aria-pressed','false');
  }
  tiles.forEach(function(t){
    var b=t.querySelector('.reel-hit');
    if(b)b.addEventListener('click',function(){t.classList.contains('is-on')?stop(t):play(t)});
    if(hover&&!t.hasAttribute('data-auto')){
      t.addEventListener('mouseenter',function(){play(t)});
      t.addEventListener('mouseleave',function(){stop(t)});
    }
  });
  if(reduce||saveData||!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      var t=e.target;
      if(e.isIntersecting&&!t.dataset.userStopped)play(t);else if(!e.isIntersecting)stop(t);
    });
  },{threshold:.55});
  document.querySelectorAll('.reel[data-auto]').forEach(function(t){
    var b=t.querySelector('.reel-hit');
    if(b)b.addEventListener('click',function(){if(!t.classList.contains('is-on'))t.dataset.userStopped='1';else delete t.dataset.userStopped});
    io.observe(t);
  });
})();
