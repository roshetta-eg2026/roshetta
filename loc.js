import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,doc,getDoc,setDoc}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i);
const T=t=>window.toast&&window.toast(t);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
/*PURE*/
function dist(a,b){const R=6371000,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dg=r(b.lng-a.lng),h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
/*END*/
const css=document.createElement('style');css.textContent=`#lc_bn{position:fixed;left:70px;right:12px;bottom:76px;z-index:31;background:#fff;border:1px solid #CDEFEA;border-radius:16px;box-shadow:0 4px 18px rgba(1,110,113,.2);padding:10px 12px;font-size:14px;display:none}#lc_bn b{display:block;margin-bottom:4px}#lc_bn button{margin-top:6px;border:0;background:var(--teal);color:#fff;font:inherit;font-weight:700;border-radius:12px;padding:8px 14px;cursor:pointer}`;document.head.appendChild(css);
const BLK=`<div class="ac-b" id="lc_loc" style="background:var(--tint);border-radius:16px;padding:12px;margin:10px 0"><b>📍 موقعك على الخريطة (إجباري)</b><p class="sub" style="margin:4px 0">دوس الزرار واسمح للتطبيق بالموقع. بنستخدمه عشان نرشحلك الأقرب ليك.</p><button class="btn ghost" type="button" onclick="LC.loc()">📍 حدد موقعي</button><p id="lc_ls" class="sub" style="margin:6px 0 0"></p></div>`;
function inject(){const g=$('gate');if(!g||getComputedStyle(g).display=='none')return;const pad=g.querySelector('[data-reg] .pad');if(!pad)return;
 if(!($('g_p')||$('tm_p'))||$('ac_ls')||$('lc_ls'))return;const btn=pad.querySelector('.btn[onclick*="send"]');if(btn)btn.insertAdjacentHTML('beforebegin',BLK)}
const okLoc=()=>(((($('ac_ls')||{}).textContent)||'')+((($('lc_ls')||{}).textContent)||'')).includes('✓');
function wrap(obj,eid){if(!obj||obj.__lc||typeof obj.send!=='function')return;obj.__lc=1;const o=obj.send;
 obj.send=function(){if(!okLoc()){const e=$(eid);if(e)e.textContent='حدد موقعك الأول: دوس "📍 حدد موقعي". الموقع إجباري لكل المستخدمين.';return}return o.apply(this,arguments)}}
setInterval(()=>{if(window.RG)wrap(window.RG,'g_er');if(window.TM)wrap(window.TM,'tm_e')},400);
/* ===== تتبع الموقع (وقت ما التطبيق مفتوح) ===== */
let U=null,has=false,wid=null,lastW=0,lastP=null;
function onPos(p){const c={lat:p.coords.latitude,lng:p.coords.longitude,acc:Math.round(p.coords.accuracy||0),t:Date.now()};ls('lc_last',JSON.stringify(c));window.dispatchEvent(new CustomEvent('lc-pos',{detail:c}));
 if(!U||!has)return;if(Date.now()-lastW<120000&&lastP&&dist(lastP,c)<150)return;if(Date.now()-lastW<20000)return;lastW=Date.now();lastP=c;
 setDoc(doc(db,'locs',U.uid),{lat:c.lat,lng:c.lng,acc:c.acc,at:Date.now()}).catch(()=>{})}
function track(){if(wid!=null||!navigator.geolocation)return;wid=navigator.geolocation.watchPosition(onPos,e=>{if(e&&e.code==1){stop();banner()}},{enableHighAccuracy:true,maximumAge:30000,timeout:30000})}
function stop(){if(wid!=null){navigator.geolocation.clearWatch(wid);wid=null}}
async function state(){try{return(await navigator.permissions.query({name:'geolocation'})).state}catch(e){return'prompt'}}
async function banner(){let b=$('lc_bn');if(!U||!has||(U.email&&U.email.toLowerCase()==ADMIN)){if(b)b.style.display='none';return}const s=await state();
 if(s=='granted'){if(b)b.style.display='none';track();return}
 if(!b){b=document.createElement('div');b.id='lc_bn';document.body.appendChild(b)}
 b.innerHTML=s=='denied'?'<b>📍 الموقع ممنوع</b>افتح إعدادات كروم، ثم إعدادات الموقع، واسمح لموقع التطبيق. بعدها دوس:<br><button onclick="LC.enable()">جرّبت</button>':'<b>📍 فعّل الموقع</b>عشان نرشحلك الأقرب ليك.<br><button onclick="LC.enable()">فعّل الموقع</button>';b.style.display='block'}
onAuthStateChanged(auth,async u=>{U=u;has=false;stop();const b=$('lc_bn');if(b)b.style.display='none';if(!u||(u.email&&u.email.toLowerCase()==ADMIN))return;
 try{has=(await getDoc(doc(db,'users',u.uid))).exists()}catch(e){}if(!has)return;banner();
 try{const p=await navigator.permissions.query({name:'geolocation'});p.onchange=()=>banner()}catch(e){}});
window.LC={loc:()=>{const s=$('lc_ls');if(!navigator.geolocation){if(s)s.textContent='جهازك مش بيدعم تحديد الموقع.';return}if(s)s.textContent='بنحدد موقعك...';
  navigator.geolocation.getCurrentPosition(p=>{if(s){s.textContent='✓ تم تحديد موقعك (الدقة حوالي '+Math.round(p.coords.accuracy||0)+' متر)';s.style.color='#16A06A'}},()=>{if(s){s.textContent='ما قدرتش أحدد موقعك. فعّل الـ GPS واسمح للتطبيق وجرّب تاني.';s.style.color='#C2335A'}},{enableHighAccuracy:true,timeout:20000,maximumAge:0})},
 enable:()=>{if(!navigator.geolocation)return;navigator.geolocation.getCurrentPosition(p=>{onPos(p);banner()},()=>banner(),{enableHighAccuracy:true,timeout:20000,maximumAge:0})},
 last:()=>{try{return JSON.parse(ls('lc_last')||'null')}catch(e){return null}},dist};
new MutationObserver(()=>inject()).observe(document.body,{childList:true,subtree:true});
