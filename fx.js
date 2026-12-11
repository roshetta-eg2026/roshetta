(function(){
if(window.__fx2)return;window.__fx2=1;
const PLUS='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0F6B66"/><stop offset="1" stop-color="#0A5457"/></linearGradient></defs><rect width="100" height="100" rx="27" fill="url(#g)"/><rect x="19" y="37" width="62" height="26" rx="8" fill="#fff"/><rect x="37" y="19" width="26" height="62" rx="8" fill="#fff"/></svg>';
const LOGO='url("data:image/svg+xml,'+encodeURIComponent(PLUS)+'")';
const css=document.createElement('style');
css.textContent=`
.hb .lg,.hr .lg,.ft .fb .lg{background-color:transparent!important;background-image:${LOGO}!important;background-size:100% 100%!important;background-position:0 0!important;background-repeat:no-repeat!important;box-shadow:0 4px 12px rgba(0,0,0,.18)}
.hero{background:linear-gradient(180deg,#024A4D 0%,#026063 52%,#023D40 100%)!important;animation:none!important}
.hero::before,.hero::after{display:none!important}
.hero>.bgx{position:absolute!important;inset:0;z-index:0;pointer-events:none}
.hero>.bd1{background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.07));clip-path:polygon(0 67%,100% 24%,100% 43%,0 90%);animation:bdA 18s ease-in-out infinite}
.hero>.bd2{background:rgba(255,255,255,.05);clip-path:polygon(0 90%,100% 43%,100% 47%,0 93.5%);animation:bdA 18s ease-in-out infinite}
.hero>.bd3{background:radial-gradient(ellipse 45% 40% at 22% 10%,rgba(0,24,26,.38),transparent 70%),radial-gradient(ellipse 50% 45% at 88% 96%,rgba(0,24,26,.38),transparent 70%);animation:bdB 22s ease-in-out infinite}
@keyframes bdA{0%,100%{transform:translateY(-3%)}50%{transform:translateY(5%)}}
@keyframes bdB{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(3%,2%) scale(1.08)}}
@media(prefers-reduced-motion:reduce){.hero>.bgx{animation:none!important}}
.app{padding-bottom:0!important}
.cpr{display:flex;gap:10px;padding:0 14px}
.cpi{flex:1;min-width:0;border:0;background:none;padding:0;cursor:pointer;font:inherit;display:flex;flex-direction:column;align-items:center;gap:8px}
.cpi .c{display:block;width:100%;aspect-ratio:1;border-radius:50%;background-image:var(--pk4);background-repeat:no-repeat;background-size:400% 100%;filter:drop-shadow(0 4px 8px rgba(1,110,113,.22))}
.cpi .l{display:block;width:100%;background:var(--tint);color:var(--teal);border-radius:14px;padding:6px 2px;font-size:12px;font-weight:700;text-align:center;line-height:1.35;box-shadow:0 2px 6px rgba(1,110,113,.12)}`;
document.head.appendChild(css);
const FT='<div class="ft"><div class="fb"><span class="lg"></span><div><b>روشتة</b><span>دليل الأطباء والحجز</span></div></div><p>روشتة منصة مصرية تربط المرضى بأطباء موثوقين في المنيا وبني مزار والقرى المحيطة، وتحجز لك موعدك في العيادة خلال دقائق دون مكالمات هاتفية.</p><h5>عن روشتة</h5><p style="margin-top:0">نعمل على تسهيل الوصول إلى الرعاية الصحية في المنيا. كل طبيب على المنصة يقدّم بيانات عيادته وساعات دوامه وسعر الكشف بشكل واضح.</p><div class="fl" style="margin-top:14px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3FD0C4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>المنيا، مصر</div><h5>تواصل معنا</h5><button class="chb" onclick="window.openChat?openChat():toast(\'استنى ثانية وجرّب تاني\')"><span class="ci">💬</span><span style="flex:1;text-align:right">دردش معنا<small>تواصل مع إدارة التطبيق مباشرة من هنا</small></span><i id="cdot"></i></button><div class="fpl"><button onclick="S.cat=\'\';S.q=\'\';go(\'clinics\')">ابحث عن طبيب</button><button onclick="go(\'dash\')">للدكتور</button></div><div class="cp">© ٢٠٢٦ روشتة. جميع الحقوق محفوظة.</div></div>';
function addHero(){document.querySelectorAll('.hero:not([data-w])').forEach(h=>{h.dataset.w='1';h.insertAdjacentHTML('afterbegin','<div class="bgx bd3"></div><div class="bgx bd1"></div><div class="bgx bd2"></div>')})}
function circles(){document.querySelectorAll('.cmpw').forEach(el=>{
 const L=[['قلب','أمراض القلب',3],['أطفال','طب الأطفال',2],['نساء','النساء والتوليد',1],['باطنة','دكتور بطنة',0]];
 const w=document.createElement('div');w.className='cpr';
 w.innerHTML=L.map(x=>`<button class="cpi" onclick="cp('${x[0]}')" aria-label="${x[1]}"><span class="c" style="background-position:${x[2]*100/3}% 0"></span><span class="l">${x[1]}</span></button>`).join('');
 el.replaceWith(w)})}
function footer(){const a=document.getElementById('app');if(!a||a.querySelector('.ft')||a.querySelector('.ob'))return;const d=document.createElement('div');d.innerHTML=FT;a.appendChild(d.firstElementChild)}
function run(){addHero();circles();footer()}
const app=document.getElementById('app');
if(app){new MutationObserver(run).observe(app,{childList:true,subtree:true});run()}
async function loadPk(i){try{
 const A=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),F=await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');
 const db=F.getFirestore(A.getApp());const s=await F.getDoc(F.doc(db,'assets','ui4'));
 if(s.exists())document.documentElement.style.setProperty('--pk4','url("'+s.data().data+'")')
}catch(e){if(i<40)setTimeout(()=>loadPk(i+1),500)}}
loadPk(0);
/* إصلاح الرجوع لفوق: تحريك البانرات التلقائي كان بيسحب الصفحة كلها */
const orig=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(){
 const c=this.parentElement;
 if(c&&c.id==='car'){const i=[...c.children].indexOf(this),dir=getComputedStyle(c).direction==='rtl'?-1:1;c.scrollTo({left:dir*i*c.clientWidth,behavior:'smooth'});return}
 return orig.apply(this,arguments)};
})();
