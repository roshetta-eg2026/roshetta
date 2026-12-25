import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged,deleteUser,signOut}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDocs,updateDoc,deleteDoc,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const ADMIN='ahmdalhyny54@gmail.com',SYN='@rsh.app';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
const T=t=>window.toast&&window.toast(t);
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const css=document.createElement('style');css.textContent=`.eyew{position:relative;display:block}.eyew input{padding-left:50px!important}.eyeb{position:absolute;left:8px;top:50%;margin-top:-20px;height:40px;width:40px;border:0;background:none;font-size:20px;cursor:pointer;padding:0}
#adm{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:38;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}
#adm .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}#adm .sm{border:1px solid var(--teal);background:none;color:var(--teal);font:inherit;font-size:13px;font-weight:700;border-radius:12px;padding:6px 10px;cursor:pointer}#adm .sm.r{border-color:#C2335A;color:#C2335A}
#adm_m{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}#adm_m .mds{background:#fff;width:100%;max-width:480px;border-radius:24px 24px 0 0;padding:18px}`;document.head.appendChild(css);
/* ===== زرار العين لكلمات السر ===== */
function eyes(){document.querySelectorAll('input[type=password]:not([data-e])').forEach(i=>{i.dataset.e='1';const w=document.createElement('span');w.className='eyew';i.parentNode.insertBefore(w,i);w.appendChild(i);
 const b=document.createElement('button');b.type='button';b.className='eyeb';b.textContent='👁️';b.setAttribute('aria-label','إظهار كلمة السر');b.onclick=()=>{const s=i.type=='password';i.type=s?'text':'password';b.textContent=s?'🙈':'👁️'};w.appendChild(b)})}
/* ===== إصلاح إرسال إشعارات الموبايل (ntfy) وإظهار أي خطأ ===== */
const of=window.fetch.bind(window);
window.fetch=function(u,o){const s=typeof u==='string'?u:(u&&u.url)||'';if(s.indexOf('https://ntfy.sh/')===0){return of(s,{keepalive:true}).then(async r=>{if(!r.ok){let t='';try{t=(await r.text()).slice(0,140)}catch(e){}T('ntfy رد '+r.status+': '+t)}return r}).catch(()=>({ok:true,status:0}))}return of.apply(window,arguments)};
/* ===== صوت ===== */
let AC=null;function beep(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();[0,.17,.34].forEach((t,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type='sine';o.frequency.value=[880,1175,1480][i];g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.35,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.3);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.32)});navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
/* ===== للمستخدم: تفعيل الحساب، الإيقاف، والحساب المحذوف ===== */
let isA=false,SUSP=false,unMe=null;
function modal(h){const o=$('adm_m');if(o)o.remove();const m=document.createElement('div');m.id='adm_m';m.innerHTML=`<div class="mds">${h}</div>`;document.body.appendChild(m)}
function showDeleted(){if($('adm_m'))return;modal(`<h3 style="margin:0 0 8px">حسابك اتحذف من الإدارة</h3><p class="sub" style="line-height:1.8">لو عايز تستخدم التطبيق تاني، دوس "ابدأ من جديد" وسجّل حساب جديد.</p><button class="btn" onclick="ADM.fresh()">ابدأ من جديد</button>`)}
onAuthStateChanged(auth,u=>{unMe&&unMe();unMe=null;isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);SUSP=false;if(!u||isA){run();return}
 unMe=onSnapshot(doc(db,'users',u.uid),s=>{const cu=auth.currentUser;
  if(!s.exists()){if(s.metadata.fromCache)return;if(cu&&cu.email&&cu.email.toLowerCase().endsWith(SYN))setTimeout(()=>{if(auth.currentUser&&!SUSP)showDeleted()},1500);return}
  const st=s.data().status,prev=ls('nu_st_'+u.uid);SUSP=st=='suspended';
  if(prev&&prev!=st){beep();if(st=='active')modal(`<div style="text-align:center"><div style="font-size:54px">🎉</div><h3 style="margin:6px 0">تم تفعيل حسابك</h3><p class="sub">الإدارة وافقت على حسابك. تقدر تبدأ تستخدم التطبيق دلوقتي.</p><button class="btn" onclick="document.getElementById('adm_m').remove()">تمام</button></div>`);else if(st=='suspended')modal(`<div style="text-align:center"><div style="font-size:54px">⛔</div><h3 style="margin:6px 0">حسابك اتوقف مؤقتاً</h3><p class="sub">كلّم الإدارة لو محتاج توضيح.</p><button class="btn" onclick="document.getElementById('adm_m').remove()">تمام</button></div>`)}
  ls('nu_st_'+u.uid,st);run()},()=>{});run()});
/* ===== لوحة الإدارة: إيقاف وحذف الحسابات ===== */
let DC=[],PL=[],US={},PT=[],TAB='d',Q='',un=[];
function run(){const px=$('px');if(!px)return;const root=px.querySelector('.pn'),hd=root&&root.querySelector('.ph2');if(!hd)return;
 let s=$('sus_card');if(SUSP&&!isA){if(!s){s=document.createElement('div');s.id='sus_card';s.className='cdp';s.innerHTML='<h5>⛔ حسابك موقوف مؤقتاً</h5><p style="margin:0">الإدارة أوقفت حسابك. كلّمهم لمعرفة السبب ولإعادة التفعيل.</p>';hd.insertAdjacentElement('afterend',s)}}else if(s)s.remove();
 let c=$('adm_card');if(!isA){if(c)c.remove();return}if(c||!root.querySelector('.t4'))return;
 c=document.createElement('div');c.id='adm_card';c.className='cdp';c.innerHTML='<h5>🛡️ إدارة الحسابات</h5><p style="margin:0 0 6px">إيقاف مؤقت أو حذف نهائي لأي دكتور أو صيدلية أو معمل أو مركز أشعة أو مستشفى أو مريض.</p><button class="pbtn" onclick="ADM.open()">افتح إدارة الحسابات</button>';hd.insertAdjacentElement('afterend',c)}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;eyes();run()})}).observe(document.body,{childList:true,subtree:true});eyes();
const KN={d:['🩺','الدكاترة'],ph:['💊','الصيدليات'],lb:['🧬','المعامل'],xr:['🩻','الأشعة'],hs:['🏥','المستشفيات'],u:['🙂','المرضى']};
function rows(){const q=norm(Q);let L=[];
 if(TAB=='d')L=DC.map(x=>({k:'d',id:x.id,name:x.name,sub:(x.spec||'')+' · '+(x.village||''),act:x.active!==false,st:(US[x.id]||{}).status,ph:(US[x.id]||{}).phone}));
 else if(TAB=='u')L=PT.map(x=>({k:'u',id:x.id,name:x.name,sub:x.phone||'',act:x.status!='suspended',st:x.status,ph:x.phone}));
 else L=PL.filter(x=>x.type==TAB).map(x=>({k:'p',id:x.id,name:x.name,sub:(x.village||'')+(x.place?' · '+x.place:''),act:x.active!==false,st:(US[x.id]||{}).status,ph:(US[x.id]||{}).phone||x.phone}));
 return L.filter(r=>!q||norm(r.name).includes(q)||String(r.ph||'').includes(Q))}
function draw(){const l=$('adm_l');if(!l)return;const L=rows();
 $('adm_t').innerHTML=Object.keys(KN).map(k=>`<button class="chip${TAB==k?' on':''}" onclick="ADM.tab('${k}')">${KN[k][0]} ${KN[k][1]}</button>`).join('');
 l.innerHTML=`<p class="sub" style="margin:0 0 6px">${n(L.length)}</p>`+(L.map(r=>{const susp=r.st=='suspended'||(!r.act&&r.st!='pending'),pend=r.st=='pending';
  return `<div class="li" style="align-items:flex-start"><div class="x"><b>${esc(r.name)}</b> ${susp?'<span class="sb r">موقوف</span>':pend?'<span class="sb p">مستني موافقة</span>':'<span class="sb g">مفعّل</span>'}<br><small>${esc(r.sub)}</small><div class="acts">${susp||pend?`<button class="sm" onclick="ADM.set('${r.k}','${r.id}','active')">${pend?'✓ قبول':'▶ تفعيل'}</button>`:`<button class="sm" onclick="ADM.set('${r.k}','${r.id}','suspended')">⏸ إيقاف مؤقت</button>`}<button class="sm r" onclick="ADM.del('${r.k}','${r.id}')">🗑 حذف نهائي</button></div></div></div>`}).join('')||'<p style="color:#6E67A0;margin:0">مفيش نتايج.</p>')}
async function loadU(){try{US={};(await getDocs(query(collection(db,'users'),where('role','in',['doctor','pharmacy','lab'])))).docs.forEach(d=>US[d.id]=d.data());PT=(await getDocs(query(collection(db,'users'),where('role','==','patient')))).docs.map(d=>({id:d.id,...d.data()}))}catch(e){T('مش قادر أحمّل المستخدمين')}draw()}
async function setSt(k,id,st){const act=st=='active';try{
 if(k=='d')await updateDoc(doc(db,'doctors',id),{active:act});else if(k=='p')await updateDoc(doc(db,'places',id),{active:act});
 if(k=='u'||US[id])await updateDoc(doc(db,'users',id),{status:st});
 if(US[id])US[id].status=st;const p=PT.find(x=>x.id==id);if(p)p.status=st;T(act?'اتفعّل ✓':'اتوقف مؤقتاً');draw()}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function wipe(k,id){const del=p=>deleteDoc(p).catch(()=>{});const ph=(US[id]||(PT.find(x=>x.id==id))||{}).phone;
 try{if(k=='p'){for(const p of [['meds','main'],['meds','dept'],['tests','main']])await del(doc(db,'places',id,p[0],p[1]));await del(doc(db,'places',id))}else if(k=='d')await del(doc(db,'doctors',id));
  for(const c of ['photos','locs','staff'])await del(doc(db,c,id));if(ph)await del(doc(db,'phones',String(ph)));
  try{const m=await getDocs(collection(db,'chats',id,'msgs'));for(const d of m.docs)await del(d.ref)}catch(e){}await del(doc(db,'chats',id));
  try{const ss=await getDocs(collection(db,'lib',id,'sections'));for(const s of ss.docs){const rs=await getDocs(collection(s.ref,'recs'));for(const r of rs.docs)await del(r.ref);await del(s.ref)}const pp=await getDocs(collection(db,'lib',id,'patients'));for(const d of pp.docs)await del(d.ref)}catch(e){}
  await deleteDoc(doc(db,'users',id));delete US[id];PT=PT.filter(x=>x.id!=id);T('اتحذف الحساب نهائياً');draw()}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
window.ADM={open:()=>{let o=$('adm');if(!o){o=document.createElement('div');o.id='adm';document.body.appendChild(o)}o.style.display='block';o.scrollTop=0;Q='';
  o.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="ADM.close()">›</button><div style="flex:1"><b style="font-size:19px">🛡️ إدارة الحسابات</b></div></div><div class="sb2">🔍<input placeholder="ابحث بالاسم أو الموبايل" oninput="ADM.q(this.value)"></div></div><div class="cdp"><div class="sc" id="adm_t" style="margin-bottom:8px"></div><div id="adm_l"><p class="sub">بنحمّل...</p></div></div></div>`;
  un.forEach(f=>f());un=[onSnapshot(collection(db,'doctors'),s=>{DC=s.docs.map(d=>({id:d.id,...d.data()}));draw()},()=>{}),onSnapshot(collection(db,'places'),s=>{PL=s.docs.map(d=>({id:d.id,...d.data()}));draw()},()=>{})];loadU()},
 close:()=>{const o=$('adm');if(o){o.style.display='none';o.innerHTML=''}un.forEach(f=>f());un=[]},tab:k=>{TAB=k;draw()},q:v=>{Q=v;draw()},
 set:(k,id,st)=>{if(st=='suspended'&&!confirm('توقف الحساب ده مؤقتاً؟ هيختفي من التطبيق لحد ما ترجع تفعّله.'))return;setSt(k,id,st)},
 del:(k,id)=>{if(!confirm('تحذف الحساب ده نهائياً؟ بياناته وصورته وسجلاته هتتمسح ومفيش رجوع.'))return;if(!confirm('تأكيد أخير: حذف نهائي؟'))return;wipe(k,id)},
 fresh:async()=>{try{await deleteUser(auth.currentUser)}catch(e){try{await signOut(auth)}catch(x){}}location.reload()}};
const nv=$('nv');if(nv)nv.addEventListener('click',()=>{const o=$('adm');if(o&&o.style.display=='block')window.ADM.close()},true);
