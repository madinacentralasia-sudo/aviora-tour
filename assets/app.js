(function(){
  // filter chips
  var grid=document.getElementById('grid');
  if(grid){
    var chips=[].slice.call(document.querySelectorAll('.chip'));
    function apply(f){
      chips.forEach(function(c){c.classList.toggle('on',c.dataset.f===f)});
      [].forEach.call(grid.children,function(card){
        if(card.dataset.cats==='all')return;card.classList.toggle('hide',f!=='all'&&card.dataset.cats.split(' ').indexOf(f)<0);
      });
    }
    chips.forEach(function(c){c.addEventListener('click',function(){apply(c.dataset.f);history.replaceState(null,'','#'+(c.dataset.f==='all'?'joylar':c.dataset.f))})});
    [].forEach.call(document.querySelectorAll('[data-go]'),function(a){a.addEventListener('click',function(){apply(a.dataset.go)})});
    var h=location.hash.slice(1);
    if(chips.some(function(c){return c.dataset.f===h})){apply(h);document.getElementById('joylar').scrollIntoView()}
  }

  // mobile bottom bar
  var tg=document.querySelector('.top .btn-sm');
  var tel=document.querySelector('.foot-col a[href^="tel:"]');
  if(tg&&tel){
    var bar=document.createElement('div');bar.className='mbar';
    bar.innerHTML='<a class="btn" href="'+tg.href+'" target="_blank" rel="noopener">'+tg.querySelector('svg').outerHTML+'<span>Narxini so\'rang</span></a><a class="btn btn-ghost" href="'+tel.getAttribute('href')+'">'+tel.querySelector('svg').outerHTML+'<span>Qo\'ng\'iroq</span></a>';
    document.body.appendChild(bar);
  }

  // lightbox
  var items=[].slice.call(document.querySelectorAll('.gallery .g'));
  var cover=document.querySelector('.p-cover');
  if(!items.length)return;
  var lb=document.createElement('div');lb.className='lb';
  lb.innerHTML='<div class="lb-c"></div><div class="lb-stage"><img alt=""></div><div class="lb-cap"></div><button class="lb-x" aria-label="Yopish">×</button><button class="lb-p" aria-label="Oldingi">‹</button><button class="lb-n" aria-label="Keyingi">›</button>';
  document.body.appendChild(lb);
  var img=lb.querySelector('img'),cap=lb.querySelector('.lb-cap'),cnt=lb.querySelector('.lb-c'),i=0;
  function show(n){i=(n+items.length)%items.length;var a=items[i];img.src=a.href;img.alt=a.querySelector('img').alt;cap.textContent=a.dataset.cap;cnt.textContent=(i+1)+' / '+items.length;
    var nx=items[(i+1)%items.length];(new Image()).src=nx.href;}
  function open(n){show(n);lb.classList.add('open');document.body.style.overflow='hidden'}
  function close(){lb.classList.remove('open');document.body.style.overflow=''}
  items.forEach(function(a,n){a.addEventListener('click',function(e){e.preventDefault();open(n)})});
  if(cover)cover.addEventListener('click',function(e){e.preventDefault();open(0)});
  lb.querySelector('.lb-x').onclick=close;
  lb.querySelector('.lb-p').onclick=function(){show(i-1)};
  lb.querySelector('.lb-n').onclick=function(){show(i+1)};
  lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-stage'))close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
  var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(i+(dx<0?1:-1));x0=null});
})();
