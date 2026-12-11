import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDocs,addDoc,updateDoc,deleteDoc,writeBatch,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app),ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const fdt=t=>new Date(t).toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const wa=p=>{p=String(p||'').replace(/\D/g,'');return p[0]=='0'?'2'+p:p};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem('bz_'+k)||'';localStorage.setItem('bz_'+k,v)}catch(e){return ''}};
function dm(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const hv=s=>dm(s)();
const css=document.createElement('style');css.textContent=`.bzr{display:flex;align-items:center;gap:6px}.bzr b{min-width:26px;text-align:center}.bzm .mds h3{margin:0 0 8px}`;document.head.appendChild(css);

let PLC=[],U=null,isA=false,cur=null,unsub=[],MEDS=[],TESTS=[],ORDS=[],ST={f:'all',q:''},OT=null,SPR={pid:''},MC={},unMine=null;
const LB={new:'جديد',confirmed:'مؤكد',sampled:'تم أخذ العينة',processing:'قيد المعالجة',ready:'النتيجة جاهزة',cancelled:'ملغي'};
const NXT={new:'confirmed',confirmed:'sampled',sampled:'processing',processing:'ready'};
const k3=(a,l)=>`<div class="kp3"><b>${a}</b><small>${l}</small></div>`;
const donut=(v,col,ctr)=>{let a=0;const t=v.reduce((x,y)=>x+y,0);if(!t)return `<div class="dn" style="background:#EDE7FF"><div>${ctr}</div></div>`;const g=v.map((x,i)=>{const s=a;a+=x/t*100;return `${col[i]} ${s}% ${a}%`}).join(',');return `<div class="dn" style="background:conic-gradient(${g})"><div>${ctr}</div></div>`};
const bars=(a,L)=>{const m=Math.max(...a,1);return `<div class="bs">${a.map((v,i)=>`<div class="bc"><b style="font-size:12px;color:#1F1A44">${n(v)}</b><div style="display:flex;flex-direction:column;justify-content:flex-end;height:96px;align-items:center"><i style="height:${Math.max(3,v/m*92)}px;background:#5B3FD0;border-radius:4px 4px 0 0"></i></div>${L[i]}</div>`).join('')}</div>`};
const sbd=m=>m.qty<=0?'<span class="sb r">نفد</span>':m.qty<=5?'<span class="sb p">كمية قليلة</span>':'<span class="sb g">متوفر</span>';
const ob=s=>`<span class="sb ${s=='ready'?'g':s=='cancelled'?'r':'p'}">${LB[s]||s}</span>`;

onSnapshot(collection(db,'places'),s=>{PLC=s.docs.map(x=>({id:x.id,...x.data()}));scan();inject()},()=>{});
onAuthStateChanged(auth,u=>{U=u;isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);scan()});

/* ===== لوحة الصيدلية / المعمل (جوه لوحة التحكم) ===== */
function scan(){const px=$('px');if(!px)return;const root=px.querySelector('.pn');if(!root||root.querySelector('#bz'))return;
 const ph=[...root.querySelectorAll('.cdp')].find(c=>{const h=c.querySelector('h5');return h&&(/تم اعتماد حسابك/.test(h.textContent)||/لوحة (الصيدلية|المعمل)/.test(h.textContent))});
 if(!ph)return;
 const kind=/الصيدلية/.test(ph.textContent)?'pharmacy':'lab';let id=null;
 if(isA){const nm=((root.querySelector('.ph2 b')||{}).textContent||'').trim();const c=PLC.find(x=>x.name==nm&&x.type==(kind=='lab'?'lb':'ph'));id=c&&c.id}else id=U&&U.uid;
 if(!id)return;
 ph.outerHTML=`<div id="bz"></div>`+(isA?'':'<div class="cdp"><button class="pbtn" style="margin:0" onclick="X_out()">تبديل الحساب</button></div>');
 $('bz').innerHTML=kind=='pharmacy'?shellP():shellL();
 mount(kind,id)}
function mount(kind,id){
 if(!cur||cur.kind!=kind||cur.id!=id){unsub.forEach(f=>f());unsub=[];MEDS=[];TESTS=[];ORDS=[];ST.f='all';cur={kind,id};
  if(kind=='pharmacy')unsub.push(onSnapshot(collection(db,'places',id,'meds'),s=>{MEDS=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{}));
  else{unsub.push(onSnapshot(collection(db,'places',id,'tests'),s=>{TESTS=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{}));
   unsub.push(onSnapshot(query(collection(db,'labOrders'),where('labId','==',id)),s=>{ORDS=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{}))}}
 const qi=$('q_in');ST.q=qi?qi.value.trim():'';rr()}
function rr(){if(!$('bz')||!cur)return;if(cur.kind=='pharmacy'){pK();pF();pL();pD()}else{lK();lF();lL();lT();lD()}}
const pxEl=$('px');
if(pxEl){new MutationObserver(scan).observe(pxEl,{childList:true});pxEl.addEventListener('input',e=>{if(e.target&&e.target.id==='q_in'&&$('bz')){ST.q=e.target.value.trim();if(cur&&cur.kind=='pharmacy')pL();else if(cur){lL();lT()}}})}

/* ---- الصيدلية ---- */
const shellP=()=>`<div id="bz_k"></div><div class="cdp"><h5>إضافة دواء للمخزن</h5><label>اسم الدواء</label><input id="bz_n" placeholder="مثال: بنادول إكسترا"><div style="display:flex;gap:10px"><div style="flex:1"><label>السعر (جنيه)</label><input id="bz_p" type="number" inputmode="decimal"></div><div style="flex:1"><label>الكمية</label><input id="bz_c" type="number" inputmode="numeric"></div></div><button class="pbtn" onclick="BZ.addMed()">إضافة للمخزن</button></div><div class="cdp" id="tb"><h5>مخزن الأدوية <span id="bz_cnt" style="font-size:13px;color:#6E67A0"></span></h5><div class="sc" id="bz_f" style="margin-bottom:8px"></div><div id="bz_l"></div></div><div id="bz_d"></div><div class="cdp"><h5>أدوات التجربة</h5><p style="font-size:13px;color:#6E67A0;margin:0">بتضيف ١٦ دواء بأسعار وكميات تجريبية عشان تشوف اللوحة والبحث بتاع المرضى.</p><button class="pbtn" onclick="BZ.seedMeds()">ضيف أدوية تجريبية</button></div>`;
function pK(){const el=$('bz_k');if(!el)return;const tot=MEDS.length,out=MEDS.filter(m=>m.qty<=0).length,low=MEDS.filter(m=>m.qty>0&&m.qty<=5).length,ok=tot-out-low,val=MEDS.reduce((s,m)=>s+(+m.price||0)*(+m.qty||0),0);
 el.innerHTML=`<div class="rowh"><b style="font-size:20px">لوحة الصيدلية</b><span class="pill2 on">💊 المخزن</span></div><div class="cdp"><h5>حالة المخزن</h5><div style="display:flex;gap:14px;align-items:center">${donut([ok,low,out],['#16A06A','#F5B83D','#E0527A'],n(tot)+'<br><small style="font-size:11px">صنف</small>')}<div style="flex:1;font-size:14px;line-height:2.1"><span style="color:#16A06A">● متوفر ${n(ok)}</span><br><span style="color:#D99A1E">● كمية قليلة ${n(low)}</span><br><span style="color:#E0527A">● نفد ${n(out)}</span></div></div><div class="kpi3" style="margin-top:12px">${k3(n(tot),'إجمالي الأصناف')}${k3(n(ok+low),'متوفر')}${k3(n(out),'نفد')}</div><p style="font-size:13px;color:#6E67A0;margin:10px 0 0">قيمة المخزون: <b>${n(val)} ج</b></p></div>`}
function pF(){const el=$('bz_f');if(!el)return;const c={all:MEDS.length,ok:MEDS.filter(m=>m.qty>5).length,low:MEDS.filter(m=>m.qty>0&&m.qty<=5).length,out:MEDS.filter(m=>m.qty<=0).length},N={all:'الكل',ok:'متوفر',low:'قليل',out:'نفد'};
 el.innerHTML=Object.keys(N).map(k=>`<button class="chip${ST.f==k?' on':''}" onclick="BZ.f('${k}')">${N[k]} (${n(c[k])})</button>`).join('')}
function pL(){const el=$('bz_l');if(!el)return;const q=norm(ST.q),f=ST.f;
 const L=MEDS.filter(m=>(!q||norm(m.name).includes(q))&&(f=='all'||(f=='ok'&&m.qty>5)||(f=='low'&&m.qty>0&&m.qty<=5)||(f=='out'&&m.qty<=0))).sort((a,b)=>a.name>b.name?1:-1);
 const c=$('bz_cnt');if(c)c.textContent=n(L.length)+' صنف';
 el.innerHTML=L.map(m=>`<div class="li"><div class="a">💊</div><div class="x"><b>${esc(m.name)}</b><br><small>${n(m.price||0)} ج</small> ${sbd(m)}</div><div class="bzr"><button class="bt no" onclick="BZ.q('${m.id}',-1)">−</button><b>${n(m.qty||0)}</b><button class="bt ok" onclick="BZ.q('${m.id}',1)">+</button></div><button class="bt no" onclick="BZ.del('${m.id}')">🗑</button></div>`).join('')||'<p style="color:#6E67A0">مفيش أصناف. ضيف أول دواء من فوق.</p>'}
function pD(){const el=$('bz_d');if(!el)return;
 if(!MEDS.length){el.innerHTML='';return}
 const id=cur.id,S=MEDS.slice().sort((a,b)=>hv(a.name+id)-hv(b.name+id)).slice(0,5),A=S.map(m=>[m.name,Math.round(10+hv(m.name+id+'s')*60)]).sort((a,b)=>b[1]-a[1]),B=S.map(m=>[m.name,Math.round(4+hv(m.name+id+'r')*30)]).sort((a,b)=>b[1]-a[1]),r=dm(id+'m'),mv=[...Array(7)].map(()=>Math.round(5+r()*30)),days=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'];
 el.innerHTML=`<div class="cdp"><h5>الأكثر بحثاً <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${A.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} بحث</b></div>`).join('')}</div><div class="cdp"><h5>الأكثر طلباً <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${B.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} طلب</b></div>`).join('')}</div><div class="cdp"><h5>حركة المخزون (آخر ٧ أيام) <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${bars(mv,days)}<p style="font-size:12px;color:#6E67A0;margin:8px 0 0">الأرقام دي تجريبية لحد ما المرضى يبدأوا يبحثوا ويطلبوا من التطبيق.</p></div>`}
async function addMed(){const nm=$('bz_n').value.trim(),ps=$('bz_p').value,cs=$('bz_c').value,pr=+ps,q=Math.floor(+cs);
 if(nm.length<2){T('اكتب اسم الدواء');return}if(ps===''||!(pr>=0)){T('اكتب السعر');return}if(cs===''||!(q>=0)){T('اكتب الكمية');return}
 try{const ex=MEDS.find(m=>norm(m.name)==norm(nm));
  if(ex)await updateDoc(doc(db,'places',cur.id,'meds',ex.id),{qty:(+ex.qty||0)+q,price:pr});
  else await addDoc(collection(db,'places',cur.id,'meds'),{name:nm.slice(0,80),price:pr,qty:q,at:Date.now()});
  $('bz_n').value='';$('bz_p').value='';$('bz_c').value='';T('تمت الإضافة ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function qty(id,d){const m=MEDS.find(x=>x.id==id);if(!m)return;try{await updateDoc(doc(db,'places',cur.id,'meds',id),{qty:Math.max(0,(+m.qty||0)+d)})}catch(e){T('حصلت مشكلة')}}
async function delMed(id){if(!confirm('تحذف الدواء ده؟'))return;try{await deleteDoc(doc(db,'places',cur.id,'meds',id))}catch(e){T('حصلت مشكلة')}}
const DM=[['بنادول إكسترا',38],['بروفين ٤٠٠',45],['فولتارين ٥٠',52],['أوجمنتين ١ جم',118],['كتافلام ٥٠',60],['ديكولجين',36],['نيكسيوم ٤٠',145],['جلوكوفاج ٥٠٠',42],['كونكور ٥',66],['سيتال شراب',29],['فيتامين سي فوار',55],['فيوسيدين كريم',48],['ميبو',75],['أنتينال',34],['زيرتك',58],['كلاريتين',44]];
async function seedMeds(){if(!cur)return;try{const r=dm(cur.id+'seed'),have=new Set(MEDS.map(m=>norm(m.name))),b=writeBatch(db);let c=0;
 DM.forEach(x=>{if(have.has(norm(x[0])))return;c++;const z=r();b.set(doc(collection(db,'places',cur.id,'meds')),{name:x[0],price:x[1],qty:z<.15?0:z<.3?Math.ceil(r()*4):Math.ceil(8+r()*40),at:Date.now(),demo:true})});
 if(!c){T('الأدوية التجريبية موجودة');return}await b.commit();T('اتضافت '+n(c)+' دواء ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}

/* ---- المعمل ---- */
const shellL=()=>`<div id="bz_k"></div><div class="cdp" id="tb"><h5>طلبات التحاليل <span id="bz_cnt" style="font-size:13px;color:#6E67A0"></span></h5><div class="sc" id="bz_f" style="margin-bottom:8px"></div><div id="bz_l"></div></div><div class="cdp"><h5>قايمة التحاليل والأسعار</h5><label>اسم التحليل</label><input id="bz_tn" placeholder="مثال: صورة دم كاملة CBC"><label>السعر (جنيه)</label><input id="bz_tp" type="number" inputmode="decimal"><button class="pbtn" onclick="BZ.addTest()">إضافة للقايمة</button><div id="bz_t" style="margin-top:10px"></div></div><div id="bz_d"></div><div class="cdp"><h5>أدوات التجربة</h5><p style="font-size:13px;color:#6E67A0;margin:0">ضيف قايمة تحاليل تجريبية، وبعدها طلبات تجريبية عشان تشوف المراحل والإحصائيات.</p><button class="pbtn" onclick="BZ.seedTests()">ضيف تحاليل تجريبية</button><button class="pbtn" style="background:#16A06A" onclick="BZ.seedOrders()">ضيف طلبات تجريبية</button></div>`;
function lK(){const el=$('bz_k');if(!el)return;const O=ORDS,c=s=>O.filter(o=>o.status==s).length,nw=c('new'),pr=c('confirmed')+c('sampled')+c('processing'),rd=c('ready'),cx=c('cancelled'),rev=O.filter(o=>o.status!='cancelled').reduce((s,o)=>s+(+o.total||0),0);
 el.innerHTML=`<div class="rowh"><b style="font-size:20px">لوحة المعمل</b><span class="pill2 on">🔬 الطلبات</span></div><div class="cdp"><h5>حالة الطلبات</h5><div style="display:flex;gap:14px;align-items:center">${donut([nw,pr,rd,cx],['#5B3FD0','#F5B83D','#16A06A','#E0527A'],n(O.length)+'<br><small style="font-size:11px">طلب</small>')}<div style="flex:1;font-size:14px;line-height:2"><span style="color:#5B3FD0">● جديدة ${n(nw)}</span><br><span style="color:#D99A1E">● قيد التنفيذ ${n(pr)}</span><br><span style="color:#16A06A">● جاهزة ${n(rd)}</span><br><span style="color:#E0527A">● ملغية ${n(cx)}</span></div></div><div class="kpi3" style="margin-top:12px">${k3(n(O.length),'إجمالي الطلبات')}${k3(n(rev)+' ج','الإيرادات')}${k3(n(TESTS.length),'تحاليل في القايمة')}</div></div>`}
function lF(){const el=$('bz_f');if(!el)return;const N=['all','new','confirmed','sampled','processing','ready','cancelled'];
 el.innerHTML=N.map(k=>`<button class="chip${ST.f==k?' on':''}" onclick="BZ.f('${k}')">${k=='all'?'الكل':LB[k]} (${n(k=='all'?ORDS.length:ORDS.filter(o=>o.status==k).length)})</button>`).join('')}
function lL(){const el=$('bz_l');if(!el)return;const q=norm(ST.q),f=ST.f;
 const L=ORDS.filter(o=>(f=='all'||o.status==f)&&(!q||norm(o.name).includes(q)||String(o.phone||'').includes(ST.q)||norm((o.tests||[]).join(' ')).includes(q))).sort((a,b)=>(b.at||0)-(a.at||0));
 const c=$('bz_cnt');if(c)c.textContent=n(L.length)+' طلب';
 el.innerHTML=L.map(o=>`<div class="li" style="align-items:flex-start"><div class="a">🧪</div><div class="x"><b>${esc(o.name)}</b>${o.demo?' <small>· تجريبي</small>':''}<br><small>${esc(o.phone)} · ${fdt(o.at||0)}</small><br><small>${esc((o.tests||[]).join('، '))}</small><br><b>${n(o.total||0)} ج</b> ${ob(o.status)}</div><div style="display:flex;flex-direction:column;gap:6px">${NXT[o.status]?`<button class="bt pp" onclick="BZ.next('${o.id}')">${LB[NXT[o.status]]} ←</button>`:''}${(o.status!='ready'&&o.status!='cancelled')?`<button class="bt no" onclick="BZ.cx('${o.id}')">إلغاء</button>`:''}<a class="bt ok" style="text-decoration:none;text-align:center" href="tel:${esc(o.phone)}">📞</a></div></div>`).join('')||'<p style="color:#6E67A0">مفيش طلبات في الحالة دي.</p>'}
function lT(){const el=$('bz_t');if(!el)return;const q=norm(ST.q);
 const L=TESTS.filter(t=>!q||norm(t.name).includes(q)).sort((a,b)=>a.name>b.name?1:-1);
 el.innerHTML=L.map(t=>`<div class="li"><div class="a">🧬</div><div class="x"><b>${esc(t.name)}</b><br><small>${n(t.price||0)} ج</small></div><button class="bt no" onclick="BZ.delTest('${t.id}')">🗑</button></div>`).join('')||'<p style="color:#6E67A0">القايمة فاضية. ضيف أول تحليل.</p>'}
function lD(){const el=$('bz_d');if(!el)return;const O=ORDS.filter(o=>o.status!='cancelled');
 if(!ORDS.length){el.innerHTML='<div class="cdp"><h5>الإحصائيات</h5><p style="color:#6E67A0;margin:0">هتظهر هنا أول ما توصل طلبات.</p></div>';return}
 const days=[],cnt=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(d.toLocaleDateString('ar-EG',{weekday:'short'}));const k=key(d);cnt.push(O.filter(o=>o.at&&key(new Date(o.at))==k).length)}
 const M={};O.forEach(o=>(o.tests||[]).forEach(t=>M[t]=(M[t]||0)+1));const top=Object.entries(M).sort((a,b)=>b[1]-a[1]).slice(0,5);
 el.innerHTML=`<div class="cdp"><h5>الطلبات آخر ٧ أيام</h5>${bars(cnt,days)}</div><div class="cdp"><h5>أكتر التحاليل طلباً</h5>${top.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} مرة</b></div>`).join('')||'<p style="color:#6E67A0;margin:0">لسه مفيش بيانات.</p>'}</div>`}
async function addTest(){const nm=$('bz_tn').value.trim(),ps=$('bz_tp').value,pr=+ps;
 if(nm.length<2){T('اكتب اسم التحليل');return}if(ps===''||!(pr>=0)){T('اكتب السعر');return}
 try{await addDoc(collection(db,'places',cur.id,'tests'),{name:nm.slice(0,80),price:pr,at:Date.now()});$('bz_tn').value='';$('bz_tp').value='';T('تمت الإضافة ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function delTest(id){if(!confirm('تحذف التحليل ده؟'))return;try{await deleteDoc(doc(db,'places',cur.id,'tests',id))}catch(e){T('حصلت مشكلة')}}
const DT=[['صورة دم كاملة CBC',120],['سكر صائم',40],['سكر تراكمي HbA1c',180],['وظائف كبد (ALT/AST)',150],['وظائف كلى (كرياتينين ويوريا)',140],['دهون ثلاثية وكوليسترول',160],['تحليل بول كامل',50],['هرمون الغدة الدرقية TSH',170],['فيتامين د',350],['تحليل حمل (بيتا)',90]];
async function seedTests(){if(!cur)return;try{const have=new Set(TESTS.map(t=>norm(t.name))),b=writeBatch(db);let c=0;
 DT.forEach(x=>{if(have.has(norm(x[0])))return;c++;b.set(doc(collection(db,'places',cur.id,'tests')),{name:x[0],price:x[1],at:Date.now(),demo:true})});
 if(!c){T('التحاليل التجريبية موجودة');return}await b.commit();T('اتضافت '+n(c)+' تحليل ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function seedOrders(){if(!cur||!U)return;if(!TESTS.length){T('ضيف تحاليل الأول');return}
 try{const p=PLC.find(x=>x.id==cur.id)||{},r=dm(cur.id+Date.now()),NM=['أحمد علي','سارة محمود','محمد حسن','منى إبراهيم','خالد السيد','هدى فؤاد','يوسف عثمان'],ST_=['new','new','confirmed','sampled','processing','ready','ready'],b=writeBatch(db);
  NM.forEach((nm,i)=>{const k=1+Math.floor(r()*3),T_=TESTS.slice().sort(()=>r()-.5).slice(0,k);b.set(doc(collection(db,'labOrders')),{uid:U.uid,labId:cur.id,labName:p.name||'',name:nm,phone:'01'+[0,1,2,5][Math.floor(r()*4)]+String(Math.floor(r()*1e8)).padStart(8,'0'),tests:T_.map(t=>t.name),total:T_.reduce((s,t)=>s+(+t.price||0),0),status:ST_[i],at:Date.now()-Math.floor(r()*6*86400000),demo:true})});
  await b.commit();T('اتضافت ٧ طلبات تجريبية ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function nextO(id){const o=ORDS.find(x=>x.id==id);if(!o||!NXT[o.status])return;try{await updateDoc(doc(db,'labOrders',id),{status:NXT[o.status]})}catch(e){T('حصلت مشكلة')}}
async function cxO(id){if(!confirm('تلغي الطلب ده؟'))return;try{await updateDoc(doc(db,'labOrders',id),{status:'cancelled'})}catch(e){T('حصلت مشكلة')}}

/* ===== جهة المريض: بحث الأدوية وطلب التحاليل ===== */
function modal(h){let m=$('bzm');if(!m){m=document.createElement('div');m.id='bzm';m.className='mdb';m.style.zIndex='50';m.onclick=close;document.body.appendChild(m)}m.innerHTML=`<div class="mds" style="max-height:88vh;overflow:auto" onclick="event.stopPropagation()">${h}</div>`}
function close(){const m=$('bzm');if(m)m.remove();unMine&&unMine();unMine=null}
async function medsOf(pid){const c=MC[pid];if(c&&Date.now()-c.t<60000)return c.l;const s=await getDocs(collection(db,'places',pid,'meds'));const l=s.docs.map(d=>({id:d.id,...d.data()}));MC[pid]={t:Date.now(),l};return l}
function med(pid){const p=pid?PLC.find(x=>x.id==pid):null;SPR={pid:pid||''};
 modal(`<h3>🔎 ${p?'أدوية '+esc(p.name):'دوّر على دوائك في كل الصيدليات'}</h3><input id="bzs" placeholder="اكتب اسم الدواء" oninput="BZ.s()" autocomplete="off"><div id="bzs_r" class="sub" style="margin-top:10px">اكتب اسم الدواء وهتشوف مين عنده وبكام.</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);
 setTimeout(()=>{const i=$('bzs');i&&i.focus()},60)}
let sT=null;function s(){clearTimeout(sT);sT=setTimeout(doSearch,300)}
async function doSearch(){const i=$('bzs'),box=$('bzs_r');if(!i||!box)return;const q=norm(i.value);if(q.length<2){box.textContent='اكتب اسم الدواء وهتشوف مين عنده وبكام.';return}
 box.textContent='بندوّر...';const W=window.S||{};
 const phs=SPR.pid?PLC.filter(x=>x.id==SPR.pid):PLC.filter(x=>x.type=='ph'&&x.active!==false&&(!W.vil||x.village==W.vil));
 const R=[];await Promise.all(phs.map(async p=>{try{(await medsOf(p.id)).forEach(m=>{if(norm(m.name).includes(q))R.push({m,p})})}catch(e){}}));
 R.sort((a,b)=>((b.m.qty>0)-(a.m.qty>0))||((a.m.price||0)-(b.m.price||0)));
 const el=$('bzs_r');if(!el||$('bzs').value===undefined)return;
 el.innerHTML=R.length?R.slice(0,30).map(({m,p})=>`<div class="bk"><div class="r"><b>${esc(m.name)}</b>${sbd({qty:+m.qty||0})}</div><div class="sub">${n(m.price||0)} ج</div><div class="sub">💊 ${esc(p.name)} · ${esc(p.village||'')}</div><div class="acts"><a class="sm" href="tel:${esc(p.phone||'')}">📞 اتصال</a><a class="sm" target="_blank" rel="noopener" href="https://wa.me/${wa(p.phone)}">واتساب</a><a class="sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((p.village||'')+' '+(p.place||'')+' المنيا')}">🗺️ الموقع</a></div></div>`).join(''):'مفيش صيدلية عندها الدواء ده دلوقتي. جرّب اسم تاني، أو كلّم الصيدليات مباشرة.'}
async function ord(pid){const p=PLC.find(x=>x.id==pid);if(!p)return;modal(`<h3>🧪 ${esc(p.name)}</h3><p class="sub">بنحمّل قايمة التحاليل...</p>`);
 let L=[];try{const s=await getDocs(collection(db,'places',pid,'tests'));L=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.name>b.name?1:-1)}catch(e){}
 OT={pid,L,sel:new Set()};
 if(!L.length){modal(`<h3>🧪 ${esc(p.name)}</h3><p class="sub">المعمل لسه ما ضافش قايمة التحاليل. كلّمه مباشرة.</p><a class="btn alt" target="_blank" rel="noopener" href="https://wa.me/${wa(p.phone)}">واتساب</a><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);return}
 modal(`<h3>🧪 اطلب تحليل من ${esc(p.name)}</h3><div style="max-height:34vh;overflow:auto">${L.map((t,i)=>`<label class="pay" style="margin:6px 0"><input type="checkbox" style="width:auto" onchange="BZ.tg(${i},this.checked)"><span style="flex:1">${esc(t.name)}</span><b>${n(t.price||0)} ج</b></label>`).join('')}</div><p style="margin:10px 0 0"><b>الإجمالي: <span id="bzo_t">٠</span> ج</b></p><label>الاسم</label><input id="bzo_n" value="${esc(ls('n'))}"><label>رقم الموبايل</label><input id="bzo_p" type="tel" inputmode="tel" value="${esc(ls('p'))}"><button class="btn" onclick="BZ.send()">ابعت الطلب</button><button class="btn ghost" onclick="BZ.close()">إغلاق</button><p class="err" id="bzo_e"></p>`)}
function tg(i,on){if(!OT)return;on?OT.sel.add(i):OT.sel.delete(i);const t=[...OT.sel].reduce((s,k)=>s+(+OT.L[k].price||0),0),e=$('bzo_t');if(e)e.textContent=n(t)}
async function send(){const er=$('bzo_e');if(!OT||!U){if(er)er.textContent='استنى ثانية وجرّب تاني.';return}
 const nm=$('bzo_n').value.trim(),ph=$('bzo_p').value.trim().replace(/[\s-]/g,'');
 if(!OT.sel.size){er.textContent='اختار تحليل واحد على الأقل.';return}if(nm.length<2){er.textContent='اكتب اسمك.';return}if(!/^\d{8,15}$/.test(ph)){er.textContent='اكتب رقم موبايل صحيح.';return}
 const p=PLC.find(x=>x.id==OT.pid)||{},T_=[...OT.sel].map(k=>OT.L[k]);er.textContent='بنبعت الطلب...';
 try{await addDoc(collection(db,'labOrders'),{uid:U.uid,labId:OT.pid,labName:p.name||'',name:nm,phone:ph,tests:T_.map(t=>t.name),total:T_.reduce((s,t)=>s+(+t.price||0),0),status:'new',at:Date.now()});ls('n',nm);ls('p',ph);
  modal(`<h3>تم إرسال الطلب ✓</h3><p class="sub">المعمل هيأكد معاك، وتتابع حالة طلبك من "طلباتي".</p><button class="btn" onclick="BZ.mine()">طلباتي</button><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`)}
 catch(e){er.textContent='الطلب مبعتش. جرّب تاني.'}}
function mine(){if(!U){T('استنى ثانية وجرّب تاني');return}unMine&&unMine();
 modal(`<h3>🧪 طلبات التحاليل بتاعتي</h3><div id="bzmn" class="sub">بنحمّل...</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);
 unMine=onSnapshot(query(collection(db,'labOrders'),where('uid','==',U.uid)),s=>{const L=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at||0)-(a.at||0)),el=$('bzmn');if(!el)return;
  el.innerHTML=L.map(o=>`<div class="bk"><div class="r"><b>${esc(o.labName||'معمل')}</b>${ob(o.status)}</div><div class="sub">${esc((o.tests||[]).join('، '))}</div><div class="sub">${n(o.total||0)} ج · ${fdt(o.at||0)}</div></div>`).join('')||'مفيش طلبات لسه.'},()=>{const el=$('bzmn');if(el)el.textContent='مش قادر أحمّل الطلبات.'})}
function inject(){const W=window.S;if(!W||W.view!='places')return;const pl=$('pl');if(!pl)return;
 if(!$('bzTop')){const d=document.createElement('div');d.id='bzTop';d.className='pad';d.innerHTML=W.pt=='ph'?'<button class="btn" style="margin:6px 0 0" onclick="BZ.med(\'\')">🔎 دوّر على دواء في كل الصيدليات</button>':W.pt=='lb'?'<button class="btn ghost" style="margin:6px 0 0" onclick="BZ.mine()">🧪 طلبات التحاليل بتاعتي</button>':'';if(d.innerHTML)pl.parentNode.insertBefore(d,pl)}
 if(W.pt!='ph'&&W.pt!='lb')return;
 pl.querySelectorAll('.pc:not([data-b])').forEach(c=>{const nm=((c.querySelector('.inf b')||{}).textContent||'').trim(),loc=(c.querySelector('.loc')||{}).textContent||'',a=c.querySelector('.acts');
  const p=PLC.find(x=>x.type==W.pt&&x.name==nm&&loc.includes(x.village))||PLC.find(x=>x.type==W.pt&&x.name==nm);if(!p||!a)return;c.dataset.b='1';
  a.insertAdjacentHTML('beforeend',W.pt=='ph'?`<button class="sm" onclick="BZ.med('${p.id}')">🔎 دوّر على دواء</button>`:`<button class="sm" onclick="BZ.ord('${p.id}')">🧪 اطلب تحليل</button>`)})}
const appEl=$('app');if(appEl)new MutationObserver(inject).observe(appEl,{childList:true,subtree:true});

window.BZ={addMed,q:qty,del:delMed,seedMeds,f:k=>{ST.f=k;if(cur&&cur.kind=='pharmacy'){pF();pL()}else{lF();lL()}},addTest,delTest,seedTests,seedOrders,next:nextO,cx:cxO,med,s,ord,tg,send,mine,close};
