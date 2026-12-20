import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,getDocs,updateDoc,writeBatch,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const TOPIC='roshetta-adm-lepywkka29pyow',SITE='https://roshetta-eg2026.github.io/roshetta/';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const tmn=m=>{const h=Math.floor(m/60),mi=m%60;return n(h%12||12)+':'+(mi<10?'٠':'')+n(mi)+' '+(h<12?'ص':'م')};
const css=document.createElement('style');css.textContent=`#tmp{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:36;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}
.tm-av{width:42px;height:42px;border-radius:50%;object-fit:cover;background:var(--tint);flex:none}
.tm-t{min-width:62px;text-align:center;font-weight:700;color:#5B3FD0}`;document.head.appendChild(css);
let AC=null;function beep(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();[0,.17,.34].forEach((t,i)=>{const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type='sine';o.frequency.value=[880,1175,1480][i];g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(.35,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+.3);o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+.32)});navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function pub(title,message){const u='https://ntfy.sh/'+TOPIC+'/publish?priority=4&tags=bell&click='+encodeURIComponent(SITE)+'&title='+encodeURIComponent(title)+'&message='+encodeURIComponent(message);return fetch(u,{mode:'no-cors',keepalive:true}).then(()=>true).catch(()=>false)}
let U=null,isDoc=false,STF=[],ME=null,un1=null,un2=null,first=true,seen=new Set();
onAuthStateChanged(auth,async u=>{U=u;isDoc=false;ME=null;STF=[];un1&&un1();un2&&un2();first=true;seen=new Set();if(!u||u.email){run();return}
 try{const d=await getDoc(doc(db,'doctors',u.uid));if(d.exists()){isDoc=true;un1=onSnapshot(query(collection(db,'staff'),where('doctorId','==',u.uid)),s=>{STF=s.docs.map(x=>({id:x.id,...x.data()}));
  STF.forEach(x=>{if(x.status=='pending'&&!first&&!seen.has(x.id)){beep();T('طلب تمرجي جديد: '+x.name)}seen.add(x.id)});first=false;run()},()=>{})}}catch(e){}
 un2=onSnapshot(doc(db,'staff',u.uid),s=>{ME=s.exists()?{id:s.id,...s.data()}:null;run()},()=>{});run()});
/* ===== تسجيل التمرجي (من شاشة اختيار النوع) ===== */
let R={thumb:'',doc:null},DL=[];
function injectGate(){const g=$('gate');if(!g||getComputedStyle(g).display=='none')return;const pad=g.querySelector('[data-reg] .pad');if(!pad||pad.querySelector('#tm_b')||!pad.querySelector('.role'))return;
 const b=document.createElement('button');b.className='role';b.id='tm_b';b.innerHTML='<span>🗂️</span><b>تمرجي</b>';b.onclick=()=>TM.reg();pad.insertBefore(b,pad.querySelector('.btn.ghost'))}
async function proc(f,size,q){const img=new Image();img.src=URL.createObjectURL(f);await img.decode();const c=document.createElement('canvas');c.width=c.height=size;const s=Math.max(size/img.width,size/img.height),w=img.width*s,h=img.height*s;c.getContext('2d').drawImage(img,(size-w)/2,(size-h)/2,w,h);return c.toDataURL('image/jpeg',q)}
const er=t=>{const e=$('tm_e');if(e)e.textContent=t};
function dl(q){const l=$('tm_l');if(!l)return;const s=(q||'').trim();const L=DL.filter(d=>!s||(d.name+' '+(d.spec||'')+' '+(d.village||'')).includes(s));
 l.innerHTML=L.map(d=>`<div class="pi" style="cursor:pointer" onclick="TM.pick('${d.id}')"><div class="x"><b>${esc(d.name)}</b><br><small>${esc(d.spec||'')} · ${esc(d.village||'')}</small></div>${R.doc&&R.doc.id==d.id?'<span class="sb g">✓ مختار</span>':''}</div>`).join('')||'<p class="sub">مفيش نتايج.</p>'}
window.TM={reg:async()=>{R={thumb:'',doc:null};const g=$('gate');
  g.innerHTML=`<div class="in" data-reg="1"><button class="back" onclick="RG.back()">› رجوع</button><header style="padding-top:0"><div class="logo">🗂️ تسجيل تمرجي</div><p class="sub">الدكتور هو اللي بيوافق على طلبك.</p></header><div class="pad"><label>صورتك (إجباري)</label><div class="rg-ph"><div class="rg-av" id="tm_av">؟</div><div><button class="bt2" type="button" onclick="document.getElementById('tm_f').click()">ارفع صورة</button><input id="tm_f" type="file" accept="image/*" style="display:none" onchange="TM.file(this)"></div></div><label for="tm_n">اسمك</label><input id="tm_n"><label for="tm_p">رقم الموبايل</label><input id="tm_p" type="tel" inputmode="tel"><label>الدكتور اللي بتشتغل عنده</label><input id="tm_q" placeholder="ابحث باسم الدكتور" oninput="TM.q(this.value)" autocomplete="off"><div id="tm_l" style="max-height:230px;overflow:auto;margin-top:6px"><p class="sub">بنحمّل...</p></div><button class="btn" onclick="TM.send()">ابعت الطلب</button><p class="err" id="tm_e"></p></div></div>`;
  try{DL=(await getDocs(query(collection(db,'doctors'),where('active','==',true)))).docs.map(d=>({id:d.id,name:d.data().name||'',spec:d.data().spec,village:d.data().village})).sort((a,b)=>a.name>b.name?1:-1)}catch(e){DL=[]}dl('')},
 q:v=>dl(v),pick:id=>{R.doc=DL.find(d=>d.id==id)||null;dl($('tm_q')?$('tm_q').value:'')},
 file:async i=>{const f=i.files&&i.files[0];if(!f)return;try{R.thumb=await proc(f,200,.7);const a=$('tm_av');a.style.backgroundImage='url('+R.thumb+')';a.style.backgroundSize='cover';a.textContent=''}catch(e){er('الصورة دي مش شغالة. جرّب صورة تانية.')}},
 send:async()=>{const nm=($('tm_n').value||'').trim(),ph=($('tm_p').value||'').trim().replace(/[\s-]/g,''),u=auth.currentUser;
  if(!R.thumb){er('رفع الصورة إجباري.');return}if(nm.length<2){er('اكتب اسمك.');return}if(!/^\d{8,15}$/.test(ph)){er('اكتب رقم موبايل صحيح.');return}if(!R.doc){er('اختار الدكتور اللي بتشتغل عنده.');return}if(!u||u.email){er('استنى ثانية وجرّب تاني.');return}
  try{er('بنبعت...');const b=writeBatch(db),at=Date.now();
   b.set(doc(db,'users',u.uid),{role:'patient',name:nm,phone:ph,status:'active',at});
   b.set(doc(db,'staff',u.uid),{name:nm,phone:ph,doctorId:R.doc.id,doctorName:R.doc.name,img:R.thumb,status:'pending',at});
   b.set(doc(db,'photos',u.uid),{data:R.thumb});await b.commit();
   pub('طلب تمرجي جديد','🗂️ '+nm+' — عند '+R.doc.name);T('اتبعت طلبك للدكتور ✓');setTimeout(()=>location.reload(),700)}catch(e){er('حصلت مشكلة ('+(e.code||'')+'). جرّب تاني.')}},
 set:async(id,st)=>{if(st=='rejected'&&!confirm('متأكد؟'))return;try{await updateDoc(doc(db,'staff',id),{status:st});T(st=='active'?'اتفعّل التمرجي ✓':'اتحدّث')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}},
 open:()=>openP(),close:()=>closeP(),day:i=>{const d=new Date();d.setDate(d.getDate()+i);TD=key(d);const x=$('tm_d');if(x)x.value=TD;listen()},dt:v=>{if(v){TD=v;listen()}}};
/* ===== كارت الدكتور (طلبات التمرجية) وكارت التمرجي ===== */
const SLB={pending:'مستني موافقتك',active:'شغّال',rejected:'موقوف'};
function docCard(){const pend=STF.filter(s=>s.status=='pending').length;
 return `<h5>👥 فريق العيادة (التمرجية) ${pend?`<span class="sb r">${n(pend)} جديد</span>`:''}</h5>`+(STF.length?STF.map(s=>`<div class="li"><img class="tm-av" src="${s.img||''}" alt=""><div class="x"><b>${esc(s.name)}</b><br><small>${esc(s.phone)} · ${SLB[s.status]||s.status}</small></div>${s.status=='pending'?`<button class="bt ok" onclick="TM.set('${s.id}','active')">قبول</button><button class="bt no" onclick="TM.set('${s.id}','rejected')">رفض</button>`:s.status=='active'?`<button class="bt no" onclick="TM.set('${s.id}','rejected')">إيقاف</button>`:`<button class="bt ok" onclick="TM.set('${s.id}','active')">تفعيل</button>`}</div>`).join(''):'<p style="color:#6E67A0;margin:0">لسه محدش سجّل تمرجي عندك. التمرجي بيسجّل من شاشة البداية ويختارك من القايمة.</p>')}
function stfCard(){const m=ME;if(m.status=='pending')return `<h5>🗂️ طلبك كتمرجي</h5><p style="margin:0">مستني موافقة ${esc(m.doctorName)}.</p>`;
 if(m.status=='rejected')return `<h5>🗂️ طلبك كتمرجي</h5><p style="margin:0">الدكتور رفض الطلب أو أوقفه.</p>`;
 return `<h5>🗂️ لوحة التمرجي</h5><p style="margin:0 0 6px">إنت التمرجي عند ${esc(m.doctorName)}.</p><button class="pbtn" onclick="TM.open()">افتح حجوزات العيادة</button>`}
function run(){const px=$('px');if(!px)return;const root=px.querySelector('.pn');if(!root)return;const hd=root.querySelector('.ph2');if(!hd)return;let c=$('tm_card');
 const h=isDoc?docCard():ME?stfCard():'';if(!h){if(c)c.remove();return}
 if(!c){c=document.createElement('div');c.id='tm_card';c.className='cdp';hd.insertAdjacentElement('afterend',c)}if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;injectGate();run()})}).observe(document.body,{childList:true,subtree:true});
/* ===== شاشة التمرجي: حجوزات اليوم ===== */
let TD=key(new Date()),BK=[],ub=null;
function openP(){if(!ME||ME.status!='active')return;TD=key(new Date());let ov=$('tmp');if(!ov){ov=document.createElement('div');ov.id='tmp';document.body.appendChild(ov)}ov.style.display='block';ov.scrollTop=0;
 ov.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="TM.close()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">حجوزات ${esc(ME.doctorName)}</b><br><span style="font-size:13px;opacity:.9">التمرجي: ${esc(ME.name)}</span></div></div></div><div class="cdp"><div class="sc" style="margin-bottom:10px"><button class="pill2" onclick="TM.day(0)">اليوم</button><button class="pill2" onclick="TM.day(1)">بكره</button></div><input type="date" id="tm_d" value="${TD}" onchange="TM.dt(this.value)"></div><div class="cdp"><h5>الحجوزات <span id="tm_c" style="font-size:13px;color:#6E67A0"></span></h5><div id="tm_r"><p class="sub">بنحمّل...</p></div></div></div>`;listen()}
function closeP(){const ov=$('tmp');if(ov){ov.style.display='none';ov.innerHTML=''}ub&&ub();ub=null}
function listen(){ub&&ub();if(!ME)return;ub=onSnapshot(query(collection(db,'bookings'),where('doctorId','==',ME.doctorId),where('date','==',TD)),s=>{BK=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.min-b.min);rows()},e=>rows(e))}
function rows(e){const r=$('tm_r');if(!r)return;const c=$('tm_c');
 if(e){r.innerHTML='<p style="color:#C2335A;margin:0">مفيش صلاحية لعرض الحجوزات. اتأكد إن الدكتور وافق، وإن القواعد اتحدّثت.</p>';return}
 if(c)c.textContent=n(BK.length)+' حجز';
 r.innerHTML=BK.map(b=>`<div class="li"><div class="tm-t">${tmn(b.min)}</div><div class="x"><b>${esc(b.name)}</b><br><small>${esc(b.phone)} · ${b.pay=='vcash'?'فودافون كاش'+(b.ref?' ('+esc(b.ref)+')':''):'هيدفع في العيادة'}</small></div><a class="bt ok" style="text-decoration:none" href="tel:${esc(b.phone)}">📞</a></div>`).join('')||'<p style="color:#6E67A0;margin:0">مفيش حجوزات في اليوم ده.</p>'}
