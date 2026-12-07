import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged,signInAnonymously,signInWithEmailAndPassword,signOut}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc as fd,getDoc,setDoc,updateDoc,getDocs,query,where,onSnapshot,writeBatch}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app),ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const tm=m=>{const h=Math.floor(m/60),mi=m%60;return n(h%12||12)+':'+(mi<10?'٠':'')+n(mi)+' '+(h<12?'ص':'م')};
const VIL=['بني مزار','بني علي','حلوة','الخواجة','أبشاق'],SPECS=['باطنة','أطفال','عظام','نساء وتوليد','أنف وأذن وحنجرة','عيون','أسنان','جلدية','مسالك بولية'];
const ROLES={patient:['مريض','🙂'],doctor:['دكتور','🩺'],pharmacy:['صيدلية','💊'],lab:['معمل تحاليل','🔬']};
const COL={doctor:'#0B5D5B',pharmacy:'#1E8E4E',lab:'#2B93D1',admin:'#5B3FD0'};
const DAYS=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'],DG=[6,0,1,2,3,4,5];
const ST={active:['مفعّل','#1E8E4E'],pending:['مستني الموافقة','#B4541A'],suspended:['موقوف','#B4541A'],rejected:['مرفوض','#B4541A']};
let X={me:null,admin:false,ent:null,tid:null,tab:'req',sub:'doctor',BK:[],U:[],D:[],P:[],AB:[],step:0,role:null,open:false,gs:0,off:null,photo:'',ok:0};
let unE=null,unB=null,unA=[];
const css=document.createElement('style');css.textContent=`#gate{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;display:none}#px{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:5;background:var(--bg);overflow:auto;display:none}nav{z-index:6}.in{max-width:480px;margin:0 auto;padding-bottom:24px}.role{display:flex;align-items:center;gap:14px;width:100%;padding:18px;margin:10px 0;border:1px solid var(--line);border-radius:18px;background:var(--card);font:inherit;font-size:18px;color:var(--ink);cursor:pointer}.role span{font-size:34px}.hd2{padding:22px 18px 28px;color:#fff;border-radius:0 0 28px 28px;display:flex;gap:12px;align-items:center}.hd2 img,.av2{width:56px;height:56px;border-radius:16px;background:#ffffff33;object-fit:cover;display:grid;place-items:center;font-size:28px;flex:none}.kp{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 18px;margin-top:-14px}.kc{background:var(--card);border-radius:16px;padding:12px;box-shadow:0 2px 10px rgba(0,0,0,.06)}.kc b{display:block;font-size:22px}.kc span{font-size:12px;color:var(--mute)}.cd{background:var(--card);border-radius:18px;padding:14px;margin:12px 18px}.cd h5{margin:0 0 10px;font-size:15px}.bs{display:flex;align-items:flex-end;gap:6px;height:120px}.bc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;font-size:10px;color:var(--mute)}.bc b{font-size:10px;color:var(--ink)}.bc i{width:100%;border-radius:6px 6px 0 0;background:var(--c)}.dn{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;flex:none}.dn>div{width:72px;height:72px;border-radius:50%;background:var(--card);display:grid;place-items:center;text-align:center;font-weight:700;line-height:1.2;font-size:18px}.tabs{display:flex;gap:8px;overflow-x:auto;padding:12px 18px 0}.stt{font-size:12px;font-weight:700}.chk{display:flex;gap:8px;align-items:center}`;document.head.appendChild(css);
const gate=document.createElement('div');gate.id='gate';document.body.appendChild(gate);
const px=document.createElement('div');px.id='px';document.body.appendChild(px);
function T(t){window.toast&&window.toast(t)}
function dm(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const bars=(a,L,c)=>{const m=Math.max(...a,1);return `<div class="bs" style="--c:${c}">${a.map((v,i)=>`<div class="bc"><b>${n(v)}</b><i style="height:${Math.max(4,v/m*80)}px"></i>${L[i]}</div>`).join('')}</div>`};
const donut=p=>`<div class="dn" style="background:conic-gradient(#1E8E4E 0 ${p[0]}%,#B4541A ${p[0]}% ${p[0]+p[1]}%,#2B93D1 ${p[0]+p[1]}% 100%)"><div>${n(p[3])}<br><small style="font-size:11px">حجز</small></div></div>`;
const kc=(l,v)=>`<div class="kc"><span>${l}</span><b>${v}</b></div>`;
const stl=s=>{const t=ST[s]||['',''];return `<span class="stt" style="color:${t[1]}">${t[0]}</span>`};
const hrs=(id,v)=>`<select id="${id}">${[...Array(25).keys()].map(i=>`<option value="${i}"${i==v?' selected':''}>${n(i)}:٠٠</option>`).join('')}</select>`;
async function shrink(f,W,H){const img=new Image();img.src=URL.createObjectURL(f);await img.decode();const c=document.createElement('canvas');c.width=W;c.height=H;const s=Math.max(W/img.width,H/img.height),w=img.width*s,h=img.height*s;c.getContext('2d').drawImage(img,(W-w)/2,(H-h)/2,w,h);return c.toDataURL('image/jpeg',.7)}

/* التسجيل */
function fields(r){let h=`<label for="g_n">${r=='doctor'?'اسم الدكتور':r=='patient'?'الاسم':'اسم '+(r=='lab'?'المعمل':'الصيدلية')}</label><input id="g_n"><label for="g_p">رقم الموبايل</label><input id="g_p" type="tel" inputmode="tel">`;
 if(r!='patient'){if(r=='doctor')h+=`<label for="g_s">التخصص</label><select id="g_s">${SPECS.map(s=>`<option>${s}</option>`).join('')}</select><label for="g_k">الدرجة</label><select id="g_k"><option>أخصائي</option><option>استشاري</option></select><label for="g_f">سعر الكشف (جنيه)</label><input id="g_f" type="number" inputmode="numeric">`;
 h+=`<label for="g_v">المنطقة</label><select id="g_v">${VIL.map(s=>`<option>${s}</option>`).join('')}</select><label for="g_a">العنوان (الشارع وبجوار إيه)</label><input id="g_a">${r=='pharmacy'?'<label class="chk"><input id="g_o" type="checkbox" style="width:auto"> مفتوحة ٢٤ ساعة</label>':''}<label for="g_l">رقم الترخيص (تجريبي، اكتب أي حاجة)</label><input id="g_l"><label for="g_ph">الصورة أو الشعار (اختياري)</label><input id="g_ph" type="file" accept="image/*">`}
 return h}
function gateR(){gate.style.display='block';let h='';
 if(X.me&&X.me.status=='suspended')h=`<div class="in"><header><div class="logo">حسابك موقوف</div><p class="sub">تواصل مع الإدارة.</p></header></div>`;
 else if(X.step==0)h=`<div class="in"><header><div class="logo">أهلاً بيك في روشيتا</div><p class="sub">إنت مين؟</p></header><div class="pad">${Object.entries(ROLES).map(([k,v])=>`<button class="role" onclick="X_role('${k}')"><span>${v[1]}</span><b>${v[0]}</b></button>`).join('')}<button class="btn ghost" onclick="X_adm()">دخول الإدارة / تجربة نشاط تجاري</button></div></div>`;
 else if(X.step==1){const r=X.role;h=`<div class="in"><button class="back" onclick="X_gb()">› رجوع</button><header style="padding-top:0"><div class="logo">${ROLES[r][1]} تسجيل ${ROLES[r][0]}</div><p class="sub">${r=='patient'?'اسمك ورقمك بس، وتبدأ على طول.':'بياناتك هتتراجع من الإدارة قبل التفعيل.'}</p></header><div class="pad">${fields(r)}<button class="btn" onclick="X_reg()">${r=='patient'?'ابدأ':'ابعت طلب الانضمام'}</button><p class="err" id="g_er"></p></div></div>`}
 else h=`<div class="in"><button class="back" onclick="X_gb()">› رجوع</button><header style="padding-top:0"><div class="logo">دخول الإدارة</div></header><div class="pad"><label for="a_e">الإيميل</label><input id="a_e" type="email"><label for="a_p">الباسورد</label><input id="a_p" type="password"><button class="btn" onclick="X_admLogin()">دخول</button><p class="err" id="g_er"></p></div></div>`;
 gate.innerHTML=h}
const ge=t=>{const e=$('g_er');if(e)e.textContent=t};
function X_role(r){X.role=r;X.step=1;gateR()}
function X_adm(){X.step=2;gateR()}
function X_gb(){X.step=0;gateR()}
async function X_admLogin(){try{await signInWithEmailAndPassword(auth,$('a_e').value.trim(),$('a_p').value)}catch(e){ge('الإيميل أو الباسورد غلط.')}}
async function X_reg(){const r=X.role,v=i=>$(i)?$(i).value.trim():'',name=v('g_n').replace(/^د\.?\s*/,''),phone=v('g_p').replace(/[\s-]/g,'');
 if(name.length<2){ge('اكتب الاسم.');return}if(!/^\d{8,15}$/.test(phone)){ge('اكتب رقم موبايل صحيح.');return}
 const u=auth.currentUser;if(!u||u.email){ge('استنى ثواني وحاول تاني.');return}
 try{const b=writeBatch(db);b.set(fd(db,'users',u.uid),{role:r,name,phone,status:r=='patient'?'active':'pending',at:Date.now()});
  if(r=='doctor')b.set(fd(db,'doctors',u.uid),{name:'د. '+name,spec:v('g_s'),rank:v('g_k'),village:v('g_v'),place:v('g_a'),addr:v('g_v')+' · '+v('g_a'),fee:+v('g_f')||100,from:17,to:21,off:5,years:0,phone,license:v('g_l'),active:false});
  if(r=='pharmacy'||r=='lab')b.set(fd(db,'places',u.uid),{type:r=='lab'?'lb':'ph',name,village:v('g_v'),place:v('g_a'),phone,open24:!!($('g_o')&&$('g_o').checked),license:v('g_l'),active:false});
  await b.commit();
  try{const f=$('g_ph')&&$('g_ph').files[0];if(f)await setDoc(fd(db,'photos',u.uid),{data:await shrink(f,240,320)})}catch(e){}
  await loadMe();T(r=='patient'?'أهلاً بيك ✓':'اتبعت طلبك للإدارة ✓')}catch(e){ge('حصلت مشكلة ('+(e.code||'')+'). جرّب تاني.')}}
function gateCheck(){const w=window.S;if(!w||!X.ok)return;const need=!X.admin&&(!X.me||X.me.status=='suspended')&&w.view!='onb';
 if(need&&!X.gs){X.gs=1;X.step=0;gateR()}if(!need&&X.gs){X.gs=0;gate.style.display='none'}}
setInterval(gateCheck,700);

/* الحساب */
async function loadMe(){const u=auth.currentUser;unA.forEach(f=>f());unA=[];unE&&unE();unB&&unB();X.me=null;X.ent=null;X.BK=[];X.photo='';X.tid=null;X.admin=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);
 if(X.admin)startAdmin();
 else if(u){try{const s=await getDoc(fd(db,'users',u.uid));X.me=s.exists()?{id:u.uid,...s.data()}:null}catch(e){}
  if(X.me&&X.me.role!='patient'){unE=onSnapshot(fd(db,X.me.role=='doctor'?'doctors':'places',X.me.id),s=>{X.ent=s.exists()?{id:s.id,...s.data()}:null;if(X.open)panelR()},()=>{});
   if(X.me.role=='doctor')subBk(X.me.id);try{const p=await getDoc(fd(db,'photos',u.uid));X.photo=p.exists()?p.data().data:''}catch(e){}}}
 X.ok=1;relabel();gateCheck();if(X.open)panelR()}
onAuthStateChanged(auth,async u=>{if(!u){try{await signInAnonymously(auth)}catch(e){}return}await loadMe()});
function subBk(id){unB&&unB();X.BK=[];unB=onSnapshot(query(collection(db,'bookings'),where('doctorId','==',id)),s=>{X.BK=s.docs.map(x=>({id:x.id,...x.data()}));if(X.open)panelR()},()=>{})}
function startAdmin(){const L=(c,k)=>onSnapshot(collection(db,c),s=>{X[k]=s.docs.map(x=>({id:x.id,...x.data()}));if(X.open)panelR()},()=>{});unA=[L('users','U'),L('doctors','D'),L('places','P'),L('bookings','AB')]}
function relabel(){const b=document.querySelector('#nv button:nth-child(3)');if(b&&b.lastChild)b.lastChild.textContent=X.admin?'الإدارة':X.me?(X.me.role=='patient'?'حسابي':'التحكم'):'دخول'}
new MutationObserver(relabel).observe($('nv'),{childList:true});

/* اللوحات */
function openPanel(){if(!X.me&&!X.admin){gateCheck();return}X.open=true;px.style.display='block';panelR();px.scrollTop=0}
function closePanel(){X.open=false;px.style.display='none'}
const g0=window.go;window.go=v=>{if(v=='dash'){openPanel();return}closePanel();g0(v)};
addEventListener('popstate',closePanel);
function panelR(){let h='';
 if(X.admin)h=X.tid?entR():adminR();else if(X.me.role=='patient')h=patR();else h=X.me.status!='active'?waitR():(X.me.role=='doctor'?(X.ent?docR(X.ent,false):''):phR(X.ent));
 px.innerHTML=`<div class="in">${h}</div>`}
function out(){signOut(auth).then(()=>{closePanel();X.gs=0})}
function hd(t,s,c,back){return `<div class="hd2" style="background:linear-gradient(160deg,${c},#17857F)">${back?'<button class="rb" onclick="X_back()">›</button>':''}${X.photo&&!back?`<img src="${X.photo}">`:'<div class="av2">'+(back?'🩺':ROLES[X.me&&X.me.role||'patient'][1])+'</div>'}<div style="flex:1"><b style="font-size:18px">${t}</b><br><span style="font-size:13px;opacity:.85">${s}</span></div></div>`}
function patR(){const m=JSON.parse(localStorage.getItem('rsh_m')||'[]').length;return `${hd(esc(X.me.name),'مريض · '+esc(X.me.phone),COL.doctor)}<div class="cd"><h5>حسابي</h5><p class="sub">حجوزاتك على التليفون ده: ${n(m)}</p><p class="note" style="margin:0">حسابك مربوط بالتليفون ده لحد ما نفعّل رسالة تأكيد الرقم.</p><button class="btn ghost" onclick="X_out()">تبديل الحساب</button></div>`}
function waitR(){const s=X.me.status;return `${hd(esc(X.me.name),ROLES[X.me.role][0]+' · '+esc(X.me.phone),COL[X.me.role])}<div class="cd"><h5>${s=='pending'?'طلبك قيد المراجعة':s=='rejected'?'تم رفض الطلب':'الحساب موقوف'}</h5><p class="sub">${s=='pending'?'هتتفعّل لوحة التحكم أول ما الإدارة توافق.':'تواصل مع الإدارة.'}</p><button class="btn ghost" onclick="X_out()">تبديل الحساب</button></div>`}
function phR(e){return `${hd(esc(X.me.name),ROLES[X.me.role][0]+' · '+esc(X.me.phone),COL[X.me.role])}<div class="cd"><h5>تم اعتماد حسابك ✓</h5><p class="sub">لوحة ${X.me.role=='pharmacy'?'الصيدلية (المخزن والبحث عن الدواء والإحصائيات)':'المعمل (الطلبات وحالتها والإحصائيات)'} جاية في التحديث الجاي.</p><button class="btn ghost" onclick="X_out()">تبديل الحساب</button></div>`}
function docR(d,adm){const r=dm(d.id),T0=key(new Date()),wk=[...Array(7)].map(()=>4+Math.floor(r()*11));
 X.BK.forEach(b=>{const x=new Date(b.date+'T12:00:00');wk[(x.getDay()+1)%7]++});
 const m6=[...Array(6)].map(()=>60+Math.floor(r()*100)),ML=[...Array(6)].map((_,i)=>{const x=new Date();x.setMonth(x.getMonth()-5+i);return x.toLocaleDateString('ar-EG',{month:'short'})});
 const tot=wk.reduce((a,b)=>a+b,0),cp=72+Math.floor(r()*12),cn=4+Math.floor(r()*6),rt=(4.3+r()*.6).toFixed(1),up=X.BK.filter(b=>b.date>=T0).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.min-b.min),off=X.off==null?d.off:X.off,td=X.BK.filter(b=>b.date==T0).length,c=COL.doctor;
 const vac=(d.vac||[]).slice().sort();
 return `<div style="--c:${c}">${hd(esc(d.name),esc((d.rank||'')+' '+(d.spec||'')+' · '+(d.village||'')),c,adm)}
 <div class="kp">${kc('حجوزات النهارده',n(td+Math.floor(r()*5)))}${kc('الأسبوع ده',n(tot))}${kc('الشهر ده',n(tot*4+Math.floor(r()*20)))}${kc('التقييم','⭐ '+rt)}</div>
 <div class="cd"><h5>حجوزات الأسبوع</h5>${bars(wk,DAYS.map(x=>x.slice(0,3)),c)}</div>
 <div class="cd" style="display:flex;gap:14px;align-items:center">${donut([cp,cn,100-cp-cn,tot])}<div style="flex:1;font-size:13px;line-height:2"><span style="color:#1E8E4E">● مكتملة ${n(cp)}٪</span><br><span style="color:#B4541A">● ملغية ${n(cn)}٪</span><br><span style="color:#2B93D1">● في الانتظار ${n(100-cp-cn)}٪</span></div></div>
 <div class="cd"><h5>الحجوزات الجاية</h5>${up.length?up.slice(0,8).map(b=>`<div class="bk" style="margin:8px 0"><b>${tm(b.min)} · ${esc(b.label)}</b><br>${esc(b.name)} · <a href="tel:${esc(b.phone)}" style="color:var(--teal)">${esc(b.phone)}</a> <button class="sm red" style="float:left" onclick="X_cx('${b.id}')">إلغاء</button></div>`).join(''):'<p class="sub">مفيش حجوزات جاية حقيقية لسه.</p>'}</div>
 <div class="cd"><h5>مواعيد العيادة</h5><label>يوم الأجازة الأسبوعي</label><div class="chips" style="padding:0">${DAYS.map((x,i)=>`<button class="chip${DG[i]==off?' on':''}" onclick="X_off(${DG[i]})">${x}</button>`).join('')}</div><div class="row2"><div><label>من ساعة</label>${hrs('s_f',d.from)}</div><div><label>إلى ساعة</label>${hrs('s_t',d.to)}</div></div><label>سعر الكشف (جنيه)</label><input id="s_fee" type="number" value="${d.fee||''}"><label>رقم فودافون كاش</label><input id="s_vc" value="${esc(d.vcash||'')}"><button class="btn" onclick="X_save('${d.id}')">حفظ</button></div>
 <div class="cd"><h5>إجازة في يوم معيّن</h5><div class="row2"><input id="v_d" type="date" min="${T0}"><button class="pill" onclick="X_vac('${d.id}')">سجّل</button></div>${vac.map(v=>`<div class="bk" style="margin:8px 0">${v} <button class="sm red" style="float:left" onclick="X_rv('${d.id}','${v}')">إلغاء الإجازة</button></div>`).join('')}</div>
 <div class="cd"><h5>آخر ٦ شهور</h5>${bars(m6,ML,c)}<p class="note" style="margin:8px 0 0">الأرقام فيها بيانات تجريبية لحد ما العيادة تشتغل فعلياً.</p></div>
 ${adm?'':'<div class="pad"><button class="btn ghost" onclick="X_out()">تبديل الحساب</button></div>'}</div>`}
const cur=()=>X.tid&&X.tid.kind=='doctor'?X.D.find(x=>x.id==X.tid.id):X.ent;
async function X_save(id){try{await updateDoc(fd(db,'doctors',id),{off:+(X.off==null?cur().off:X.off),from:+$('s_f').value,to:+$('s_t').value,fee:+$('s_fee').value||0,vcash:$('s_vc').value.trim()});X.off=null;T('تم الحفظ ✓')}catch(e){T('حصلت مشكلة')}}
function X_off(g){X.off=g;panelR()}
async function X_vac(id){const dv=$('v_d').value,d=cur();if(!dv||!d)return;try{const ex=await getDocs(query(collection(db,'slots'),where('doctorId','==',id),where('date','==',dv))),have=new Set(ex.docs.map(x=>x.data().min)),b=writeBatch(db);for(let m=d.from*60;m<d.to*60;m+=15)if(!have.has(m))b.set(fd(db,'slots',id+'_'+dv+'_'+m),{doctorId:id,date:dv,min:m});b.update(fd(db,'doctors',id),{vac:[...(d.vac||[]),dv]});await b.commit();T('تم تسجيل الإجازة ✓')}catch(e){T('حصلت مشكلة')}}
async function X_rv(id,dv){const d=cur();try{const bk=await getDocs(query(collection(db,'bookings'),where('doctorId','==',id),where('date','==',dv))),bs=new Set(bk.docs.map(x=>x.data().min)),ex=await getDocs(query(collection(db,'slots'),where('doctorId','==',id),where('date','==',dv))),b=writeBatch(db);ex.docs.forEach(s=>{if(!bs.has(s.data().min))b.delete(s.ref)});b.update(fd(db,'doctors',id),{vac:(d.vac||[]).filter(x=>x!=dv)});await b.commit();T('اتلغت الإجازة')}catch(e){T('حصلت مشكلة')}}
async function X_cx(id){if(!confirm('تلغي الحجز ده؟'))return;try{const b=writeBatch(db);b.delete(fd(db,'bookings',id));b.delete(fd(db,'slots',id));await b.commit()}catch(e){T('حصلت مشكلة')}}

/* الإدارة */
const entOf=u=>u.role=='doctor'?['doctors',u.id]:['places',u.id];
function adminR(){const c=COL.admin,P=X.U.filter(u=>u.status=='pending'),by=r=>X.U.filter(u=>u.role==r);
 const tabs=[['req','طلبات الانضمام ('+n(P.length)+')'],['acc','الحسابات'],['st','الإحصائيات'],['demo','تجربة']];
 let h=`<div style="--c:${c}"><div class="hd2" style="background:linear-gradient(160deg,${c},#7C4DFF)"><div class="av2">🛡️</div><div style="flex:1"><b style="font-size:18px">لوحة الإدارة</b><br><span style="font-size:13px;opacity:.85">إدارة شاملة لمنصة روشيتا</span></div><button class="rb" onclick="X_out()">خروج</button></div><div class="tabs">${tabs.map(t=>`<button class="chip${X.tab==t[0]?' on':''}" onclick="X_tab('${t[0]}')">${t[1]}</button>`).join('')}</div>`;
 const subs=[['doctor','أطباء'],['pharmacy','صيدليات'],['lab','معامل'],['patient','مرضى']];
 const sb=a=>`<div class="tabs">${a.map(t=>`<button class="chip${X.sub==t[0]?' on':''}" onclick="X_sub('${t[0]}')">${t[1]}</button>`).join('')}</div>`;
 if(X.tab=='req'){const L=P.filter(u=>u.role==X.sub);h+=sb(subs.slice(0,3))+`<div class="pad">${L.map(u=>{const e=(u.role=='doctor'?X.D:X.P).find(x=>x.id==u.id)||{};return `<div class="bk"><b>${esc(u.name)}</b> · ${esc(u.phone)}<br><span class="sub">${esc(e.spec||'')} ${esc(e.village||'')} ${esc(e.place||'')}<br>ترخيص: ${esc(e.license||'—')}</span><div style="margin-top:8px"><button class="sm" onclick="X_st('${u.id}','active')">موافقة</button> <button class="sm red" onclick="X_st('${u.id}','rejected')">رفض</button></div></div>`}).join('')||'<div class="empty">مفيش طلبات في القسم ده.</div>'}</div>`}
 if(X.tab=='acc'){const L=by(X.sub),dm0=X.sub=='doctor'?X.D.filter(d=>d.demo):X.sub=='pharmacy'?X.P.filter(p=>p.type=='ph'&&!X.U.some(u=>u.id==p.id)):X.sub=='lab'?X.P.filter(p=>p.type=='lb'&&!X.U.some(u=>u.id==p.id)):[];
  h+=sb(subs)+`<div class="pad">${L.map(u=>`<div class="bk"><b>${esc(u.name)}</b> · ${esc(u.phone)} ${stl(u.status)}<div style="margin-top:8px">${u.role!='patient'?`<button class="sm" onclick="X_mon('${u.role}','${u.id}')">مراقبة</button> `:''}<button class="sm${u.status=='active'?' red':''}" onclick="X_st('${u.id}','${u.status=='active'?'suspended':'active'}')">${u.status=='active'?'إيقاف':'تفعيل'}</button> <button class="sm red" onclick="X_del('${u.id}')">حذف</button></div></div>`).join('')}${dm0.map(e=>`<div class="bk"><b>${esc(e.name)}</b> <span class="sub">· تجريبي · ${esc(e.village||'')}</span><div style="margin-top:8px"><button class="sm" onclick="X_mon('${X.sub}','${e.id}')">مراقبة</button></div></div>`).join('')}${L.length+dm0.length?'':'<div class="empty">مفيش حسابات هنا لسه.</div>'}</div>`}
 if(X.tab=='st'){const r=dm('app'),wk=[...Array(7)].map(()=>40+Math.floor(r()*90));h+=`<div class="kp" style="margin-top:12px">${kc('المرضى',n(by('patient').length+1200))}${kc('الأطباء',n(X.D.length))}${kc('الصيدليات',n(X.P.filter(p=>p.type=='ph').length))}${kc('المعامل',n(X.P.filter(p=>p.type=='lb').length))}${kc('طلبات معلقة',n(P.length))}${kc('حجوزات فعلية',n(X.AB.length))}</div><div class="cd"><h5>نشاط المنصة (الأسبوع)</h5>${bars(wk,DAYS.map(x=>x.slice(0,3)),c)}<p class="note" style="margin:8px 0 0">فيها بيانات تجريبية.</p></div>`}
 if(X.tab=='demo'){const f=(k,l)=>`<button class="role" onclick="X_demo('${k}')"><span>${ROLES[k][1]}</span><b>${l}</b></button>`;h+=`<div class="pad"><p class="sub" style="margin-top:14px">افتح لوحة أي نشاط تجاري تجريبي وجرّب كل حاجة فيها.</p>${f('doctor','جرّب لوحة دكتور')}${f('pharmacy','جرّب لوحة صيدلية')}${f('lab','جرّب لوحة معمل')}</div>`}
 return h+'</div>'}
function entR(){const k=X.tid.kind,c=COL[k];if(k=='doctor'){const d=X.D.find(x=>x.id==X.tid.id);return d?docR(d,true):'<div class="empty">مش لاقي الدكتور.</div>'}
 const p=X.P.find(x=>x.id==X.tid.id)||{};return `<div>${hd(esc(p.name||''),esc((p.village||'')+' · '+(p.place||'')),c,1)}<div class="cd"><h5>لوحة ${k=='pharmacy'?'الصيدلية':'المعمل'}</h5><p class="sub">جاية في التحديث الجاي: ${k=='pharmacy'?'المخزن والأدوية والإحصائيات':'الطلبات وحالتها والإحصائيات'}.</p></div></div>`}
function X_tab(t){X.tab=t;if(t=='req')X.sub='doctor';panelR()}
function X_sub(s){X.sub=s;panelR()}
function X_mon(k,id){X.tid={kind:k,id};X.off=null;if(k=='doctor')subBk(id);panelR();px.scrollTop=0}
function X_demo(k){const e=k=='doctor'?X.D.find(d=>d.demo):X.P.find(p=>p.type==(k=='lab'?'lb':'ph'));if(!e){T('مفيش نشاط تجريبي لسه');return}X_mon(k,e.id)}
function X_back(){X.tid=null;X.BK=[];unB&&unB();panelR()}
async function X_st(id,s){const u=X.U.find(x=>x.id==id);try{const b=writeBatch(db);b.update(fd(db,'users',id),{status:s});if(u.role!='patient'){const e=entOf(u);b.update(fd(db,e[0],e[1]),{active:s=='active'})}await b.commit();T('تم ✓')}catch(e){T('حصلت مشكلة')}}
async function X_del(id){if(!confirm('تحذف الحساب نهائياً؟'))return;const u=X.U.find(x=>x.id==id);try{const b=writeBatch(db);b.delete(fd(db,'users',id));if(u.role!='patient'){const e=entOf(u);b.delete(fd(db,e[0],e[1]))}await b.commit()}catch(e){T('حصلت مشكلة')}}
function X_out(){out()}
Object.assign(window,{X_role,X_adm,X_gb,X_admLogin,X_reg,X_save,X_off,X_vac,X_rv,X_cx,X_tab,X_sub,X_mon,X_demo,X_back,X_st,X_del,X_out});
