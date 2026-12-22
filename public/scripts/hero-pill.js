/* the frame sits 7px outside the phrase; the margin makes the visible gap to the words on each side exactly 8px,
   whatever the space is at the current text size */
const __gapCtx=document.createElement('canvas').getContext('2d');
function pillGap(o){let sp=0;const r=document.createRange(),a=o.nextSibling,b=o.previousSibling;
  /* the rendered space next to the phrase (a space at a line break has no width, so try both sides) */
  if(a&&a.nodeType===3&&/^\s/.test(a.textContent)){r.setStart(a,0);r.setEnd(a,1);sp=r.getBoundingClientRect().width}
  if(sp<1&&b&&b.nodeType===3&&/\s$/.test(b.textContent)){const n=b.textContent.length;r.setStart(b,n-1);r.setEnd(b,n);sp=r.getBoundingClientRect().width}
  if(sp<1){const c=getComputedStyle(o.parentElement||o);__gapCtx.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;sp=__gapCtx.measureText(' ').width}
  return Math.max(0,8+7-sp).toFixed(2)+'px'}
/* Hero phrase highlight: wraps "end-to-end digital experiences" once the intro has revealed;
   hover (mouse) or tap (touch) shows a tooltip. Ported from the Framer custom code "Hero phrase highlight". */
(()=>{const PHRASE='end-to-end digital experiences',TIP='I take ideas from strategy to launch, thinking in systems. I stay close to users, using AI to sharpen the problem and test features sooner.';
const H=document.documentElement;let tip=null,cur=null,hideT=0;
const mkPill=()=>{const o=document.createElement('span');o.className='dl-pill';o.tabIndex=0;o.setAttribute('role','button');o.setAttribute('aria-label',PHRASE);o.setAttribute('aria-describedby','dl-tip');const inner=document.createElement('span');inner.className='dl-pill-in';o.appendChild(inner);return [o,inner]};
const WORDS=PHRASE.split(' ');
const wrap=()=>{document.querySelectorAll('.fc-root .sub,.fc-pre .sub').forEach(p=>{if(p.querySelector('.dl-pill'))return;
  const kids=[...p.childNodes],ws=kids.filter(n=>n.nodeType===1);const k=ws.findIndex((w,i)=>WORDS.every((x,j)=>ws[i+j]&&ws[i+j].textContent.trim()===x));
  if(k>=0){const first=ws[k],last=ws[k+WORDS.length-1],[o,inner]=mkPill();const c=getComputedStyle(first);if(c.animationName&&c.animationName!=='none'){o.style.setProperty('--dl-an',c.animationName);o.style.setProperty('--dl-ad',c.animationDuration);o.style.setProperty('--dl-ae',c.animationTimingFunction);o.style.setProperty('--dl-adl',c.animationDelay)}
    p.insertBefore(o,first);let n=first;while(n){const nx=n.nextSibling;inner.appendChild(n);if(n===last)break;n=nx}bind(o);return}
  for(const n of p.childNodes){if(n.nodeType!==3)continue;const i=n.data.indexOf(PHRASE);if(i<0)continue;const after=n.splitText(i);after.splitText(PHRASE.length);const [o,inner]=mkPill();inner.textContent=PHRASE;after.replaceWith(o);bind(o);break}})};
const mkTip=()=>{if(tip)return tip;tip=document.createElement('div');tip.className='dl-tip';tip.id='dl-tip';tip.setAttribute('role','tooltip');tip.innerHTML='<span class="dl-tip-t"></span>';tip.firstChild.textContent=TIP;document.body.appendChild(tip);return tip};
const place=el=>{const t=mkTip(),r=el.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight,gap=12;let x=r.left+r.width/2-w/2;x=Math.max(16,Math.min(innerWidth-16-w,x));let y=r.top-h-gap,below=false;if(y<16){y=r.bottom+gap;below=true}
  t.classList.toggle('below',below);t.style.left=Math.round(x)+'px';t.style.top=Math.round(y)+'px'};
let onRAF=0,ptr=false;
const show=el=>{if(!H.classList.contains('dl-pill-on'))return;clearTimeout(hideT);if(back){back.fade&&back.fade.cancel();back.cancel();back=null;if(tip){tip.classList.remove('on');tip.style.transition='';tip.style.transformOrigin='';tip.style.opacity='';tip.style.visibility=''}}if(cur&&cur!==el)cur.classList.remove('open');cur=el;el.classList.add('open');place(el);cancelAnimationFrame(onRAF);onRAF=requestAnimationFrame(()=>{if(cur===el)tip.classList.add('on')})};
/* closing: the card folds a little in depth and is drawn back into the phrase it came from */
let back=null;
const RMq=matchMedia('(prefers-reduced-motion: reduce)');
const hide=()=>{cancelAnimationFrame(onRAF);const from=cur;cur=null;document.querySelectorAll('.dl-pill.open').forEach(e=>e.classList.remove('open'));
  if(!tip||!tip.classList.contains('on'))return;
  if(!from||RMq.matches||!tip.animate){tip.classList.remove('on');return}
  const t=tip.getBoundingClientRect(),r=from.getBoundingClientRect();
  const dx=(r.left+r.width/2)-(t.left+t.width/2),dy=(r.top+r.height/2)-(t.top+t.height/2);
  /* one uniform scale: the card keeps its shape and shrinks into the phrase; transform and opacity only, so it runs on the compositor */
  const below=tip.classList.contains('below');const k=Math.max(.12,Math.min(.35,r.height/t.height));
  tip.style.transition='none';tip.style.willChange='transform,opacity';tip.style.transformOrigin='50% 50%';
  if(back){back.fade&&back.fade.cancel();back.cancel()}
  /* one continuous move of about 0.28s: the card tips back and slightly sideways in depth while it shrinks into the phrase, fading from the first frame */
  const tilt=below?-32:32;
  const fade=tip.animate([{opacity:1},{opacity:0}],{duration:280,easing:'linear',fill:'forwards'});
  back=tip.animate([
    {transform:'perspective(700px) translate3d(0,0,0) rotateX(0deg) rotateY(0deg) scale(1)'},
    {transform:`perspective(700px) translate3d(${dx}px,${dy}px,0) rotateX(${tilt}deg) rotateY(-10deg) scale(${k})`}
  ],{duration:280,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  back.fade=fade;
  back.onfinish=()=>{/* iOS Safari can paint one frame of the card's last visible state when a finished animation is removed:
     hide it outright first, then remove the animations, and only release it two frames later */
    tip.style.visibility='hidden';tip.style.opacity='0';tip.classList.remove('on');back.fade.cancel();back.cancel();back=null;tip.style.willChange='';
    requestAnimationFrame(()=>requestAnimationFrame(()=>{tip.style.transition='';tip.style.transformOrigin='';tip.style.opacity='';tip.style.visibility=''}))}};
const touch=matchMedia('(hover:none)');
const bind=o=>{o.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!touch.matches)show(o)});o.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'&&!touch.matches)hideT=setTimeout(hide,80)});
  o.addEventListener('click',e=>{if(touch.matches||e.pointerType!=='mouse'){e.stopPropagation();cur===o?hide():show(o)}});
  o.addEventListener('pointerdown',()=>{ptr=true});o.addEventListener('focus',()=>{if(ptr){ptr=false;return}show(o)});o.addEventListener('blur',hide);o.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})};
document.addEventListener('click',e=>{if(cur&&!e.target.closest('.dl-pill'))hide()});addEventListener('scroll',()=>{if(cur)hide()},{passive:true});addEventListener('resize',()=>{if(cur)place(cur)});
const ready=()=>{const sub=[...document.querySelectorAll('.fc-root .sub,.fc-pre .sub')].find(p=>p.getClientRects().length&&getComputedStyle(p.closest('.c,.copy')||p).visibility==='visible');if(!sub)return false
  if(sub.getAnimations({subtree:true}).some(a=>a.playState==='running'||a.playState==='pending'))return false
  const ws=[...sub.querySelectorAll('.fc-st-c,.fc-st-w')];if(!ws.length&&sub.closest('.fc-pre'))return false;return ws.every(w=>{const c=getComputedStyle(w);return +c.opacity>=0.99&&(c.filter==='none'||/blur\(0px\)/.test(c.filter))})&&+getComputedStyle(sub).opacity>=0.99};
const space=()=>document.querySelectorAll('.dl-pill').forEach(o=>{const r=o.getBoundingClientRect();if(!r.width)return;const sub=o.closest('.sub').getBoundingClientRect();
  const L=r.left-(parseFloat(o.style.marginLeft)||0),R=r.right+(parseFloat(o.style.marginRight)||0);const atStart=Math.abs(L-sub.left)<2,atEnd=sub.right-R<12;const g=pillGap(o),ml=atStart?'0px':g,mr=atEnd?'0px':g;if(o.style.marginLeft!==ml)o.style.marginLeft=ml;if(o.style.marginRight!==mr)o.style.marginRight=mr});
/* runs only where the hero phrase is (Home), and once it's settled only re-measures when the line's width changes,
   so it never forces layout on other pages or in the middle of an animation */
let lastKey='',lastSub=null;
const tick=()=>{if(!document.body)return;const sub=document.querySelector('.fc-root .sub,.fc-pre .sub');if(!sub){lastKey='';return}
  const on=H.classList.contains('dl-pill-on');const key=on?sub.clientWidth+'|'+document.querySelectorAll('.dl-pill').length:'';if(on&&sub===lastSub&&key===lastKey)return;
  wrap();space();if(!on&&ready())H.classList.add('dl-pill-on');if(H.classList.contains('dl-pill-on')){lastSub=sub;lastKey=sub.clientWidth+'|'+document.querySelectorAll('.dl-pill').length}};
H.classList.add('dl-s-corner');
tick();setInterval(tick,150);})();
