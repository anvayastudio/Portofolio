(function(){
var d=document,de=d.documentElement,$=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},
rm=matchMedia('(prefers-reduced-motion:reduce)').matches,
S=function(k,v){try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){}};
/* tema */
function th(t){de.dataset.theme=t;var m=d.querySelector('meta[name=theme-color]');if(m)m.content=t=='dark'?'#0B140F':'#F7F0E3'}
th(de.dataset.theme||'dark');
d.getElementById('tm').onclick=function(){var t=de.dataset.theme=='dark'?'light':'dark';th(t);S('th',t)};
/* bahasa */
var T={id:['Anvaya Studio – Developer Roblox | Portofolio','Portofolio Anvaya Studio, studio Roblox untuk building map, sistem scripting, dan website.'],
en:['Anvaya Studio – Roblox Developer | Portfolio','Anvaya Studio portfolio: a Roblox studio for map building, scripting systems, and websites.']};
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
/* scroll scene */
var sc=$('.scene')[0],cu=$('.curtain')[0];
function prog(el){var h=el.offsetHeight-innerHeight;return h>0?Math.max(0,Math.min(1,-el.getBoundingClientRect().top/h)):1}
var busy=0;
function tick(){busy=0;if(rm)return;sc.style.setProperty('--p',prog(sc).toFixed(3));
var p=prog(cu),w=Math.min(1,Math.max(0,(p-.12)/.66));
cu.style.setProperty('--p',p.toFixed(3));cu.style.setProperty('--w',Math.round(w*1.06*Math.hypot(innerWidth,innerHeight))+'px')}
function req(){if(!busy){busy=1;requestAnimationFrame(tick)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
/* sorot kursor di foto */
var pt=$('.pt')[0];
pt.addEventListener('pointermove',function(e){var r=pt.getBoundingClientRect();pt.style.setProperty('--mx',(e.clientX-r.left)+'px');pt.style.setProperty('--my',(e.clientY-r.top)+'px')});
/* lightbox */
var lb=d.getElementById('lb'),li=lb.querySelector('img');
$('.zoom').forEach(function(b){var m=b.querySelector('img');if(!m)return;b.onclick=function(){li.src=m.currentSrc||m.src;li.alt=m.alt;lb.showModal()}});
lb.onclick=function(e){if(e.target!==li)lb.close()};
/* init */
lang(S('lg')||((navigator.language||'id').slice(0,2)=='id'?'id':'en'));
place(links[0]);links[0].setAttribute('aria-current','true');tick();
if(!('IntersectionObserver' in window))return;
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setA(e.target.id)})},{rootMargin:'-45% 0px -50% 0px'});
['home','about','portfolio','contact'].forEach(function(id){so.observe(d.getElementById(id))});
$('.tl').forEach(function(t){t.classList.add('js');var o=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'-42% 0px -42% 0px'});$('li',t).forEach(function(l){o.observe(l)})});
var fo=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('open',e.isIntersecting)})},{rootMargin:'-30% 0px -30% 0px'});
if(matchMedia('(hover:none)').matches)$('.fd').forEach(function(f){fo.observe(f)});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.15});
$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*90+'ms';ro.observe(el)});
})();
