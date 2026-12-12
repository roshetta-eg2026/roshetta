import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,setDoc,addDoc,updateDoc,deleteField,writeBatch,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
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
const hh=h=>h>=24?'١٢ منتصف الليل':n(h%12||12)+':٠٠ '+(h<12?'ص':'م');
const arr=m=>Object.entries(m||{}).map(([id,v])=>({id,...v}));
const CM={tab:['أقراص','💊'],cap:['كبسولات','💊'],syr:['شراب','🧴'],crm:['كريمات ومراهم','🧴'],drp:['نقط','💧'],inj:['حقن','💉'],inh:['بخاخات','🌬️'],sup:['لبوس','🔹'],vit:['فيتامينات ومكملات','🍊'],care:['عناية شخصية','🧼'],baby:['أطفال ورضع','🍼'],dev:['مستلزمات طبية','🩹'],blood:['دم','🩸'],sugar:['سكر','🍬'],liver:['كبد وفيروسات','🧪'],kidney:['كلى وأملاح','💧'],fat:['دهون','🧈'],heart:['قلب والتهابات','❤️'],thyroid:['غدة درقية','🦋'],hormone:['هرمونات وفيتامينات','⚗️'],urine:['بول','🧪'],stool:['براز','🧫'],immun:['مناعة','🛡️'],micro:['مزارع وميكروبات','🦠'],tumor:['دلالات أورام','🎗️'],other:['أخرى','🔬']};
const mth=it=>{const h=Math.floor(hv(it.n)*360);return `<span class="mth" style="background:linear-gradient(135deg,hsl(${h},75%,93%),hsl(${h},65%,82%))">${(CM[it.c]||['','💊'])[1]}</span>`};
const PAL=[['#0E8F6B','#DFF5EC'],['#2B93D1','#E1F1FB'],['#6D4DE0','#ECE7FF'],['#D6455D','#FCE6EB'],['#E08A12','#FDF0D9'],['#0D8A8F','#DDF4F3']],BX=['#F59E0B','#2B93D1','#16A06A','#E0527A','#7C4DFF','#fff'];
function art(p){const r=dm('art'+p.id),pal=PAL[Math.floor(r()*PAL.length)],lab=p.type=='lb',a=pal[0];
 let s=`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="${pal[1]}"/><circle cx="${50+Math.floor(r()*30)}" cy="38" r="20" fill="#fff" opacity=".75"/><circle cx="${240+Math.floor(r()*50)}" cy="52" r="14" fill="#fff" opacity=".65"/><rect y="172" width="320" height="28" fill="#C9D5DA"/><rect x="28" y="84" width="264" height="90" rx="4" fill="#fff"/><rect x="28" y="78" width="264" height="10" fill="${a}"/>`;
 for(let i=0;i<11;i++)s+=`<path d="M${28+i*24} 88h24l-4 16h-16z" fill="${i%2?'#fff':a}"/>`;
 s+=`<rect x="92" y="28" width="136" height="44" rx="10" fill="${a}"/>`;
 s+=lab?`<path d="M152 34h16v14l12 20h-40l12-20z" fill="#fff"/><path d="M144 62h32l4 6h-40z" fill="${a}" opacity=".45"/><circle cx="160" cy="57" r="2.5" fill="${a}"/>`:`<rect x="150" y="34" width="20" height="36" rx="3" fill="#fff"/><rect x="142" y="42" width="36" height="20" rx="3" fill="#fff"/>`;
 [[44,76],[200,76]].forEach(w=>{s+=`<rect x="${w[0]}" y="110" width="${w[1]}" height="54" rx="4" fill="${pal[1]}"/><path d="M${w[0]} 130h${w[1]}M${w[0]} 148h${w[1]}" stroke="${a}" stroke-opacity=".35" stroke-width="2"/>`;
  for(let k=0;k<2;k++)for(let j=0;j<6;j++)s+=`<rect x="${w[0]+5+j*12}" y="${k?132:114}" width="9" height="${k?14:14}" rx="1.5" fill="${BX[Math.floor(r()*BX.length)]}"/>`});
 s+=`<rect x="138" y="112" width="44" height="62" rx="3" fill="${a}"/><rect x="144" y="118" width="32" height="30" rx="2" fill="#fff" opacity=".35"/><circle cx="174" cy="146" r="2.5" fill="#fff"/><circle cx="20" cy="168" r="13" fill="#16A06A" opacity=".8"/><circle cx="304" cy="168" r="13" fill="#16A06A" opacity=".8"/></svg>`;return s}
const css=document.createElement('style');css.textContent=`.bzr{display:flex;align-items:center;gap:6px}.bzr b{min-width:26px;text-align:center}
.mth{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:22px;flex:none}
.bzc{flex-wrap:wrap;cursor:pointer}.bzc .bzth{width:84px;height:84px;border-radius:18px;overflow:hidden;padding:0;flex:none;background:none!important;display:block}.bzc .bzth svg{width:100%;height:100%;display:block}.bzb{flex:0 0 100%;margin-top:6px}
#bzp{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:35;background:var(--bg);overflow:auto;max-width:480px;margin:0 auto;display:none}
.bzh{position:relative;aspect-ratio:16/10;border-radius:0 0 28px 28px;overflow:hidden}.bzh svg{width:100%;height:100%;display:block}
.bzi{padding:14px 18px 0}.bzi h2{margin:0 0 4px;font-size:22px}
.pi{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.pi:last-child{border:0}.pi .x{flex:1;min-width:0;line-height:1.45}.pi small{color:var(--mute)}
.pbar{position:sticky;bottom:0;background:var(--card);border-top:1px solid var(--line);padding:10px 18px;display:flex;align-items:center;gap:12px;z-index:3}
.pbar .btn{margin:0;flex:1}`;document.head.appendChild(css);

let PLC=[],U=null,isA=false,cur=null,unsub=[],INV={},TST={},ORDS=[],ST={f:'all',q:'',lim:40},SPR='',MC={},unMine=null,PR=null;
const meds=()=>arr(INV),tests=()=>arr(TST);
const LB={new:'جديد',confirmed:'مؤكد',sampled:'تم أخذ العينة',processing:'قيد المعالجة',ready:'النتيجة جاهزة',cancelled:'ملغي'};
const NXT={new:'confirmed',confirmed:'sampled',sampled:'processing',processing:'ready'};
const k3=(a,l)=>`<div class="kp3"><b>${a}</b><small>${l}</small></div>`;
const donut=(v,col,ctr)=>{let a=0;const t=v.reduce((x,y)=>x+y,0);if(!t)return `<div class="dn" style="background:#EDE7FF"><div>${ctr}</div></div>`;const g=v.map((x,i)=>{const s=a;a+=x/t*100;return `${col[i]} ${s}% ${a}%`}).join(',');return `<div class="dn" style="background:conic-gradient(${g})"><div>${ctr}</div></div>`};
const bars=(a,L)=>{const m=Math.max(...a,1);return `<div class="bs">${a.map((v,i)=>`<div class="bc"><b style="font-size:12px;color:#1F1A44">${n(v)}</b><div style="display:flex;flex-direction:column;justify-content:flex-end;height:96px;align-items:center"><i style="height:${Math.max(3,v/m*92)}px;background:#5B3FD0;border-radius:4px 4px 0 0"></i></div>${L[i]}</div>`).join('')}</div>`};
const sbd=m=>m.q<=0?'<span class="sb r">نفد</span>':m.q<=5?'<span class="sb p">قرب يخلص</span>':'<span class="sb g">متوفر</span>';
const ob=s=>`<span class="sb ${s=='ready'?'g':s=='cancelled'?'r':'p'}">${LB[s]||s}</span>`;
const catOpts=ks=>ks.map(k=>`<option value="${k}">${CM[k][0]}</option>`).join('');
const MK=['tab','cap','syr','crm','drp','inj','inh','sup','vit','care','baby','dev'],LK=['blood','sugar','liver','kidney','fat','heart','thyroid','hormone','urine','stool','immun','micro','tumor','other'];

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
 if(!cur||cur.kind!=kind||cur.id!=id){unsub.forEach(f=>f());unsub=[];INV={};TST={};ORDS=[];ST.f='all';cur={kind,id};
  if(kind=='pharmacy')unsub.push(onSnapshot(doc(db,'places',id,'meds','main'),s=>{INV=s.exists()?(s.data().m||{}):{};rr()},()=>{}));
  else{unsub.push(onSnapshot(doc(db,'places',id,'tests','main'),s=>{TST=s.exists()?(s.data().m||{}):{};rr()},()=>{}));
   unsub.push(onSnapshot(query(collection(db,'labOrders'),where('labId','==',id)),s=>{ORDS=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{}))}}
 const qi=$('q_in');ST.q=qi?qi.value.trim():'';ST.lim=40;rr()}
function rr(){if(!$('bz')||!cur)return;if(cur.kind=='pharmacy'){pK();pF();pL();pD()}else{lK();lF();lL();lT();lD()}}
const pxEl=$('px');
if(pxEl){new MutationObserver(scan).observe(pxEl,{childList:true});pxEl.addEventListener('input',e=>{if(e.target&&e.target.id==='q_in'&&$('bz')){ST.q=e.target.value.trim();ST.lim=40;if(cur&&cur.kind=='pharmacy')pL();else if(cur){lL();lT()}}})}
const mref=()=>doc(db,'places',cur.id,'meds','main'),tref=()=>doc(db,'places',cur.id,'tests','main');
const more=()=>{ST.lim+=40;if(cur&&cur.kind=='pharmacy')pL();else lT()};

/* ---- الصيدلية ---- */
const shellP=()=>`<div id="bz_k"></div><div class="cdp"><h5>إضافة دواء للمخزن</h5><label>اسم الدواء</label><input id="bz_n" placeholder="مثال: بنادول إكسترا"><label>النوع</label><select id="bz_t">${catOpts(MK)}</select><div style="display:flex;gap:10px"><div style="flex:1"><label>السعر (جنيه)</label><input id="bz_p" type="number" inputmode="decimal"></div><div style="flex:1"><label>الكمية</label><input id="bz_c" type="number" inputmode="numeric"></div></div><button class="pbtn" onclick="BZ.addMed()">إضافة للمخزن</button></div><div class="cdp" id="tb"><h5>مخزن الأدوية <span id="bz_cnt" style="font-size:13px;color:#6E67A0"></span></h5><div class="sc" id="bz_f" style="margin-bottom:8px"></div><div id="bz_l"></div></div><div id="bz_d"></div>`;
function pK(){const el=$('bz_k');if(!el)return;const M=meds(),tot=M.length,out=M.filter(m=>m.q<=0).length,low=M.filter(m=>m.q>0&&m.q<=5).length,ok=tot-out-low,val=M.reduce((s,m)=>s+(+m.p||0)*(+m.q||0),0);
 el.innerHTML=`<div class="rowh"><b style="font-size:20px">لوحة الصيدلية</b><span class="pill2 on">💊 المخزن</span></div><div class="cdp"><h5>حالة المخزن</h5><div style="display:flex;gap:14px;align-items:center">${donut([ok,low,out],['#16A06A','#F5B83D','#E0527A'],n(tot)+'<br><small style="font-size:11px">صنف</small>')}<div style="flex:1;font-size:14px;line-height:2.1"><span style="color:#16A06A">● متوفر ${n(ok)}</span><br><span style="color:#D99A1E">● قرب يخلص ${n(low)}</span><br><span style="color:#E0527A">● نفد ${n(out)}</span></div></div><div class="kpi3" style="margin-top:12px">${k3(n(tot),'إجمالي الأصناف')}${k3(n(ok+low),'متوفر')}${k3(n(out),'نفد')}</div><p style="font-size:13px;color:#6E67A0;margin:10px 0 0">قيمة المخزون: <b>${n(val)} ج</b></p></div>`}
function pF(){const el=$('bz_f');if(!el)return;const M=meds(),c={all:M.length,ok:M.filter(m=>m.q>5).length,low:M.filter(m=>m.q>0&&m.q<=5).length,out:M.filter(m=>m.q<=0).length},N={all:'الكل',ok:'متوفر',low:'قرب يخلص',out:'نفد'};
 el.innerHTML=Object.keys(N).map(k=>`<button class="chip${ST.f==k?' on':''}" onclick="BZ.f('${k}')">${N[k]} (${n(c[k])})</button>`).join('')}
function pL(){const el=$('bz_l');if(!el)return;const q=norm(ST.q),f=ST.f;
 const L=meds().filter(m=>(!q||norm(m.n).includes(q))&&(f=='all'||(f=='ok'&&m.q>5)||(f=='low'&&m.q>0&&m.q<=5)||(f=='out'&&m.q<=0))).sort((a,b)=>a.n>b.n?1:-1);
 const c=$('bz_cnt');if(c)c.textContent=n(L.length)+' صنف';
 el.innerHTML=L.slice(0,ST.lim).map(m=>`<div class="li">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]} · <a href="#" style="color:#5B3FD0;text-decoration:none" onclick="BZ.price('${m.id}');return false">${n(m.p||0)} ج ✏️</a></small> ${sbd(m)}</div><div class="bzr"><button class="bt no" onclick="BZ.q('${m.id}',-1)">−</button><b>${n(m.q||0)}</b><button class="bt ok" onclick="BZ.q('${m.id}',1)">+</button></div><button class="bt no" onclick="BZ.del('${m.id}')">🗑</button></div>`).join('')+(L.length>ST.lim?`<button class="pbtn" onclick="BZ.more()">عرض المزيد (${n(L.length-ST.lim)})</button>`:'')||'<p style="color:#6E67A0">مفيش أصناف.</p>'}
function pD(){const el=$('bz_d');if(!el)return;const M=meds();if(!M.length){el.innerHTML='';return}
 const id=cur.id,S=M.slice().sort((a,b)=>hv(a.n+id)-hv(b.n+id)).slice(0,5),A=S.map(m=>[m.n,Math.round(10+hv(m.n+id+'s')*60)]).sort((a,b)=>b[1]-a[1]),B=S.map(m=>[m.n,Math.round(4+hv(m.n+id+'r')*30)]).sort((a,b)=>b[1]-a[1]),r=dm(id+'m'),mv=[...Array(7)].map(()=>Math.round(5+r()*30)),days=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'];
 el.innerHTML=`<div class="cdp"><h5>الأكثر بحثاً <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${A.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} بحث</b></div>`).join('')}</div><div class="cdp"><h5>الأكثر طلباً <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${B.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} طلب</b></div>`).join('')}</div><div class="cdp"><h5>حركة المخزون (آخر ٧ أيام) <span style="font-size:12px;color:#6E67A0">أرقام تجريبية</span></h5>${bars(mv,days)}<p style="font-size:12px;color:#6E67A0;margin:8px 0 0">الأرقام دي تجريبية لحد ما المرضى يبدأوا يبحثوا ويطلبوا من التطبيق.</p></div>`}
async function addMed(){const nm=$('bz_n').value.trim(),ps=$('bz_p').value,cs=$('bz_c').value,pr=+ps,q=Math.floor(+cs),ct=$('bz_t').value;
 if(nm.length<2){T('اكتب اسم الدواء');return}if(ps===''||!(pr>=0)){T('اكتب السعر');return}if(cs===''||!(q>=0)){T('اكتب الكمية');return}
 try{const ex=meds().find(m=>norm(m.n)==norm(nm));
  if(ex)await setDoc(mref(),{m:{[ex.id]:{q:(+ex.q||0)+q,p:pr}}},{merge:true});
  else await setDoc(mref(),{m:{['u'+Date.now().toString(36)]:{n:nm.slice(0,80),c:ct,q,p:pr}}},{merge:true});
  $('bz_n').value='';$('bz_p').value='';$('bz_c').value='';T('تمت الإضافة ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function qty(id,d){const m=INV[id];if(!m)return;try{await setDoc(mref(),{m:{[id]:{q:Math.max(0,(+m.q||0)+d)}}},{merge:true})}catch(e){T('حصلت مشكلة')}}
async function price(id){const m=INV[id]||(TST&&TST[id]);if(!m)return;const v=prompt('السعر الجديد (جنيه)',m.p);if(v===null)return;const p=+v;if(!(p>=0)||v.trim()===''){T('اكتب رقم صحيح');return}
 try{await setDoc(cur.kind=='pharmacy'?mref():tref(),{m:{[id]:{p}}},{merge:true});T('اتغير السعر ✓')}catch(e){T('حصلت مشكلة')}}
async function delItem(id){if(!confirm('تحذف الصنف ده؟'))return;try{await setDoc(cur.kind=='pharmacy'?mref():tref(),{m:{[id]:deleteField()}},{merge:true})}catch(e){T('حصلت مشكلة')}}

/* ---- المعمل ---- */
const shellL=()=>`<div id="bz_k"></div><div class="cdp" id="tb"><h5>طلبات التحاليل <span id="bz_cnt" style="font-size:13px;color:#6E67A0"></span></h5><div class="sc" id="bz_f" style="margin-bottom:8px"></div><div id="bz_l"></div></div><div class="cdp"><h5>قايمة التحاليل والأسعار</h5><label>اسم التحليل</label><input id="bz_tn" placeholder="مثال: صورة دم كاملة CBC"><label>النوع</label><select id="bz_tc">${catOpts(LK)}</select><label>السعر (جنيه)</label><input id="bz_tp" type="number" inputmode="decimal"><button class="pbtn" onclick="BZ.addTest()">إضافة للقايمة</button><div id="bz_t" style="margin-top:10px"></div></div><div id="bz_d"></div><div class="cdp"><h5>أدوات التجربة</h5><p style="font-size:13px;color:#6E67A0;margin:0">بتضيف طلبات تجريبية عشان تشوف المراحل والإحصائيات.</p><button class="pbtn" style="background:#16A06A" onclick="BZ.seedOrders()">ضيف طلبات تجريبية</button></div>`;
function lK(){const el=$('bz_k');if(!el)return;const O=ORDS,c=s=>O.filter(o=>o.status==s).length,nw=c('new'),pr=c('confirmed')+c('sampled')+c('processing'),rd=c('ready'),cx=c('cancelled'),rev=O.filter(o=>o.status!='cancelled').reduce((s,o)=>s+(+o.total||0),0);
 el.innerHTML=`<div class="rowh"><b style="font-size:20px">لوحة المعمل</b><span class="pill2 on">🔬 الطلبات</span></div><div class="cdp"><h5>حالة الطلبات</h5><div style="display:flex;gap:14px;align-items:center">${donut([nw,pr,rd,cx],['#5B3FD0','#F5B83D','#16A06A','#E0527A'],n(O.length)+'<br><small style="font-size:11px">طلب</small>')}<div style="flex:1;font-size:14px;line-height:2"><span style="color:#5B3FD0">● جديدة ${n(nw)}</span><br><span style="color:#D99A1E">● قيد التنفيذ ${n(pr)}</span><br><span style="color:#16A06A">● جاهزة ${n(rd)}</span><br><span style="color:#E0527A">● ملغية ${n(cx)}</span></div></div><div class="kpi3" style="margin-top:12px">${k3(n(O.length),'إجمالي الطلبات')}${k3(n(rev)+' ج','الإيرادات')}${k3(n(tests().length),'تحاليل في القايمة')}</div></div>`}
function lF(){const el=$('bz_f');if(!el)return;const N=['all','new','confirmed','sampled','processing','ready','cancelled'];
 el.innerHTML=N.map(k=>`<button class="chip${ST.f==k?' on':''}" onclick="BZ.f('${k}')">${k=='all'?'الكل':LB[k]} (${n(k=='all'?ORDS.length:ORDS.filter(o=>o.status==k).length)})</button>`).join('')}
function lL(){const el=$('bz_l');if(!el)return;const q=norm(ST.q),f=ST.f;
 const L=ORDS.filter(o=>(f=='all'||o.status==f)&&(!q||norm(o.name).includes(q)||String(o.phone||'').includes(ST.q)||norm((o.tests||[]).join(' ')).includes(q))).sort((a,b)=>(b.at||0)-(a.at||0));
 const c=$('bz_cnt');if(c)c.textContent=n(L.length)+' طلب';
 el.innerHTML=L.map(o=>`<div class="li" style="align-items:flex-start"><div class="a">🧪</div><div class="x"><b>${esc(o.name)}</b>${o.demo?' <small>· تجريبي</small>':''}<br><small>${esc(o.phone)} · ${fdt(o.at||0)}</small><br><small>${esc((o.tests||[]).join('، '))}</small><br><b>${n(o.total||0)} ج</b> ${ob(o.status)}</div><div style="display:flex;flex-direction:column;gap:6px">${NXT[o.status]?`<button class="bt pp" onclick="BZ.next('${o.id}')">${LB[NXT[o.status]]} ←</button>`:''}${(o.status!='ready'&&o.status!='cancelled')?`<button class="bt no" onclick="BZ.cx('${o.id}')">إلغاء</button>`:''}<a class="bt ok" style="text-decoration:none;text-align:center" href="tel:${esc(o.phone)}">📞</a></div></div>`).join('')||'<p style="color:#6E67A0">مفيش طلبات في الحالة دي.</p>'}
function lT(){const el=$('bz_t');if(!el)return;const q=norm(ST.q);
 const L=tests().filter(t=>!q||norm(t.n).includes(q)).sort((a,b)=>a.n>b.n?1:-1);
 el.innerHTML=L.slice(0,ST.lim).map(t=>`<div class="li">${mth(t)}<div class="x"><b>${esc(t.n)}</b><br><small>${(CM[t.c]||[''])[0]} · <a href="#" style="color:#5B3FD0;text-decoration:none" onclick="BZ.price('${t.id}');return false">${n(t.p||0)} ج ✏️</a></small></div><button class="bt no" onclick="BZ.del('${t.id}')">🗑</button></div>`).join('')+(L.length>ST.lim?`<button class="pbtn" onclick="BZ.more()">عرض المزيد (${n(L.length-ST.lim)})</button>`:'')||'<p style="color:#6E67A0">القايمة فاضية.</p>'}
function lD(){const el=$('bz_d');if(!el)return;const O=ORDS.filter(o=>o.status!='cancelled');
 if(!ORDS.length){el.innerHTML='<div class="cdp"><h5>الإحصائيات</h5><p style="color:#6E67A0;margin:0">هتظهر هنا أول ما توصل طلبات.</p></div>';return}
 const days=[],cnt=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);days.push(d.toLocaleDateString('ar-EG',{weekday:'short'}));const k=key(d);cnt.push(O.filter(o=>o.at&&key(new Date(o.at))==k).length)}
 const M={};O.forEach(o=>(o.tests||[]).forEach(t=>M[t]=(M[t]||0)+1));const top=Object.entries(M).sort((a,b)=>b[1]-a[1]).slice(0,5);
 el.innerHTML=`<div class="cdp"><h5>الطلبات آخر ٧ أيام</h5>${bars(cnt,days)}</div><div class="cdp"><h5>أكتر التحاليل طلباً</h5>${top.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])} مرة</b></div>`).join('')||'<p style="color:#6E67A0;margin:0">لسه مفيش بيانات.</p>'}</div>`}
async function addTest(){const nm=$('bz_tn').value.trim(),ps=$('bz_tp').value,pr=+ps,ct=$('bz_tc').value;
 if(nm.length<2){T('اكتب اسم التحليل');return}if(ps===''||!(pr>=0)){T('اكتب السعر');return}
 try{await setDoc(tref(),{m:{['u'+Date.now().toString(36)]:{n:nm.slice(0,80),c:ct,p:pr}}},{merge:true});$('bz_tn').value='';$('bz_tp').value='';T('تمت الإضافة ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function seedOrders(){const TS=tests();if(!cur||!U)return;if(!TS.length){T('القايمة فاضية. شغّل صفحة التعبئة الأول');return}
 try{const p=PLC.find(x=>x.id==cur.id)||{},r=dm(cur.id+Date.now()),NM=['أحمد علي','سارة محمود','محمد حسن','منى إبراهيم','خالد السيد','هدى فؤاد','يوسف عثمان'],ST_=['new','new','confirmed','sampled','processing','ready','ready'],b=writeBatch(db);
  NM.forEach((nm,i)=>{const k=1+Math.floor(r()*3),T_=TS.slice().sort(()=>r()-.5).slice(0,k);b.set(doc(collection(db,'labOrders')),{uid:U.uid,labId:cur.id,labName:p.name||'',name:nm,phone:'01'+[0,1,2,5][Math.floor(r()*4)]+String(Math.floor(r()*1e8)).padStart(8,'0'),tests:T_.map(t=>t.n),total:T_.reduce((s,t)=>s+(+t.p||0),0),status:ST_[i],at:Date.now()-Math.floor(r()*6*86400000),demo:true})});
  await b.commit();T('اتضافت ٧ طلبات تجريبية ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function nextO(id){const o=ORDS.find(x=>x.id==id);if(!o||!NXT[o.status])return;try{await updateDoc(doc(db,'labOrders',id),{status:NXT[o.status]})}catch(e){T('حصلت مشكلة')}}
async function cxO(id){if(!confirm('تلغي الطلب ده؟'))return;try{await updateDoc(doc(db,'labOrders',id),{status:'cancelled'})}catch(e){T('حصلت مشكلة')}}

/* ===== جهة المريض ===== */
function modal(h){let m=$('bzm');if(!m){m=document.createElement('div');m.id='bzm';m.className='mdb';m.style.zIndex='50';m.onclick=closeM;document.body.appendChild(m)}m.innerHTML=`<div class="mds" style="max-height:88vh;overflow:auto" onclick="event.stopPropagation()">${h}</div>`}
function closeM(){const m=$('bzm');if(m)m.remove();unMine&&unMine();unMine=null}
async function invOf(pid){const c=MC[pid];if(c&&Date.now()-c.t<60000)return c.l;const s=await getDoc(doc(db,'places',pid,'meds','main'));const l=s.exists()?arr(s.data().m):[];MC[pid]={t:Date.now(),l};return l}
function med(){SPR='';modal(`<h3>🔎 دوّر على دوائك في كل الصيدليات</h3><input id="bzs" placeholder="اكتب اسم الدواء" oninput="BZ.s()" autocomplete="off"><div id="bzs_r" class="sub" style="margin-top:10px">اكتب اسم الدواء وهتشوف مين عنده وبكام.</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);setTimeout(()=>{const i=$('bzs');i&&i.focus()},60)}
let sT=null;function s(){clearTimeout(sT);sT=setTimeout(doSearch,300)}
async function doSearch(){const i=$('bzs'),box=$('bzs_r');if(!i||!box)return;const q=norm(i.value);if(q.length<2){box.textContent='اكتب اسم الدواء وهتشوف مين عنده وبكام.';return}
 box.textContent='بندوّر...';const W=window.S||{};
 const phs=PLC.filter(x=>x.type=='ph'&&x.active!==false&&(!W.vil||x.village==W.vil)),R=[];
 await Promise.all(phs.map(async p=>{try{(await invOf(p.id)).forEach(m=>{if(norm(m.n).includes(q))R.push({m,p})})}catch(e){}}));
 R.sort((a,b)=>((b.m.q>0)-(a.m.q>0))||((a.m.p||0)-(b.m.p||0)));
 const el=$('bzs_r');if(!el)return;
 el.innerHTML=R.length?R.slice(0,30).map(({m,p})=>`<div class="bk"><div class="r"><b>${esc(m.n)}</b>${sbd(m)}</div><div class="sub">${n(m.p||0)} ج</div><div class="sub">💊 ${esc(p.name)} · ${esc(p.village||'')}</div><div class="acts"><button class="sm" onclick="BZ.close();BZ.prof('${p.id}')">شوف الصيدلية</button><a class="sm" href="tel:${esc(p.phone||'')}">📞 اتصال</a><a class="sm" target="_blank" rel="noopener" href="https://wa.me/${wa(p.phone)}">واتساب</a></div></div>`).join(''):'مفيش صيدلية عندها الدواء ده دلوقتي. جرّب اسم تاني.'}

/* بروفايل الصيدلية / المعمل */
async function prof(pid){const p=PLC.find(x=>x.id==pid);if(!p)return;
 PR={p,kind:p.type=='lb'?'lab':'ph',items:null,f:'all',c:'all',q:'',lim:40,sel:new Set()};
 let ov=$('bzp');if(!ov){ov=document.createElement('div');ov.id='bzp';document.body.appendChild(ov)}
 ov.style.display='block';ov.scrollTop=0;history.pushState({v:'bzp'},'');drawProf();
 try{const s=await getDoc(doc(db,'places',pid,PR.kind=='lab'?'tests':'meds','main'));if(PR&&PR.p.id==pid)PR.items=s.exists()?arr(s.data().m):[]}catch(e){if(PR)PR.items=[]}
 drawList()}
function drawProf(){const ov=$('bzp');if(!ov||!PR)return;const p=PR.p,lab=PR.kind=='lab';
 const hrs=p.open24?'مفتوحة ٢٤ ساعة':(p.from!=null?`يومياً من ${hh(p.from)} إلى ${hh(p.to)}`:'كلّمهم عشان تعرف المواعيد');
 const q=encodeURIComponent((p.village||'')+' '+(p.place||'')+' المنيا');
 ov.innerHTML=`<div class="bzh">${art(p)}<div style="position:absolute;top:14px;left:14px"><button class="rb" style="background:rgba(0,0,0,.38)" aria-label="رجوع" onclick="BZ.pback()">›</button></div></div>
 <div class="bzi"><h2>${esc(p.name)}</h2><div class="sub">📍 ${esc(p.village||'')}${p.place?' · '+esc(p.place):''}</div><div class="sub">🕒 ${hrs}</div>${p.open24?'<span class="b24" style="display:inline-block;margin-top:6px">مفتوحة ٢٤ ساعة</span>':''}
 <div class="rw"><a href="tel:${esc(p.phone||'')}">📞 اتصال</a><a target="_blank" rel="noopener" href="https://wa.me/${wa(p.phone)}">💬 واتساب</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">🗺️ الموقع</a></div>
 ${lab?'':`<button class="btn" style="margin-top:10px" onclick="window.rx&&rx('${p.id}')">📷 صوّر الروشتة أو علبة الدواء وابعتها للصيدلي</button>`}</div>
 <div class="sec"><div class="sh"><span class="si">${lab?'🧬':'💊'}</span><b>${lab?'التحاليل والأسعار':'الأدوية المتاحة'}</b></div><input id="bzp_q" placeholder="${lab?'ابحث عن تحليل':'ابحث باسم الدواء'}" oninput="BZ.pq(this.value)" autocomplete="off"><div id="bzp_f" class="chips" style="padding:10px 0 0"></div><div id="bzp_c" class="chips" style="padding:8px 0 0"></div><div id="bzp_l" style="margin-top:8px"><p class="sub">بنحمّل...</p></div></div><div id="bzp_ft"></div>${lab?'<div id="bzp_bar"></div>':''}`}
function drawList(){const ov=$('bzp');if(!ov||!PR||PR.items==null)return;const I=PR.items,lab=PR.kind=='lab',f=$('bzp_f'),cc=$('bzp_c'),l=$('bzp_l');if(!l)return;
 if(!I.length){l.innerHTML=`<p class="sub">${lab?'المعمل لسه ما سجّلش قايمة التحاليل.':'الصيدلية لسه ما سجّلت أدويتها.'} كلّمهم مباشرة.</p>`;f.innerHTML=cc.innerHTML='';ftr();return}
 if(!lab){const c={all:I.length,ok:I.filter(m=>m.q>5).length,low:I.filter(m=>m.q>0&&m.q<=5).length,out:I.filter(m=>m.q<=0).length},N={all:'الكل',ok:'متوفر',low:'قرب يخلص',out:'نفد'};
  f.innerHTML=Object.keys(N).map(k=>`<button class="chip${PR.f==k?' on':''}" onclick="BZ.pf('${k}')">${N[k]} (${n(c[k])})</button>`).join('')}else f.innerHTML='';
 const cs=[...new Set(I.map(x=>x.c))].filter(k=>CM[k]);
 cc.innerHTML=`<button class="chip${PR.c=='all'?' on':''}" onclick="BZ.pc('all')">كل الأنواع</button>`+cs.map(k=>`<button class="chip${PR.c==k?' on':''}" onclick="BZ.pc('${k}')">${CM[k][1]} ${CM[k][0]}</button>`).join('');
 const q=norm(PR.q),L=I.filter(m=>(!q||norm(m.n).includes(q))&&(PR.c=='all'||m.c==PR.c)&&(lab||PR.f=='all'||(PR.f=='ok'&&m.q>5)||(PR.f=='low'&&m.q>0&&m.q<=5)||(PR.f=='out'&&m.q<=0))).sort((a,b)=>lab?(a.n>b.n?1:-1):((b.q>0)-(a.q>0))||(a.n>b.n?1:-1));
 l.innerHTML=L.slice(0,PR.lim).map(m=>lab?`<label class="pi" style="cursor:pointer">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]}</small></div><b>${n(m.p||0)} ج</b><input type="checkbox" style="width:auto" ${PR.sel.has(m.id)?'checked':''} onchange="BZ.sel('${m.id}',this.checked)"></label>`:`<div class="pi">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]} · ${n(m.p||0)} ج${m.q>0&&m.q<=5?' · باقي '+n(m.q):''}</small></div>${sbd(m)}</div>`).join('')+(L.length>PR.lim?`<button class="btn ghost" onclick="BZ.pmore()">عرض المزيد (${n(L.length-PR.lim)})</button>`:'')||'<p class="sub">مفيش نتائج.</p>';
 ftr();bar()}
function ftr(){const s=$('bzp_ft');if(!s||s.dataset.d)return;const f=document.querySelector('#app .ft');if(f){const c=f.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.style.paddingBottom='24px';s.appendChild(c);s.dataset.d='1'}}
function bar(){const b=$('bzp_bar');if(!b||!PR||PR.kind!='lab')return;const L=[...PR.sel].map(id=>PR.items.find(x=>x.id==id)).filter(Boolean),t=L.reduce((s,x)=>s+(+x.p||0),0);
 b.innerHTML=L.length?`<div class="pbar"><div><b>${n(L.length)} تحليل</b><br><small>الإجمالي ${n(t)} ج</small></div><button class="btn" onclick="BZ.order()">اطلب التحاليل</button></div>`:''}
function closeProf(){const ov=$('bzp');if(ov)ov.style.display='none';PR=null}
function pback(){const ov=$('bzp');if(ov&&ov.style.display=='block')history.back();else closeProf()}
addEventListener('popstate',()=>{const ov=$('bzp');if(ov&&ov.style.display=='block')closeProf()});
const nvEl=$('nv');if(nvEl)nvEl.addEventListener('click',()=>{if(PR)closeProf()},true);
function order(){if(!PR||!PR.sel.size)return;modal(`<h3>🧪 ابعت الطلب لـ ${esc(PR.p.name)}</h3><label>الاسم</label><input id="bzo_n" value="${esc(ls('n'))}"><label>رقم الموبايل</label><input id="bzo_p" type="tel" inputmode="tel" value="${esc(ls('p'))}"><button class="btn" onclick="BZ.send()">ابعت الطلب</button><button class="btn ghost" onclick="BZ.close()">إلغاء</button><p class="err" id="bzo_e"></p>`)}
async function send(){const er=$('bzo_e');if(!PR||!U){if(er)er.textContent='استنى ثانية وجرّب تاني.';return}
 const nm=$('bzo_n').value.trim(),ph=$('bzo_p').value.trim().replace(/[\s-]/g,''),L=[...PR.sel].map(id=>PR.items.find(x=>x.id==id)).filter(Boolean);
 if(!L.length){er.textContent='اختار تحليل.';return}if(nm.length<2){er.textContent='اكتب اسمك.';return}if(!/^\d{8,15}$/.test(ph)){er.textContent='اكتب رقم موبايل صحيح.';return}
 er.textContent='بنبعت الطلب...';
 try{await addDoc(collection(db,'labOrders'),{uid:U.uid,labId:PR.p.id,labName:PR.p.name||'',name:nm,phone:ph,tests:L.map(t=>t.n),total:L.reduce((s,t)=>s+(+t.p||0),0),status:'new',at:Date.now()});ls('n',nm);ls('p',ph);PR.sel.clear();drawList();
  modal(`<h3>تم إرسال الطلب ✓</h3><p class="sub">المعمل هيأكد معاك، وتتابع حالة طلبك من "طلباتي".</p><button class="btn" onclick="BZ.mine()">طلباتي</button><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`)}
 catch(e){er.textContent='الطلب مبعتش. جرّب تاني.'}}
function mine(){if(!U){T('استنى ثانية وجرّب تاني');return}unMine&&unMine();
 modal(`<h3>🧪 طلبات التحاليل بتاعتي</h3><div id="bzmn" class="sub">بنحمّل...</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);
 unMine=onSnapshot(query(collection(db,'labOrders'),where('uid','==',U.uid)),s=>{const L=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at||0)-(a.at||0)),el=$('bzmn');if(!el)return;
  el.innerHTML=L.map(o=>`<div class="bk"><div class="r"><b>${esc(o.labName||'معمل')}</b>${ob(o.status)}</div><div class="sub">${esc((o.tests||[]).join('، '))}</div><div class="sub">${n(o.total||0)} ج · ${fdt(o.at||0)}</div></div>`).join('')||'مفيش طلبات لسه.'},()=>{const el=$('bzmn');if(el)el.textContent='مش قادر أحمّل الطلبات.'})}
function inject(){const W=window.S;if(!W||W.view!='places')return;const pl=$('pl');if(!pl)return;
 if(!$('bzTop')){const d=document.createElement('div');d.id='bzTop';d.className='pad';d.innerHTML=W.pt=='ph'?'<button class="btn" style="margin:6px 0 0" onclick="BZ.med()">🔎 دوّر على دواء في كل الصيدليات</button>':W.pt=='lb'?'<button class="btn ghost" style="margin:6px 0 0" onclick="BZ.mine()">🧪 طلبات التحاليل بتاعتي</button>':'';if(d.innerHTML)pl.parentNode.insertBefore(d,pl)}
 if(W.pt!='ph'&&W.pt!='lb')return;
 pl.querySelectorAll('.pc:not([data-b])').forEach(c=>{const nm=((c.querySelector('.inf b')||{}).textContent||'').trim(),loc=(c.querySelector('.loc')||{}).textContent||'';
  const p=PLC.find(x=>x.type==W.pt&&x.name==nm&&loc.includes(x.village))||PLC.find(x=>x.type==W.pt&&x.name==nm);if(!p)return;c.dataset.b='1';
  const th=c.querySelector('.pl');if(th){th.className='pl bzth';th.removeAttribute('style');th.innerHTML=art(p)}
  c.classList.add('bzc');c.insertAdjacentHTML('beforeend',`<span class="dcb bzb">${W.pt=='lb'?'شوف المعمل':'شوف الصيدلية'} ←</span>`);
  c.onclick=e=>{if(e.target.closest('a,button'))return;prof(p.id)}})}
const appEl=$('app');if(appEl)new MutationObserver(inject).observe(appEl,{childList:true,subtree:true});

window.BZ={addMed,q:qty,del:delItem,price,more,f:k=>{ST.f=k;ST.lim=40;if(cur&&cur.kind=='pharmacy'){pF();pL()}else{lF();lL()}},addTest,seedOrders,next:nextO,cx:cxO,med,s,send,mine,close:closeM,prof,pback,pq:v=>{if(PR){PR.q=v;PR.lim=40;drawList()}},pf:k=>{if(PR){PR.f=k;PR.lim=40;drawList()}},pc:k=>{if(PR){PR.c=k;PR.lim=40;drawList()}},pmore:()=>{if(PR){PR.lim+=40;drawList()}},sel:(id,on)=>{if(!PR)return;on?PR.sel.add(id):PR.sel.delete(id);bar()},order};
