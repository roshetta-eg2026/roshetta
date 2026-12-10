(function(){
if(window.__fx)return;window.__fx=1;
const wave=(W,H,a,fill,stroke)=>{const m=H/2,p=`M0 ${m}C${W*.165} ${m-a} ${W*.33} ${m-a} ${W*.5} ${m}S${W*.835} ${m+a} ${W} ${m}`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`+(fill?`<path d="${p}V${H}H0Z" fill="#fff" fill-opacity="${fill}"/>`:`<path d="${p}" fill="none" stroke="#fff" stroke-opacity="${stroke}" stroke-width="2.4"/>`)+`</svg>`;
 return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`};
const css=document.createElement('style');
css.textContent=`
.hero>.wv{position:absolute;left:0;right:0;z-index:0;pointer-events:none;background-repeat:repeat-x}
.hero>.w1{bottom:-4px;height:150px;background-size:420px 150px;background-image:${wave(420,150,34,.10)};animation:wvA 26s linear infinite}
.hero>.w2{bottom:30px;height:110px;background-size:520px 110px;background-image:${wave(520,110,24,0,.30)};animation:wvB 34s linear infinite}
.hero>.w3{bottom:92px;height:90px;background-size:640px 90px;background-image:${wave(640,90,18,0,.20)};animation:wvC 44s linear infinite}
.hero>.w4{bottom:-10px;height:120px;background-size:560px 120px;background-image:${wave(560,120,28,.07)};animation:wvB 38s linear infinite reverse}
@keyframes wvA{from{background-position-x:0}to{background-position-x:-420px}}
@keyframes wvB{from{background-position-x:0}to{background-position-x:520px}}
@keyframes wvC{from{background-position-x:0}to{background-position-x:-640px}}
@media(prefers-reduced-motion:reduce){.hero>.wv{animation:none}}`;
document.head.appendChild(css);
function addWaves(){document.querySelectorAll('.hero:not([data-w])').forEach(h=>{h.dataset.w='1';h.insertAdjacentHTML('afterbegin','<div class="wv w4"></div><div class="wv w1"></div><div class="wv w2"></div><div class="wv w3"></div>')})}
const app=document.getElementById('app');
if(app){new MutationObserver(addWaves).observe(app,{childList:true,subtree:true});addWaves()}
/* إصلاح الرجوع لفوق: تحريك البانرات التلقائي كان بيسحب الصفحة كلها */
const orig=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(){
 const c=this.parentElement;
 if(c&&c.id==='car'){const i=[...c.children].indexOf(this),dir=getComputedStyle(c).direction==='rtl'?-1:1;c.scrollTo({left:dir*i*c.clientWidth,behavior:'smooth'});return}
 return orig.apply(this,arguments)};
})();
