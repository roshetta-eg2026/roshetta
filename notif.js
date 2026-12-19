import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const ADMIN='ahmdalhyny54@gmail.com',TOPIC='roshetta-adm-lepywkka29pyow',SITE='https://roshetta-eg2026.github.io/roshetta/';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return ''}};
const T=t=>window.toast&&window.toast(t);
const ts=x=>x&&x.toMillis?x.toMillis():(+x||0);
const css=document.createElement('style');css.textContent=`body .ft{margin-top:260px!important}
.bell,#nv button{position:relative}
.nbd{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;border-radius:10px;background:#E0243F;color:#fff;font:700 12px/20px sans-serif;text-align:center;padding:0 5px;box-shadow:0 0 0 2px #fff;pointer-events:none;font-style:normal}
#nv .nbd{top:4px;right:calc(50% - 30px)}`;document.head.appendChild(css);
/* ===== صوت + إشعار المتصفح ===== */
let AC=null,swr=null;
function ctx(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();return AC}catch(e){return null}}
addEventListener('pointerdown',ctx,true);
function beep(){const c=ctx();if(!c)return;[0,.17,.34].forEach((t,i)=>{const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type='sine';o.frequency.value=[880,1175,1480][i];g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.35,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.3);o.connect(g);g.connect(c.destination);o.start(s);o.stop(s+.32)});try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function regSW(){if(swr||!navigator.serviceWorker)return;navigator.serviceWorker.register('push-sw.js').then(r=>{swr=r}).catch(()=>{})}
if(window.Notification&&Notification.permission=='granted')regSW();
function alertA(t,m){beep();T(t+' — '+m);try{if(document.hidden&&window.Notification&&Notification.permission=='granted'&&swr)swr.showNotification(t,{body:m,tag:'rsh',renotify:true,vibrate:[200,100,200]})}catch(e){}}
/* ===== إشعار الموبايل عن طريق ntfy (شغّال والتطبيق مقفول) ===== */
function pub(title,message){const u='https://ntfy.sh/'+TOPIC+'/publish?priority=4&tags=bell&click='+encodeURIComponent(SITE)+'&title='+encodeURIComponent(title)+'&message='+encodeURIComponent(message);
 return fetch(u,{mode:'no-cors',keepalive:true}).then(()=>true).catch(()=>{try{return navigator.sendBeacon?navigator.sendBeacon(u):false}catch(e){return false}})}
const RL={doctor:['🩺','دكتور'],pharmacy:['💊','صيدلية'],lab:['🧬','معمل تحاليل'],patient:['🙂','مريض']};
let U=null,isA=false,P=[],C=[],PT={},seenP=null,seenC=null,started=false;
const lbl=x=>{if(x.role=='lab'){const t=PT[x.id];if(t=='xr')return['🩻','مركز أشعة'];if(t=='hs')return['🏥','مستشفى']}return RL[x.role]||['👤',x.role||'']};
onAuthStateChanged(auth,u=>{U=u;isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);if(isA)startAdmin();else if(u){selfNotify(u);watchChat(u)}});
async function selfNotify(u){const k='nt_reg_'+u.uid;if(ls(k))return;try{const s=await getDoc(doc(db,'users',u.uid));if(!s.exists())return;const d=s.data();
 if(Date.now()-(d.at||0)>10*60000){ls(k,'1');return}
 let t=null;if(d.role=='lab'){const p=await getDoc(doc(db,'places',u.uid));t=p.exists()?p.data().type:null}
 const x={id:u.uid,role:d.role};PT[u.uid]=t;const L=lbl(x),pend=d.status=='pending';
 const ok=await pub(pend?'طلب انضمام جديد':'مريض جديد',L[0]+' '+L[1]+': '+(d.name||'')+(pend?'\nمستني موافقتك':''));if(ok)ls(k,'1')}catch(e){}}
function watchChat(u){onSnapshot(query(collection(db,'chats',u.uid,'msgs'),where('from','==','user')),s=>{s.docChanges().forEach(async ch=>{if(ch.type!='added')return;const m=ch.doc.data(),id=ch.doc.id;let seen=[];try{seen=JSON.parse(ls('nt_msgs')||'[]')}catch(e){}
 if(seen.includes(id))return;const t=ts(m.at);if(t&&Date.now()-t>120000)return;seen.push(id);ls('nt_msgs',JSON.stringify(seen.slice(-60)));
 let nm='مستخدم';try{const d=await getDoc(doc(db,'users',u.uid));if(d.exists())nm=d.data().name||nm}catch(e){}
 pub('رسالة جديدة من '+nm,String(m.text||'').slice(0,160))})},()=>{})}
/* ===== للمدير: عدادات وصوت وقايمة الإشعارات ===== */
const unread=c=>c.ua===true||Number(c.ua)>0;
let SEEN={p:[],c:{}};try{const x=JSON.parse(ls('nt_seen')||'{}');SEEN={p:x.p||[],c:x.c||{}}}catch(e){}
const newP=()=>P.filter(x=>!SEEN.p.includes(x.id)),newC=()=>C.filter(c=>ts(c.at)>(SEEN.c[c.id]||0));
function markSeen(){SEEN.p=P.map(x=>x.id);C.forEach(c=>{SEEN.c[c.id]=ts(c.at)});ls('nt_seen',JSON.stringify(SEEN));paint()}
function startAdmin(){if(started)return;started=true;
 onSnapshot(collection(db,'places'),s=>{PT={};s.docs.forEach(d=>PT[d.id]=d.data().type);paint()},()=>{});
 onSnapshot(query(collection(db,'users'),where('status','==','pending')),s=>{P=s.docs.map(d=>({id:d.id,...d.data()}));
  if(seenP===null)seenP=new Set(P.map(x=>x.id));else P.forEach(x=>{if(!seenP.has(x.id)){seenP.add(x.id);const L=lbl(x);alertA('طلب انضمام جديد',L[0]+' '+L[1]+': '+(x.name||''))}});paint()},()=>{});
 onSnapshot(collection(db,'chats'),s=>{C=s.docs.map(d=>({id:d.id,...d.data()})).filter(unread);const cur={};C.forEach(c=>cur[c.id]=ts(c.at));
  if(seenC===null)seenC=cur;else{C.forEach(c=>{if(cur[c.id]>(seenC[c.id]||0))alertA('رسالة جديدة من '+(c.name||'مستخدم'),c.last||'')});seenC=Object.assign({},seenC,cur)}paint()},()=>{})}
function paint(){if(!isA)return;const k=newP().length+newC().length;try{k?(navigator.setAppBadge&&navigator.setAppBadge(k)):(navigator.clearAppBadge&&navigator.clearAppBadge())}catch(e){}
 const set=el=>{if(!el)return;let b=el.querySelector(':scope>.nbd');if(!k){b&&b.remove();return}if(!b){b=document.createElement('i');b.className='nbd';el.appendChild(b)}const t=n(k);if(b.textContent!==t)b.textContent=t};
 set(document.querySelector('.bell'));set(document.querySelector('#nv button:last-child'))}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;paint()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bell');if(b&&isA){e.preventDefault();e.stopPropagation();sheet()}},true);
function sheet(){const o=$('ntm');if(o)o.remove();const m=document.createElement('div');m.id='ntm';m.className='mdb';m.style.zIndex='60';m.onclick=()=>m.remove();
 const np=new Set(newP().map(x=>x.id)),nc=new Set(newC().map(x=>x.id));
 const pr=P.map(x=>{const L=lbl(x);return `<div class="bk"><div class="r"><b>${L[0]} ${esc(x.name||'')}</b>${np.has(x.id)?'<span class="sb r">جديد</span>':''}</div><div class="sub">${L[1]} · مستني موافقتك</div><div class="acts"><button class="sm" onclick="NT.go()">راجع الطلب ←</button></div></div>`}).join('');
 const cr=C.map(c=>`<div class="bk"><div class="r"><b>💬 ${esc(c.name||'مستخدم')}</b>${nc.has(c.id)?'<span class="sb r">جديدة</span>':''}</div><div class="sub">${esc(c.last||'')}</div><div class="acts"><button class="sm" onclick="NT.chat()">افتح المحادثة ←</button></div></div>`).join('');
 m.innerHTML=`<div class="mds" style="max-height:88vh;overflow:auto" onclick="event.stopPropagation()"><h3>🔔 الإشعارات</h3>${!P.length&&!C.length?'<p class="sub">مفيش إشعارات جديدة.</p>':''}${P.length?`<p><b>طلبات انضمام (${n(P.length)})</b></p>${pr}`:''}${C.length?`<p><b>رسائل جديدة (${n(C.length)})</b></p>${cr}`:''}<button class="btn ghost" onclick="NT.test()">ابعت إشعار تجريبي للموبايل</button><button class="btn" onclick="document.getElementById('ntm').remove()">إغلاق</button></div>`;document.body.appendChild(m);markSeen()}
/* ===== شاشة الصلاحيات (مرة واحدة) ===== */
const row=(k,i,t,s)=>`<div class="pi"><span class="mth">${i}</span><div class="x"><b>${t}</b><br><small>${s}</small></div><button class="bt pp" id="np_${k}" onclick="NT.ask('${k}')">تفعيل</button></div>`;
function perm(){const m=document.createElement('div');m.id='ntp';m.className='mdb';m.style.zIndex='61';
 m.innerHTML=`<div class="mds" onclick="event.stopPropagation()"><h3>عشان التطبيق يشتغل صح</h3><p class="sub">فعّل الصلاحيات دي مرة واحدة:</p>${row('n','🔔','الإشعارات','تنبيهات الحجز والرسائل')}${row('l','📍','الموقع','نرشحلك الأقرب ليك')}${row('c','📷','الكاميرا والصور','عشان ترفع صورة الدواء أو الروشتة')}<button class="btn" onclick="NT.done()">تمام</button><button class="btn ghost" onclick="NT.done()">لاحقاً</button></div>`;document.body.appendChild(m);
 if(window.Notification&&Notification.permission=='granted')mark('n','granted');
 try{navigator.permissions&&['geolocation','camera'].forEach((p,i)=>navigator.permissions.query({name:p}).then(r=>{if(r.state=='granted')mark(i?'c':'l','granted')}).catch(()=>{}))}catch(e){}}
function mark(k,st){const b=$('np_'+k);if(!b)return;if(st=='granted'){b.textContent='✓ مفعّل';b.className='bt ok';b.disabled=true}else{b.textContent='اتمنع';b.className='bt no'}}
const pt=setInterval(()=>{if(ls('nt_perm'))return clearInterval(pt);const W=window.S;if(!W||W.view!='home'||$('ntp'))return;const g=$('gate');if(g&&getComputedStyle(g).display!='none')return;perm()},1500);
window.NT={go:()=>{const o=$('ntm');if(o)o.remove();window.go&&go('dash')},chat:()=>{const o=$('ntm');if(o)o.remove();window.openChat&&openChat()},
 test:async()=>{const ok=await pub('تجربة 🔔','لو ظهرت دي يبقى إشعارات الموبايل شغالة ✓');T(ok?'اتبعت. لو ما جاش إشعار على ntfy خلال ثواني، قولي':'مقدرتش أبعت. اتأكد من النت.')},
 ask:k=>{if(k=='n'){if(!window.Notification){mark('n','denied');return}Notification.requestPermission().then(r=>{mark('n',r);if(r=='granted')regSW()})}
  else if(k=='l'){if(!navigator.geolocation){mark('l','denied');return}navigator.geolocation.getCurrentPosition(p=>{ls('nt_loc',JSON.stringify({lat:p.coords.latitude,lng:p.coords.longitude,t:Date.now()}));mark('l','granted')},()=>mark('l','denied'),{timeout:12000})}
  else{if(!navigator.mediaDevices){mark('c','denied');return}navigator.mediaDevices.getUserMedia({video:true}).then(s=>{s.getTracks().forEach(t=>t.stop());mark('c','granted')}).catch(()=>mark('c','denied'))}},
 done:()=>{ls('nt_perm','1');const o=$('ntp');if(o)o.remove()}};
