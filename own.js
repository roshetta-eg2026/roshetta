import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,setDoc,updateDoc,deleteField,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app),ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const hh=h=>h>=24?'١٢ منتصف الليل':n(h%12||12)+':٠٠ '+(h<12?'ص':'م');
const DN=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],DGN=[6,0,1,2,3,4,5];
let U=null,isA=false,PL={};
onAuthStateChanged(auth,u=>{U=u;isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);patch()});
onSnapshot(collection(db,'places'),s=>{PL={};s.docs.forEach(d=>PL[d.id]={id:d.id,...d.data()});if(HP)draw();patch()},()=>{});
const css=document.createElement('style');css.textContent=`#hop{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:36;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}`;document.head.appendChild(css);
/* ===== لوحة المستشفى (للمالك والإدارة) ===== */
let HP=null,hu=null;
const ICONS=['🩺','🚑','👶','🤰','🔪','🦴','👁️','🦷','❤️','🧪','🩻','💧','🧴','🏥','👂','💉'];
function open(pid){const p=PL[pid];if(!p)return;HP={id:pid,D:{}};let ov=$('hop');if(!ov){ov=document.createElement('div');ov.id='hop';document.body.appendChild(ov)}
 ov.style.display='block';ov.scrollTop=0;
 ov.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="HO.close()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">${esc(p.name)}</b><br><span style="font-size:13px;opacity:.9">لوحة المستشفى · ${esc(p.village||'')}</span></div></div></div><div id="ho_b"></div></div>`;
 hu&&hu();hu=onSnapshot(doc(db,'places',pid,'meds','dept'),s=>{HP.D=s.exists()?(s.data().m||{}):{};draw()},()=>{});draw()}
function close(){const ov=$('hop');if(ov){ov.style.display='none';ov.innerHTML=''}hu&&hu();hu=null;HP=null}
const ref=()=>doc(db,'places',HP.id,'meds','dept');
function draw(){const b=$('ho_b');if(!b||!HP)return;const p=PL[HP.id]||{},D=Object.entries(HP.D).map(([id,v])=>({id,...v})),dc=D.reduce((a,x)=>a+(x.docs||[]).length,0);
 const f=HP.f||{o:!!p.open24,a:p.from!=null?p.from:8,z:p.to!=null?p.to:14,x:p.off!=null?p.off:''};
 const hs=(sel)=>[...Array(25).keys()].map(i=>`<option value="${i}"${i==sel?' selected':''}>${hh(i)}</option>`).join('');
 b.innerHTML=`<div class="kpi3" style="padding:14px 14px 0"><div class="kp3"><b>${n(D.length)}</b><small>الأقسام</small></div><div class="kp3"><b>${n(dc)}</b><small>الدكاترة</small></div><div class="kp3"><b>${f.o?'٢٤ ساعة':hh(f.a)}</b><small>${f.o?'طوارئ':'بيفتح'}</small></div></div>
 <div class="cdp"><h5>مواعيد العمل</h5><label class="chk"><input type="checkbox" id="ho_24" style="width:auto" ${f.o?'checked':''} onchange="HO.t24()"> مفتوحة ٢٤ ساعة</label>${f.o?'':`<div style="display:flex;gap:10px"><div style="flex:1"><label>من</label><select id="ho_a">${hs(f.a)}</select></div><div style="flex:1"><label>إلى</label><select id="ho_z">${hs(f.z)}</select></div></div>`}<label>يوم الأجازة الأسبوعي</label><select id="ho_x"><option value="">من غير أجازة</option>${DGN.map((g,i)=>`<option value="${g}"${String(f.x)==String(g)?' selected':''}>${DN[i]}</option>`).join('')}</select><button class="pbtn" onclick="HO.save()">حفظ المواعيد</button></div>
 <div class="cdp"><h5>إضافة قسم</h5><label>اسم القسم</label><input id="ho_dn" placeholder="مثال: الباطنة"><label>الأيقونة</label><select id="ho_di">${ICONS.map(i=>`<option>${i}</option>`).join('')}</select><button class="pbtn" onclick="HO.addD()">إضافة القسم</button></div>
 ${D.map(d=>`<div class="cdp"><h5><span>${d.i||'🩺'} ${esc(d.n)}</span><button class="bt no" onclick="HO.delD('${d.id}')">حذف القسم</button></h5>${(d.docs||[]).map((x,i)=>`<div class="li"><div class="a">👨‍⚕️</div><div class="x"><b>${esc(x.n)}</b><br><small>${esc(x.d||'')}</small></div><button class="bt no" onclick="HO.delR('${d.id}',${i})">🗑</button></div>`).join('')||'<p style="color:#6E67A0;margin:0 0 6px">مفيش دكاترة في القسم ده.</p>'}<label>اسم الدكتور</label><input id="ho_n_${d.id}" placeholder="مثال: أحمد حسن"><label>مواعيده</label><input id="ho_s_${d.id}" placeholder="مثال: السبت والاثنين والأربعاء"><button class="pbtn" onclick="HO.addR('${d.id}')">إضافة دكتور</button></div>`).join('')||'<div class="cdp"><p style="margin:0;color:#6E67A0">لسه مفيش أقسام. ضيف أول قسم من فوق.</p></div>'}<div style="height:20px"></div>`}
function fv(){const g=i=>($(i)||{}).value;return{o:!!($('ho_24')&&$('ho_24').checked),a:+g('ho_a')||0,z:+(g('ho_z')==null?14:g('ho_z')),x:g('ho_x')}}
async function w(fn,ok){try{await fn();if(ok)T(ok)}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
window.HO={open,close,t24:()=>{const f=fv();const p=PL[HP.id]||{};HP.f={o:f.o,a:$('ho_a')?f.a:(p.from!=null?p.from:8),z:$('ho_z')?f.z:(p.to!=null?p.to:14),x:f.x};draw()},
 save:()=>{const f=fv(),p=PL[HP.id]||{},a=$('ho_a')?f.a:(p.from!=null?p.from:8),z=$('ho_z')?f.z:(p.to!=null?p.to:14);if(!f.o&&z<=a){T('وقت القفل لازم يكون بعد الفتح');return}
  w(()=>updateDoc(doc(db,'places',HP.id),{open24:f.o,from:a,to:z,off:f.x===''?deleteField():+f.x}),'اتحفظت المواعيد ✓').then(()=>{if(HP)HP.f=null})},
 addD:()=>{const nm=$('ho_dn').value.trim();if(nm.length<2){T('اكتب اسم القسم');return}w(async()=>{await setDoc(ref(),{m:{['u'+Date.now().toString(36)]:{n:nm.slice(0,60),i:$('ho_di').value,docs:[]}}},{merge:true});$('ho_dn').value=''},'اتضاف القسم ✓')},
 delD:id=>{if(!confirm('تحذف القسم بدكاترته؟'))return;w(()=>setDoc(ref(),{m:{[id]:deleteField()}},{merge:true}))},
 addR:id=>{const nm=$('ho_n_'+id).value.trim(),d=$('ho_s_'+id).value.trim();if(nm.length<2){T('اكتب اسم الدكتور');return}const cur=((HP.D[id]||{}).docs||[]).slice();cur.push({n:/^د[\s.]/.test(nm)?nm:'د. '+nm,d:d.slice(0,80)});w(()=>setDoc(ref(),{m:{[id]:{docs:cur}}},{merge:true}),'اتضاف الدكتور ✓')},
 delR:(id,i)=>{const cur=((HP.D[id]||{}).docs||[]).slice();cur.splice(i,1);w(()=>setDoc(ref(),{m:{[id]:{docs:cur}}},{merge:true}))}};
/* ===== ربط اللوحات في صفحة المالك والإدارة ===== */
let pq=0;function patch(){if(pq)return;pq=requestAnimationFrame(()=>{pq=0;run()})}
new MutationObserver(patch).observe(document.body,{childList:true,subtree:true});
function run(){const px=$('px');if(!px)return;
 const bz=px.querySelector('#bz');if(bz&&bz.dataset.m&&!bz.dataset.o&&U){const p=PL[U.uid];if(p&&(p.type=='xr'||p.type=='hs')){bz.dataset.o='1';const hs=p.type=='hs';
  bz.innerHTML=`<div class="cdp"><h5>${hs?'لوحة المستشفى':'لوحة مركز الأشعة'}</h5><p>${hs?'عدّل مواعيدك وأقسامك ودكاترتك اللي بتظهر للمرضى.':'شوف حجوزاتك وإحصائياتك، وعدّل قايمة الأشعة وأسعارها.'}</p><button class="pbtn" onclick="${hs?`HO.open('${U.uid}')`:`BZ.openP('${U.uid}')`}">افتح اللوحة</button></div>`}}
 const root=px.querySelector('.pn');if(!root)return;
 if(U&&PL[U.uid]&&(PL[U.uid].type=='xr'||PL[U.uid].type=='hs')){root.querySelectorAll('.ph2 span').forEach(s=>{const t=s.textContent;if(/^معمل تحاليل ·/.test(t)&&!s.dataset.r){s.dataset.r='1';s.textContent=t.replace('معمل تحاليل',PL[U.uid].type=='hs'?'مستشفى':'مركز أشعة')}})}
 if(!isA)return;
 root.querySelectorAll('.li .x small').forEach(s=>{const t=s.textContent;if(s.dataset.r)return;let m=null;if(/^معمل تحاليل · مركز أشعة/.test(t))m=['مركز أشعة','🩻'];else if(/^معمل تحاليل · مستشفى/.test(t))m=['مستشفى','🏥'];if(m){s.dataset.r='1';s.textContent=t.replace(/^معمل تحاليل · (مركز أشعة|مستشفى)/,m[0]);const a=s.closest('.li').querySelector('.a');if(a)a.textContent=m[1]}});
 if(root.querySelector('.t4')&&!root.querySelector('#ho_adm')){const H=Object.values(PL).filter(p=>p.type=='hs');if(!H.length)return;const box=document.createElement('div');box.id='ho_adm';box.className='cdp';
  box.innerHTML=`<h5>🏥 المستشفيات والوحدات الصحية</h5>${H.map(p=>`<div class="li"><div class="a">🏥</div><div class="x"><b>${esc(p.name)}</b><br><small>${esc(p.village||'')}${p.open24?' · ٢٤ ساعة':''}</small></div><button class="bt pp" onclick="HO.open('${p.id}')">إدارة</button></div>`).join('')}`;
  const anchor=root.querySelector('#bza')||root.querySelector('.t4');anchor.parentNode.insertBefore(box,anchor.nextSibling||null)}}
