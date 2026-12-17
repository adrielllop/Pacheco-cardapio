/* PACHECO · interações: magnetic, spotlight, tilt, reveal, nav, dropdown, cursor, scroll suave, topo */
(()=>{'use strict';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],raf=requestAnimationFrame;
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,hdrH=()=>($('.site-header')?.offsetHeight||80)+14;
/* 9. Scroll suave com easing */
function scrollToY(y,d=900){if(RM){scrollTo(0,y);return}const s=scrollY,k=y-s,t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/d);scrollTo(0,s+k*ease(p));if(p<1)raf(f)})(t0)}
function smooth(){document.documentElement.classList.add('js-smooth');
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented)return;const id=a.getAttribute('href').slice(1);if(!id)return;
    const t=id==='inicio'?null:document.getElementById(id);if(id!=='inicio'&&!t)return;e.preventDefault();
    scrollToY(t?t.getBoundingClientRect().top+scrollY-hdrH()+14:0);history.replaceState(null,'','#'+id)})}
/* 4. Scroll reveal */
function reveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);el.classList.add('in');setTimeout(()=>el.classList.remove('rv','in'),1000+parseInt(el.style.getPropertyValue('--d')||0))}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  const sel='.stats>div,.section-top,.intro-strip>div,.spotlight-card,.product-card,.category-title-row,.visit-panel,.hours-box,.footer-main';
  const run=root=>$$(sel,root).forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;if(RM)return;const sib=el.parentElement?[...el.parentElement.children].indexOf(el):0;el.style.setProperty('--d',(sib%4)*80+'ms');el.classList.add('rv');io.observe(el)});
  run(document);new MutationObserver(()=>run(document)).observe(document.body,{childList:true,subtree:true})}
/* 5. Nav fixa inteligente + 10. Voltar ao topo */
function nav(){const h=$('.site-header'),bar=mk('div','scroll-progress');h.append(bar);let last=0,t=false;
  const btt=$('#back-to-top');btt.innerHTML='<svg class="btt-ring" viewBox="0 0 44 44" aria-hidden="true"><circle class="tr" cx="22" cy="22" r="20"/><circle class="pg" cx="22" cy="22" r="20"/></svg><span aria-hidden="true">↑</span>';
  btt.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();scrollToY(0,1100)},true);const pg=$('.pg',btt);
  const links=['especialidades','cardapio','horarios'].map(id=>[document.getElementById(id),$(`.main-nav a[href="#${id}"]`)]);
  const upd=()=>{t=false;const y=scrollY,m=document.documentElement.scrollHeight-innerHeight,p=m>0?y/m:0;h.classList.toggle('is-stuck',y>40);bar.style.transform=`scaleX(${p})`;pg.style.strokeDashoffset=125.7*(1-p);
    if(y<=500||y<last-4)h.classList.remove('is-hidden');else if(y>last+4&&!h.matches(':focus-within')&&!$('.nav-dd.open'))h.classList.add('is-hidden');last=y;document.body.classList.toggle('hdr-hidden',h.classList.contains('is-hidden'));
    let cur=null;links.forEach(([s,a])=>{if(s&&s.getBoundingClientRect().top<=hdrH()+120)cur=a});links.forEach(([,a])=>a&&a.classList.toggle('active',a===cur))};
  addEventListener('scroll',()=>{if(!t){t=true;raf(upd)}},{passive:true});upd()}
/* 7. Dropdown de categorias */
function dropdown(){const a=$('.main-nav a[href="#cardapio"]');if(!a||typeof CATEGORIES==='undefined')return;
  const w=mk('div','nav-dd');a.replaceWith(w);const b=mk('button','dd-btn','<svg viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  b.type='button';b.setAttribute('aria-haspopup','true');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Categorias do cardápio');
  const ul=mk('ul','dd-menu');ul.setAttribute('role','menu');
  [{id:'all',name:'Todo o cardápio'},...CATEGORIES].forEach(c=>{const n=c.id==='all'?ITEMS.length:ITEMS.filter(i=>i.category===c.id).length;const li=mk('li');li.setAttribute('role','none');
    const it=mk('button','dd-item',`<span>${c.name}</span><small>${n}</small>`);it.type='button';it.setAttribute('role','menuitem');
    it.addEventListener('click',()=>{app.category=c.id;app.query='';$('#search-input').value='';renderCategories();renderMenu();close();scrollToY($('#cardapio').getBoundingClientRect().top+scrollY-hdrH()+14)});li.append(it);ul.append(li)});
  w.append(a,b,ul);let tm;const open=()=>{clearTimeout(tm);w.classList.add('open');b.setAttribute('aria-expanded','true')},close=()=>{w.classList.remove('open');b.setAttribute('aria-expanded','false')};
  b.addEventListener('click',()=>w.classList.contains('open')?close():open());
  if(FINE){w.addEventListener('mouseenter',open);w.addEventListener('mouseleave',()=>{tm=setTimeout(close,160)})}
  document.addEventListener('click',e=>{if(!w.contains(e.target))close()});
  w.addEventListener('keydown',e=>{const its=$$('.dd-item',w),i=its.indexOf(document.activeElement);
    if(e.key==='Escape'){close();b.focus()}else if(e.key==='ArrowDown'){e.preventDefault();open();its[(i+1)%its.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();its[(i<1?its.length:i)-1].focus()}})}
/* Hero: figuras, parallax, poeira dourada, faixa em loop */
function hero(){const hr=$('.hero');if(!hr)return;
  const bt=$('.hero-bottom');if(bt){const tr=mk('div','hm-track');[...bt.children].forEach(c=>tr.append(c));[...tr.children].forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');tr.append(k)});bt.append(tr)}
  if(RM)return;hr.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=hr.getBoundingClientRect();hr.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(3));hr.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(3))});
  hr.addEventListener('pointerleave',()=>{hr.style.setProperty('--px',0);hr.style.setProperty('--py',0)});
  const c=mk('canvas','hero-dust');c.setAttribute('aria-hidden','true');hr.prepend(c);const x=c.getContext('2d');let W,H,on=true,D=Math.min(devicePixelRatio||1,2);
  const size=()=>{const r=hr.getBoundingClientRect();W=c.width=r.width*D;H=c.height=r.height*D};new ResizeObserver(size).observe(hr);size();
  const P=Array.from({length:44},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.8+.5,v:Math.random()*.0001+.00003,a:Math.random()*.5+.2,p:Math.random()*6.28}));
  new IntersectionObserver(([e])=>on=e.isIntersecting).observe(hr);
  (function loop(t){raf(loop);if(!on||document.hidden)return;x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v*16;p.x+=Math.sin(t/2400+p.p)*.0003;if(p.y<-.03){p.y=1.03;p.x=Math.random()}
    const a=p.a*(.6+.4*Math.sin(t/900+p.p)),X=p.x*W,Y=p.y*H;x.fillStyle=`rgba(238,203,137,${a*.22})`;x.beginPath();x.arc(X,Y,p.r*D*4,0,6.28);x.fill();x.fillStyle=`rgba(255,236,190,${a})`;x.beginPath();x.arc(X,Y,p.r*D,0,6.28);x.fill()}})(0)}
/* 1, 2, 3, 6, 8: ponteiro (magnetic, spotlight, tilt, ripple, cursor) */
function pointer(){
  $$('.hero,.menu-section,.visit-panel').forEach(e=>e.setAttribute('data-spot',''));
  document.addEventListener('click',e=>{const t=e.target.closest('.button,.header-menu-link,.category-chip,.icon-button,.dd-item');if(!t||RM)return;const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,p=mk('span','ripple');
    p.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;t.append(p);setTimeout(()=>p.remove(),700)});
  if(!FINE||RM)return;
  const dot=mk('div','c-dot c-off'),ring=mk('div','c-ring c-off','<span>Ver</span>');document.body.append(dot,ring);document.documentElement.classList.add('has-cursor');
  let cx=0,cy=0,rx=0,ry=0,card=null,mag=null,pend=false;const MAG='.button,.header-menu-link,.back-to-top,.theme-toggle,.hero-secondary,.dd-btn',CARD='.product-card,.spotlight-card';
  const reset=el=>{if(!el)return;el.style.transform='';el.style.transition=''};
  (function loop(){raf(loop);rx+=(cx-rx)*.18;ry+=(cy-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`})();
  document.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;dot.style.transform=`translate(${cx}px,${cy}px)`;dot.classList.remove('c-off');ring.classList.remove('c-off');
    const tg=e.target,hv=tg.closest('a,button,[role=button],input,select,label'),cd=tg.closest(CARD);ring.classList.toggle('is-link',!!hv&&!cd);ring.classList.toggle('is-card',!!cd&&!tg.closest('button'));
    const sp=tg.closest('[data-spot]');if(sp){const r=sp.getBoundingClientRect();sp.style.setProperty('--mx',cx-r.left+'px');sp.style.setProperty('--my',cy-r.top+'px')}
    if(cd!==card){reset(card);card=cd}
    if(cd){const r=cd.getBoundingClientRect(),px=(cx-r.left)/r.width,py=(cy-r.top)/r.height;cd.style.transition='transform .12s ease-out,box-shadow .25s';
      cd.style.transform=`perspective(900px) rotateX(${((.5-py)*9).toFixed(2)}deg) rotateY(${((px-.5)*11).toFixed(2)}deg) translateY(-6px)`;cd.style.setProperty('--gx',px*100+'%');cd.style.setProperty('--gy',py*100+'%')}
    const m=tg.closest(MAG);if(m!==mag){if(mag)mag.style.translate='';mag=m}
    if(m){const r=m.getBoundingClientRect();m.style.translate=`${((cx-r.left)/r.width-.5)*r.width*.32}px ${((cy-r.top)/r.height-.5)*r.height*.5}px`}});
  document.addEventListener('mousedown',()=>ring.classList.add('is-down'));document.addEventListener('mouseup',()=>ring.classList.remove('is-down'));
  document.documentElement.addEventListener('mouseleave',()=>{dot.classList.add('c-off');ring.classList.add('c-off');reset(card);card=null;if(mag)mag.style.translate=''})}
function extras(){
  $$('[data-count]').forEach(el=>{const to=+el.dataset.count;if(RM)return;el.textContent='0';new IntersectionObserver(([x],o)=>{if(!x.isIntersecting)return;o.disconnect();const t0=performance.now();(function f(n){const p=Math.min(1,(n-t0)/1400);el.textContent=Math.round(to*ease(p));if(p<1)raf(f)})(t0)},{threshold:.6}).observe(el)});
  const d=new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short'}).format(new Date()),l=$$('.hours-line')[d==='Sun'?1:0];
  if(l){l.classList.add('is-today');$('span',l).insertAdjacentHTML('beforeend',' <em class="today-tag">hoje</em>')}}
document.addEventListener('DOMContentLoaded',()=>{extras();smooth();nav();dropdown();hero();pointer();reveal()});
})();
