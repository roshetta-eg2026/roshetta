import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged,signInWithEmailAndPassword,linkWithCredential,EmailAuthProvider}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,doc,getDoc,setDoc,updateDoc}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const SYN='@rsh.app';
const $=i=>document.getElementById(i);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
/* حسابات الناس بتتخزن بإيميل داخلي مخفي مبني على رقم الموبايل. الناس مش بتكتبه ولا بتشوفه. وبنخبّيه عن باقي ملفات التطبيق */
const orig=auth.onAuthStateChanged.bind(auth);
const mask=u=>(u&&u.email&&u.email.toLowerCase().endsWith(SYN))?new Proxy(u,{get(t,k){if(k==='email')return null;const v=t[k];return typeof v==='function'?v.bind(t):v}}):u;
auth.onAuthStateChanged=(a,b,c)=>typeof a==='function'?orig(u=>a(mask(u)),b,c):orig(a,b,c);
/*PURE*/
const D09='٠١٢٣٤٥٦٧٨٩',P09='۰۱۲۳۴۵۶۷۸۹';
function normPhone(s){let x=String(s||'').replace(/[٠-٩]/g,c=>D09.indexOf(c)).replace(/[۰-۹]/g,c=>P09.indexOf(c)).replace(/\D/g,'');if(x.startsWith('0020'))x='0'+x.slice(4);else if(x.startsWith('20')&&x.length==12)x='0'+x.slice(2);return x}
const syn=p=>p+SYN;
/*END*/
let LOC=null,UD=null;
onAuthStateChanged(auth,async u=>{UD=null;if(u&&u.isAnonymous){try{const s=await getDoc(doc(db,'users',u.uid));if(s.exists())UD=s.data()}catch(e){}}run()});
const css=document.createElement('style');css.textContent=`.ac-b{background:var(--tint);border-radius:16px;padding:12px;margin:10px 0}.ac-b .btn{margin:6px 0 0}`;document.head.appendChild(css);
const FIELDS=`<label for="ac_pw">كلمة السر (٦ حروف أو أرقام على الأقل)</label><input id="ac_pw" type="password" autocomplete="new-password"><label for="ac_pw2">اكتب كلمة السر تاني</label><input id="ac_pw2" type="password" autocomplete="new-password"><p class="sub" style="font-size:13px;margin:0 0 6px">احفظها كويس. هتدخل بيها برقم موبايلك لو مسحت التطبيق أو غيّرت الموبايل.</p>`;
const LOCB=`<div class="ac-b" id="ac_loc"><b>📍 موقعك على الخريطة</b><p class="sub" style="margin:4px 0">دوس الزرار واسمح للتطبيق بالموقع عشان نحدد مكانك بالظبط.</p><button class="btn ghost" type="button" onclick="AC.loc()">📍 حدد موقعي</button><p id="ac_ls" class="sub" style="margin:6px 0 0"></p></div>`;
function inject(){const g=$('gate');if(!g||getComputedStyle(g).display=='none')return;
 const pad=g.querySelector('[data-reg] .pad');if(!pad)return;
 if(pad.querySelector('.role')&&!pad.querySelector('#ac_b')){const b=document.createElement('button');b.className='btn';b.id='ac_b';b.textContent='🔑 عندي حساب بالفعل (تسجيل دخول)';b.onclick=()=>AC.form();pad.insertBefore(b,pad.firstChild)}
 const ph=$('g_p')||$('tm_p');if(ph&&!$('ac_pw')){ph.insertAdjacentHTML('afterend',FIELDS);if($('g_v')||$('g_p')){const btn=pad.querySelector('.btn[onclick*="send"]');if(btn)btn.insertAdjacentHTML('beforebegin',LOCB)}}}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;inject();run();wrapAll()})}).observe(document.body,{childList:true,subtree:true});
/* ===== تسجيل الدخول لحساب موجود ===== */
const er=t=>{const e=$('ac_e');if(e)e.textContent=t};
async function link(u,ph,pw){await linkWithCredential(u,EmailAuthProvider.credential(syn(ph),pw));await setDoc(doc(db,'phones',ph),{uid:u.uid,at:Date.now()})}
const lerr=e=>{const c=e&&e.code||'';return c=='auth/email-already-in-use'||c=='auth/credential-already-in-use'?'الرقم ده متسجّل على حساب تاني.':c=='auth/weak-password'?'كلمة السر ضعيفة. اكتب ٦ حروف أو أرقام على الأقل.':c.includes('network')?'النت ضعيف. جرّب تاني.':'حصلت مشكلة ('+c+'). جرّب تاني.'};
/* ===== التفاف على التسجيل: كلمة سر + موقع ===== */
function wrap(obj,pid,eid){if(!obj||obj.__w||typeof obj.send!=='function')return;obj.__w=1;const o=obj.send;
 obj.send=async function(){const pi=$(pid),pw=$('ac_pw'),pw2=$('ac_pw2'),say=t=>{const e=$(eid);if(e)e.textContent=t};if(!pi||!pw)return o.apply(this,arguments);
  pi.value=normPhone(pi.value);const ph=pi.value;if(!/^\d{8,15}$/.test(ph))return o.apply(this,arguments);
  if(pw.value.length<6){say('كلمة السر لازم ٦ حروف أو أرقام على الأقل.');return}if(pw.value!==pw2.value){say('كلمتين السر مش زي بعض.');return}
  const isBiz=!!$('g_v');if(isBiz&&!LOC){say('حدد موقعك الأول: دوس "📍 حدد موقعي".');return}
  try{if((await getDoc(doc(db,'phones',ph))).exists()){say('الرقم ده متسجّل قبل كده. دوس رجوع واختار "عندي حساب بالفعل".');return}}catch(e){}
  const st=window.setTimeout;window.setTimeout=(f,t,...a)=>(typeof f=='function'&&/location\.reload/.test(String(f)))?0:st(f,t,...a);
  try{await o.apply(this,arguments)}finally{window.setTimeout=st}
  const u=auth.currentUser;let ok=false;try{ok=!!u&&(await getDoc(doc(db,'users',u.uid))).exists()}catch(e){}if(!ok)return;
  say('بنثبّت كلمة السر...');let linked=true;
  try{await link(u,ph,pw.value)}catch(e){linked=false;say(lerr(e)+' (اتسجّلت بياناتك. ثبّت كلمة السر بعد كده من "حسابي")')}
  if(LOC){try{await setDoc(doc(db,'locs',u.uid),{lat:LOC.lat,lng:LOC.lng,acc:LOC.acc,at:Date.now()});const d=await getDoc(doc(db,'doctors',u.uid));const t=d.exists()?doc(db,'doctors',u.uid):doc(db,'places',u.uid);await updateDoc(t,{lat:LOC.lat,lng:LOC.lng})}catch(e){}}
  T(linked?'اتسجّل حسابك وكلمة السر اتثبتت ✓':'اتسجّلت بياناتك');setTimeout(()=>location.reload(),linked?700:2500)}}
function wrapAll(){if(window.RG)wrap(window.RG,'g_p','g_er');if(window.TM)wrap(window.TM,'tm_p','tm_e')}
setInterval(wrapAll,400);
/* ===== كارت "ثبّت كلمة سر" للحسابات القديمة ===== */
function run(){const px=$('px');if(!px)return;const root=px.querySelector('.pn'),hd=root&&root.querySelector('.ph2');if(!hd)return;let c=$('ac_card');
 if(!UD){if(c)c.remove();return}if(c)return;c=document.createElement('div');c.id='ac_card';c.className='cdp';
 c.innerHTML=`<h5>🔐 ثبّت كلمة سر لحسابك</h5><p style="margin:0 0 6px">من غيرها هتخسر حسابك لو مسحت التطبيق أو غيّرت الموبايل.</p><label>رقم الموبايل</label><input id="ac_sp" type="tel" inputmode="tel" value="${esc(UD.phone||'')}">${FIELDS}<button class="pbtn" onclick="AC.setPw()">ثبّت كلمة السر</button><p class="err" id="ac_se"></p>`;hd.insertAdjacentElement('afterend',c)}
window.AC={form:()=>{const g=$('gate');g.innerHTML=`<div class="in" data-reg="1"><button class="back" onclick="RG.back()">› رجوع</button><header style="padding-top:0"><div class="logo">🔑 تسجيل الدخول</div><p class="sub">ادخل برقم موبايلك وكلمة السر اللي عملتها وقت التسجيل.</p></header><div class="pad"><label for="ac_p">رقم الموبايل</label><input id="ac_p" type="tel" inputmode="tel"><label for="ac_w">كلمة السر</label><input id="ac_w" type="password" autocomplete="current-password"><button class="btn" onclick="AC.login()">دخول</button><p class="err" id="ac_e"></p><p class="sub" style="font-size:13px">نسيت كلمة السر؟ كلّم الإدارة وهنساعدك.</p></div></div>`},
 login:async()=>{const ph=normPhone(($('ac_p')||{}).value),pw=($('ac_w')||{}).value||'';if(!/^\d{8,15}$/.test(ph)){er('اكتب رقم موبايل صحيح.');return}if(!pw){er('اكتب كلمة السر.');return}
  try{er('بندخّلك...');await signInWithEmailAndPassword(auth,syn(ph),pw);T('أهلاً بيك تاني ✓');setTimeout(()=>location.reload(),500)}catch(e){const c=e&&e.code||'';er(c.includes('network')?'النت ضعيف. جرّب تاني.':'رقم الموبايل أو كلمة السر غلط.')}},
 loc:()=>{const s=$('ac_ls');if(!navigator.geolocation){if(s)s.textContent='جهازك مش بيدعم تحديد الموقع.';return}if(s)s.textContent='بنحدد موقعك...';
  navigator.geolocation.getCurrentPosition(p=>{LOC={lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy||0)};if(s){s.textContent='✓ تم تحديد موقعك (الدقة حوالي '+LOC.acc+' متر)';s.style.color='#16A06A'}},()=>{if(s){s.textContent='ما قدرتش أحدد موقعك. فعّل الـ GPS واسمح للتطبيق وجرّب تاني.';s.style.color='#C2335A'}},{enableHighAccuracy:true,timeout:20000,maximumAge:0})},
 setPw:async()=>{const se=t=>{const e=$('ac_se');if(e)e.textContent=t},ph=normPhone(($('ac_sp')||{}).value),pw=$('ac_pw').value,u=auth.currentUser;
  if(!u||!u.isAnonymous){se('الحساب ده متثبّت بالفعل.');return}if(!/^\d{8,15}$/.test(ph)){se('اكتب رقم موبايل صحيح.');return}if(pw.length<6){se('كلمة السر لازم ٦ حروف أو أرقام على الأقل.');return}if(pw!==$('ac_pw2').value){se('كلمتين السر مش زي بعض.');return}
  try{const x=await getDoc(doc(db,'phones',ph));if(x.exists()&&x.data().uid!==u.uid){se('الرقم ده متسجّل على حساب تاني.');return}}catch(e){}
  try{se('بنثبّت...');await link(u,ph,pw);T('اتثبّتت كلمة السر ✓ تقدر تدخل بيها من أي موبايل');setTimeout(()=>location.reload(),700)}catch(e){se(lerr(e))}}};
