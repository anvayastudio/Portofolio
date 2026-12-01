(function(){
var d=document,de=d.documentElement,$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},
rm=matchMedia('(prefers-reduced-motion:reduce)').matches,
S=function(k,v){try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
/* tema */
function th(t){de.dataset.theme=t;var m=d.querySelector('meta[name=theme-color]');if(m)m.content=t=='dark'?'#0B140F':'#F7F0E3'}
th(de.dataset.theme||'dark');
d.getElementById('tm').onclick=function(){var t=de.dataset.theme=='dark'?'light':'dark';th(t);S('th',t)};
/* bahasa */
var T={id:['Anvaya Studio – Solusi Kebutuhan Roblox | Portofolio','Anvaya Studio melayani kebutuhan Roblox dari game hingga studio: map, sistem scripting, website, hingga Robux. Order melalui Discord.'],
en:['Anvaya Studio – Your Roblox Partner | Portfolio','Anvaya Studio covers every Roblox need, from games to studio work: maps, scripting systems, websites, and Robux. Order through Discord.']};
$('[data-en]').forEach(function(e){e.dataset.id=e.innerHTML});
function lang(l){de.lang=l;$('[data-en]').forEach(function(e){e.innerHTML=l=='en'?e.dataset.en:e.dataset.id});
d.title=T[l][0];d.querySelector('meta[name=description]').content=T[l][1];place(cur);tab(ct)}
d.getElementById('lg').onclick=function(){var l=de.lang=='en'?'id':'en';lang(l);S('lg',l)};
/* nav */
var nav=$('.pill')[0],ind=$('.ind')[0],mas=$('.mascot')[0],links=$('[data-nav]'),cur=links[0];
function place(a){cur=a;ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';mas.style.transform='translateX('+(a.offsetLeft+a.offsetWidth/2-11)+'px)'}
function setA(id){links.forEach(function(a){var on=a.getAttribute('href')=='#'+id;if(on){a.setAttribute('aria-current','true');place(a)}else a.removeAttribute('aria-current')})}
addEventListener('resize',function(){place(cur);tab(ct)});
if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){place(cur);tab(ct)});
/* tab portofolio */
var tb=$('.tabs button'),ti=$('.tabs i')[0],pn=$('.panel'),ct=0;
function tab(i){ct=i;tb.forEach(function(b,j){b.setAttribute('aria-selected',j==i);pn[j].hidden=j!=i});
ti.style.width=tb[i].offsetWidth+'px';ti.style.transform='translateX('+tb[i].offsetLeft+'px)'}
tb.forEach(function(b,i){b.onclick=function(){tab(i);pn[i].scrollLeft=0}});
$('.arrow').forEach(function(a){a.onclick=function(){var p=pn[ct],c=p.querySelector('.card');p.scrollBy({left:(+a.dataset.d)*(c.offsetWidth+18),behavior:rm?'auto':'smooth'})}});
$('[data-tab]').forEach(function(a){a.addEventListener('click',function(){tab(+a.dataset.tab);pn[ct].scrollLeft=0})});
/* scroll scene: transform/opacity langsung, tanpa CSS variable */
var sc=$('.scene')[0],cu=$('.curtain')[0],hi=$('.stage>img',sc)[0],ht=$('.hero-t')[0],hn=$('.hint')[0],ov=$('.ov')[0],bigs=$('.big'),wp=$('.wipe')[0],g={},lp=-1,lq=-1,busy=0;
function m(){g.s=sc.offsetTop;g.sh=sc.offsetHeight-innerHeight;g.c=cu.offsetTop;g.ch=cu.offsetHeight-innerHeight;g.d=Math.hypot(innerWidth,innerHeight);lp=lq=-1}
function cl(v){return v<0?0:v>1?1:v}
function tick(){busy=0;if(rm)return;var y=scrollY,p=cl((y-g.s)/g.sh),q=cl((y-g.c)/g.ch);
if(p!==lp){lp=p;hi.style.transform='scale('+(1+p*.6).toFixed(3)+')';ov.style.opacity=p.toFixed(3);ht.style.opacity=cl(p*3-.3).toFixed(3);ht.style.transform='translateY('+((1-p)*50).toFixed(1)+'px)';hn.style.opacity=cl(1-p*5).toFixed(3)}
if(q!==lq){lq=q;var s='scale('+(.62+q*.38).toFixed(3)+')';bigs.forEach(function(b){b.style.transform=s});wp.style.transform='translate(-50%,-50%) scale('+(cl((q-.12)/.66)*1.06*g.d/(1.7*Math.max(innerWidth,innerHeight))).toFixed(4)+')'}}
function req(){if(!busy){busy=1;requestAnimationFrame(tick)}}
addEventListener('scroll',req,{passive:true});
addEventListener('resize',function(){m();req()});addEventListener('load',function(){m();req()});
/* sorot kursor di foto (dibatasi 1x per frame) */
var pt=$('.pt')[0],pr=0,px=0,py=0;
pt.addEventListener('pointermove',function(e){var r=pt.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;if(!pr){pr=1;requestAnimationFrame(function(){pr=0;pt.style.setProperty('--mx',px+'px');pt.style.setProperty('--my',py+'px')})}});
/* lightbox */
var lb=d.getElementById('lb'),li=lb.querySelector('img');
$('.zoom').forEach(function(b){var m=b.querySelector('img');if(!m)return;b.onclick=function(){li.src=m.currentSrc||m.src;li.alt=m.alt;lb.showModal()}});
lb.onclick=function(e){if(e.target!==li)lb.close()};
/* init */
lang(S('lg')||((navigator.language||'id').slice(0,2)=='id'?'id':'en'));
place(links[0]);links[0].setAttribute('aria-current','true');m();tick();
if(!('IntersectionObserver' in window))return;
var sp=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})});$('.spin').forEach(function(s){sp.observe(s)});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setA(e.target.id)})},{rootMargin:'-45% 0px -50% 0px'});
['home','about','portfolio','contact'].forEach(function(id){so.observe(d.getElementById(id))});
$('.tl').forEach(function(t){t.classList.add('js');var o=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'-42% 0px -42% 0px'});$('li',t).forEach(function(l){o.observe(l)})});
var fo=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('open',e.isIntersecting)})},{rootMargin:'-30% 0px -30% 0px'});
if(matchMedia('(hover:none)').matches)$('.fd').forEach(function(f){fo.observe(f)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.15});
$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';ro.observe(el)});
})();
