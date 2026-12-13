import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,getDocs,setDoc,addDoc,updateDoc,deleteField,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app),ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const fdt=t=>new Date(t).toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const tmn=m=>{const h=Math.floor(m/60),mi=m%60;return n(h%12||12)+':'+(mi<10?'٠':'')+n(mi)+' '+(h<12?'ص':'م')};
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const wa=p=>{p=String(p||'').replace(/\D/g,'');return p[0]=='0'?'2'+p:p};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem('bz_'+k)||'';localStorage.setItem('bz_'+k,v)}catch(e){return ''}};
function dm(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const hv=s=>dm(s)();
const hh=h=>h>=24?'١٢ منتصف الليل':n(h%12||12)+':٠٠ '+(h<12?'ص':'م');
const arr=m=>Object.entries(m||{}).map(([id,v])=>({id,...v}));
const MS=864e5;
const DS=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'],DN=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],DGN=[6,0,1,2,3,4,5];
const addD=(ms,i)=>{const d=new Date(ms);d.setDate(d.getDate()+i);return d.getTime()};
function rng(p,k){const d=new Date(k+'T00:00:00');let s,e;if(p=='d'){s=d.getTime();e=addD(s,1)}else if(p=='w'){s=addD(d.getTime(),-((d.getDay()+1)%7));e=addD(s,7)}else{s=new Date(d.getFullYear(),d.getMonth(),1).getTime();e=new Date(d.getFullYear(),d.getMonth()+1,1).getTime()}return[s,e]}
const CM={tab:['أقراص','💊'],cap:['كبسولات','💊'],syr:['شراب','🧴'],crm:['كريمات ومراهم','🧴'],drp:['نقط','💧'],inj:['حقن','💉'],inh:['بخاخات','🌬️'],sup:['لبوس','🔹'],vit:['فيتامينات ومكملات','🍊'],care:['عناية شخصية','🧼'],baby:['أطفال ورضع','🍼'],dev:['مستلزمات طبية','🩹'],blood:['دم','🩸'],sugar:['سكر','🍬'],liver:['كبد وفيروسات','🧪'],kidney:['كلى وأملاح','💧'],fat:['دهون','🧈'],heart:['قلب والتهابات','❤️'],thyroid:['غدة درقية','🦋'],hormone:['هرمونات وفيتامينات','⚗️'],urine:['بول','🧪'],stool:['براز','🧫'],immun:['مناعة','🛡️'],micro:['مزارع وميكروبات','🦠'],tumor:['دلالات أورام','🎗️'],other:['أخرى','🔬'],xray:['أشعة عادية','🩻'],sono:['سونار','🔊'],ct:['أشعة مقطعية','🌀'],mri:['رنين مغناطيسي','🧲'],xo:['فحوصات أخرى','📋']};
const KN={ph:{nm:'الصيدلية',pl:'الأدوية',ic:'💊',go:'شوف الصيدلية',kd:'pharmacy'},lb:{nm:'المعمل',pl:'التحاليل والأسعار',ic:'🧬',go:'شوف المعمل',kd:'lab'},xr:{nm:'المركز',pl:'الأشعة والسونار',ic:'🩻',go:'شوف المركز',kd:'xray'}};
const KM={pharmacy:'ph',lab:'lb',xray:'xr'};
const SL={ph:{new:'جديد',ready:'جاهز للاستلام',done:'تم البيع',cancelled:'ملغي'},lb:{new:'جديد',confirmed:'مؤكد',sampled:'تم أخذ العينة',processing:'قيد المعالجة',ready:'النتيجة جاهزة',cancelled:'ملغي'},xr:{new:'جديد',confirmed:'مؤكد',done:'تم',cancelled:'ملغي'}};
const SN={ph:{new:'ready',ready:'done'},lb:{new:'confirmed',confirmed:'sampled',sampled:'processing',processing:'ready'},xr:{new:'confirmed',confirmed:'done'}};
const FIN={ph:'done',lb:'ready',xr:'done'};
const mth=it=>{const h=Math.floor(hv(it.n)*360);return `<span class="mth" style="background:linear-gradient(135deg,hsl(${h},75%,93%),hsl(${h},65%,82%))">${(CM[it.c]||['','💊'])[1]}</span>`};
const PAL=[['#0E8F6B','#DFF5EC'],['#2B93D1','#E1F1FB'],['#6D4DE0','#ECE7FF'],['#D6455D','#FCE6EB'],['#E08A12','#FDF0D9'],['#0D8A8F','#DDF4F3']],BX=['#F59E0B','#2B93D1','#16A06A','#E0527A','#7C4DFF','#fff'];
function art(p){const r=dm('art'+p.id),pal=PAL[Math.floor(r()*PAL.length)],a=pal[0];
 let s=`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="${pal[1]}"/><circle cx="${50+Math.floor(r()*30)}" cy="38" r="20" fill="#fff" opacity=".75"/><circle cx="${240+Math.floor(r()*50)}" cy="52" r="14" fill="#fff" opacity=".65"/><rect y="172" width="320" height="28" fill="#C9D5DA"/><rect x="28" y="84" width="264" height="90" rx="4" fill="#fff"/><rect x="28" y="78" width="264" height="10" fill="${a}"/>`;
 for(let i=0;i<11;i++)s+=`<path d="M${28+i*24} 88h24l-4 16h-16z" fill="${i%2?'#fff':a}"/>`;
 s+=`<rect x="92" y="28" width="136" height="44" rx="10" fill="${a}"/>`;
 s+=p.type=='lb'?`<path d="M152 34h16v14l12 20h-40l12-20z" fill="#fff"/><path d="M144 62h32l4 6h-40z" fill="${a}" opacity=".45"/><circle cx="160" cy="57" r="2.5" fill="${a}"/>`:p.type=='xr'?`<rect x="140" y="34" width="40" height="32" rx="4" fill="#fff"/><path d="M160 38v24M151 44h18M151 52h18M151 60h18" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`:`<rect x="150" y="34" width="20" height="36" rx="3" fill="#fff"/><rect x="142" y="42" width="36" height="20" rx="3" fill="#fff"/>`;
 [[44,76],[200,76]].forEach(w=>{s+=`<rect x="${w[0]}" y="110" width="${w[1]}" height="54" rx="4" fill="${pal[1]}"/><path d="M${w[0]} 130h${w[1]}M${w[0]} 148h${w[1]}" stroke="${a}" stroke-opacity=".35" stroke-width="2"/>`;
  for(let k=0;k<2;k++)for(let j=0;j<6;j++)s+=`<rect x="${w[0]+5+j*12}" y="${k?132:114}" width="9" height="14" rx="1.5" fill="${BX[Math.floor(r()*BX.length)]}"/>`});
 s+=`<rect x="138" y="112" width="44" height="62" rx="3" fill="${a}"/><rect x="144" y="118" width="32" height="30" rx="2" fill="#fff" opacity=".35"/><circle cx="174" cy="146" r="2.5" fill="#fff"/><circle cx="20" cy="168" r="13" fill="#16A06A" opacity=".8"/><circle cx="304" cy="168" r="13" fill="#16A06A" opacity=".8"/></svg>`;return s}
const css=document.createElement('style');css.textContent=`.ft{margin-top:64px!important}
.bzr{display:flex;align-items:center;gap:6px}.bzr b{min-width:26px;text-align:center}
.mth{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;font-size:22px;flex:none}
.bzc{flex-wrap:wrap;cursor:pointer}.bzc .bzth{width:84px;height:84px;border-radius:18px;overflow:hidden;padding:0;flex:none;background:none!important;display:block}.bzc .bzth svg{width:100%;height:100%;display:block}.bzb{flex:0 0 100%;margin-top:6px}
#bzp,#bzP{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:35;background:var(--bg);overflow:auto;max-width:480px;margin:0 auto;display:none}
#bzP{z-index:36;background:#F4F1FF}
.bzh{position:relative;aspect-ratio:16/10;border-radius:0 0 34px 34px;overflow:hidden}.bzh svg{width:100%;height:100%;display:block}
.bzh .ov{position:absolute;left:0;right:0;bottom:0;padding:50px 18px 40px;color:#fff;background:linear-gradient(transparent,rgba(0,60,62,.85));display:flex;flex-direction:column;gap:2px}.bzh .ov h1{margin:0;font-size:24px}
.pi{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}.pi:last-child{border:0}.pi .x{flex:1;min-width:0;line-height:1.45}.pi small{color:var(--mute)}
.pbar{position:sticky;bottom:0;background:var(--card);border-top:1px solid var(--line);padding:10px 18px;display:flex;align-items:center;gap:12px;z-index:3}.pbar .btn{margin:0;flex:1}
.bzhint{background:linear-gradient(100deg,#D7F5F1,#C4EEEB);border-radius:16px;padding:12px;margin:10px 0;color:#17323A}.bzhint button{margin-top:8px}`;document.head.appendChild(css);

let PLC=[],U=null,isA=false,cur=null,unsub=[],INV={},TST={},ORDS=[],unMine=null,PR=null,MC={},DCS=null;
const ST={f:'all',q:'',lim:40,p:'d',d:key(new Date()),os:'all',ol:30};
const meds=()=>arr(INV),tests=()=>arr(TST);
const k3=(a,l)=>`<div class="kp3"><b>${a}</b><small>${l}</small></div>`;
const donut=(v,col,ctr)=>{let a=0;const t=v.reduce((x,y)=>x+y,0);if(!t)return `<div class="dn" style="background:#EDE7FF"><div>${ctr}</div></div>`;const g=v.map((x,i)=>{const s=a;a+=x/t*100;return `${col[i]} ${s}% ${a}%`}).join(',');return `<div class="dn" style="background:conic-gradient(${g})"><div>${ctr}</div></div>`};
const bars=(a,L)=>{const m=Math.max(...a,1);return `<div class="bs">${a.map((v,i)=>`<div class="bc"><b style="font-size:11px;color:#1F1A44">${n(v)}</b><div style="display:flex;flex-direction:column;justify-content:flex-end;height:96px;align-items:center"><i style="height:${Math.max(3,v/m*92)}px;background:#5B3FD0;border-radius:4px 4px 0 0"></i></div>${L[i]}</div>`).join('')}</div>`};
const sbd=m=>m.q<=0?'<span class="sb r">نفد</span>':m.q<=5?'<span class="sb p">قرب يخلص</span>':'<span class="sb g">متوفر</span>';
const ob=(k,s)=>`<span class="sb ${s==FIN[k]?'g':s=='cancelled'?'r':'p'}">${(SL[k]||{})[s]||s}</span>`;
const catOpts=ks=>ks.map(k=>`<option value="${k}">${CM[k][0]}</option>`).join('');
const MK=['tab','cap','syr','crm','drp','inj','inh','sup','vit','care','baby','dev'],LK=['blood','sugar','liver','kidney','fat','heart','thyroid','hormone','urine','stool','immun','micro','tumor','other'],XK=['xray','sono','ct','mri','xo'];
const itx=o=>(o.items&&o.items.length)?o.items.map(i=>i.n+(i.q>1?' ×'+n(i.q):'')).join('، '):'حجز معاد بدون تحديد نوع';
const appt=o=>o.wd?` · 📅 ${new Date(o.wd+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'})}${o.wt!=null?' '+tmn(o.wt):''}`:'';
const tabs3=(c,fn)=>`<div class="sc" style="margin-bottom:10px">${[['d','يومي'],['w','أسبوعي'],['m','شهري']].map(t=>`<button class="pill2${c==t[0]?' on':''}" onclick="${fn}('${t[0]}')">${t[1]}</button>`).join('')}</div>`;

onSnapshot(collection(db,'places'),s=>{PLC=s.docs.map(x=>({id:x.id,...x.data()}));scan();inject()},()=>{});
onAuthStateChanged(auth,u=>{U=u;isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);scan();scanA()});

/* ===== لوحة المكان (صيدلية / معمل / مركز أشعة) ===== */
function scan(){const px=$('px');if(!px)return;const root=px.querySelector('.pn');if(!root||root.querySelector('#bz'))return;
 const ph=[...root.querySelectorAll('.cdp')].find(c=>{const h=c.querySelector('h5');return h&&(/تم اعتماد حسابك/.test(h.textContent)||/لوحة (الصيدلية|المعمل)/.test(h.textContent))});
 if(!ph)return;
 const kind=/الصيدلية/.test(ph.textContent)?'pharmacy':'lab';let id=null;
 if(isA){const nm=((root.querySelector('.ph2 b')||{}).textContent||'').trim();const c=PLC.find(x=>x.name==nm&&x.type==(kind=='lab'?'lb':'ph'));id=c&&c.id}else id=U&&U.uid;
 if(!id)return;
 ph.outerHTML=`<div id="bz"></div>`+(isA?'':'<div class="cdp"><button class="pbtn" style="margin:0" onclick="X_out()">تبديل الحساب</button></div>');
 $('bz').innerHTML=shell(KM[kind]);mount(kind,id);scanA()}
function openP(pid){const p=PLC.find(x=>x.id==pid);if(!p)return;let ov=$('bzP');if(!ov){ov=document.createElement('div');ov.id='bzP';document.body.appendChild(ov);ov.addEventListener('input',e=>{if(e.target&&e.target.id==='q_in')onQ(e.target.value)})}
 const k=p.type;ov.style.display='block';ov.scrollTop=0;
 ov.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="BZ.pclose()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">${esc(p.name)}</b><br><span style="font-size:13px;opacity:.9">${KN[k].nm} · ${esc(p.village||'')}</span></div></div><div class="sb2">🔍<input id="q_in" placeholder="ابحث..."></div></div><div id="bz"></div></div>`;
 $('bz').innerHTML=shell(k);mount(KN[k].kd,pid)}
function pclose(){const ov=$('bzP');if(ov){ov.style.display='none';ov.innerHTML=''}unsub.forEach(f=>f());unsub=[];cur=null}
function mount(kind,id){
 if(!cur||cur.kind!=kind||cur.id!=id){unsub.forEach(f=>f());unsub=[];INV={};TST={};ORDS=[];ST.f='all';ST.os='all';ST.ol=30;cur={kind,k:KM[kind],id};
  unsub.push(onSnapshot(doc(db,'places',id,kind=='pharmacy'?'meds':'tests','main'),s=>{const m=s.exists()?(s.data().m||{}):{};if(kind=='pharmacy')INV=m;else TST=m;rr()},()=>{}));
  unsub.push(onSnapshot(query(collection(db,'orders'),where('placeId','==',id)),s=>{ORDS=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at||0)-(a.at||0));rr()},()=>{}))}
 const qi=$('q_in');ST.q=qi?qi.value.trim():'';ST.lim=40;rr()}
function rr(){if(!$('bz')||!cur)return;oRender();if(cur.k=='ph'){pK();pF();pL()}else tL()}
function onQ(v){ST.q=v.trim();ST.lim=40;ST.ol=30;if(!$('bz')||!cur)return;oRender();if(cur.k=='ph')pL();else tL()}
const pxEl=$('px');
if(pxEl){new MutationObserver(()=>{scan();scanA()}).observe(pxEl,{childList:true});pxEl.addEventListener('input',e=>{if(e.target&&e.target.id==='q_in'&&$('bz'))onQ(e.target.value)})}
const mref=()=>doc(db,'places',cur.id,'meds','main'),tref=()=>doc(db,'places',cur.id,'tests','main'),iref=()=>cur.k=='ph'?mref():tref();
const more=()=>{ST.lim+=40;if(cur.k=='ph')pL();else tL()};
const shell=k=>k=='ph'?`<div id="bz_o"></div><div id="bz_k"></div><div class="cdp"><h5>إضافة دواء للمخزن</h5><label>اسم الدواء</label><input id="bz_n" placeholder="مثال: بنادول إكسترا"><label>النوع</label><select id="bz_t">${catOpts(MK)}</select><div style="display:flex;gap:10px"><div style="flex:1"><label>السعر (جنيه)</label><input id="bz_p" type="number" inputmode="decimal"></div><div style="flex:1"><label>الكمية</label><input id="bz_c" type="number" inputmode="numeric"></div></div><button class="pbtn" onclick="BZ.addItem()">إضافة للمخزن</button></div><div class="cdp"><h5>مخزن الأدوية <span id="bz_cnt" style="font-size:13px;color:#6E67A0"></span></h5><div class="sc" id="bz_f" style="margin-bottom:8px"></div><div id="bz_l"></div></div>`:`<div id="bz_o"></div><div class="cdp"><h5>قايمة ${KN[k].pl}</h5><label>الاسم</label><input id="bz_n" placeholder="${k=='lb'?'مثال: صورة دم كاملة CBC':'مثال: أشعة على الصدر'}"><label>النوع</label><select id="bz_t">${catOpts(k=='lb'?LK:XK)}</select><label>السعر (جنيه)</label><input id="bz_p" type="number" inputmode="decimal"><button class="pbtn" onclick="BZ.addItem()">إضافة للقايمة</button><div id="bz_t2" style="margin-top:10px"></div></div>`;

/* ---- الطلبات والإحصائيات (مشتركة) ---- */
function oRender(){const el=$('bz_o');if(!el||!cur)return;const k=cur.k,[s,e]=rng(ST.p,ST.d);
 const A=ORDS.filter(o=>o.at>=s&&o.at<e),V=A.filter(o=>o.status!='cancelled'),tot=V.reduce((a,o)=>a+(+o.total||0),0),cx=A.length-V.length;
 let ch='';
 if(ST.p!='d'){const b=[],L=[],step=ST.p=='w'?1:7,cnt=ST.p=='w'?7:Math.ceil((e-s)/MS/7);for(let i=0;i<cnt;i++){const a=addD(s,i*step),z=Math.min(addD(a,step),e);b.push(V.filter(o=>o.at>=a&&o.at<z).reduce((x,o)=>x+(+o.total||0),0));L.push(ST.p=='w'?DS[i]+'<br>'+n(new Date(a).getDate()):'أسبوع '+n(i+1))}
  ch=`<p class="ttl">المبيعات بالجنيه</p>${bars(b,L)}`}
 const SS=Object.keys(SL[k]),q=norm(ST.q);
 const F=A.filter(o=>(ST.os=='all'||o.status==ST.os)&&(!q||norm(o.name).includes(q)||String(o.phone||'').includes(ST.q)||norm(itx(o)).includes(q)));
 const M={};V.forEach(o=>(o.items||[]).forEach(i=>M[i.n]=(M[i.n]||0)+(+i.q||1)));const top=Object.entries(M).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const nb=o=>{const nx=SN[k][o.status];return (nx?`<button class="bt pp" onclick="BZ.ordNext('${o.id}')">${SL[k][nx]} ←</button>`:'')+((o.status!=FIN[k]&&o.status!='cancelled')?`<button class="bt no" onclick="BZ.ordCx('${o.id}')">إلغاء</button>`:'')};
 el.innerHTML=`<div class="rowh"><b style="font-size:20px">لوحة ${KN[k].nm}</b><span class="pill2 on">${KN[k].ic} الحجوزات</span></div>
 <div class="cdp"><h5>الحجوزات والمبيعات</h5>${tabs3(ST.p,'BZ.per')}<label>اختار أي يوم</label><input type="date" value="${ST.d}" onchange="BZ.dt(this.value)"><div class="kpi3" style="margin-top:12px">${k3(n(V.length),'عدد الحجوزات')}${k3(n(tot)+' ج','إجمالي المبيعات')}${k3(n(V.length?Math.round(tot/V.length):0)+' ج','متوسط الحجز')}</div>${ch}<p style="font-size:13px;color:#6E67A0;margin:10px 0 0">ملغية في الفترة دي: ${n(cx)} · الأرقام من حجوزات التطبيق${A.some(o=>o.demo)?' (فيها بيانات تجريبية)':''}</p></div>
 <div class="cdp" id="tb"><h5>تفاصيل الحجوزات <span style="font-size:13px;color:#6E67A0">${n(F.length)}</span></h5><div class="sc" style="margin-bottom:8px"><button class="chip${ST.os=='all'?' on':''}" onclick="BZ.os('all')">الكل (${n(A.length)})</button>${SS.map(x=>`<button class="chip${ST.os==x?' on':''}" onclick="BZ.os('${x}')">${SL[k][x]} (${n(A.filter(o=>o.status==x).length)})</button>`).join('')}</div>
 ${F.slice(0,ST.ol).map(o=>`<div class="li" style="align-items:flex-start"><div class="a">${KN[k].ic}</div><div class="x"><b>${esc(o.name)}</b>${o.demo?' <small>· تجريبي</small>':''}<br><small>${esc(o.phone)} · ${fdt(o.at||0)}${appt(o)}</small><br><small>${esc(itx(o))}</small><br><b>${n(o.total||0)} ج</b> <small>· ${o.pay=='vcash'?'فودافون كاش':'دفع في المكان'}</small> ${ob(k,o.status)}</div><div style="display:flex;flex-direction:column;gap:6px">${nb(o)}<a class="bt ok" style="text-decoration:none;text-align:center" href="tel:${esc(o.phone)}">📞</a></div></div>`).join('')||'<p style="color:#6E67A0">مفيش حجوزات في الفترة دي.</p>'}${F.length>ST.ol?`<button class="pbtn" onclick="BZ.oMore()">عرض المزيد (${n(F.length-ST.ol)})</button>`:''}</div>
 <div class="cdp"><h5>الأكثر طلباً في الفترة</h5>${top.map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0])}</b></div><b>${n(x[1])}</b></div>`).join('')||'<p style="color:#6E67A0;margin:0">لسه مفيش بيانات.</p>'}</div>`}
async function ordNext(id){const o=ORDS.find(x=>x.id==id);if(!o)return;const nx=SN[cur.k][o.status];if(!nx)return;
 try{await updateDoc(doc(db,'orders',id),{status:nx});
  if(cur.k=='ph'&&o.status=='new'){const m={};(o.items||[]).forEach(i=>{if(i.id&&INV[i.id])m[i.id]={q:Math.max(0,(+INV[i.id].q||0)-(+i.q||1))}});if(Object.keys(m).length)await setDoc(mref(),{m},{merge:true})}}catch(e){T('حصلت مشكلة')}}
async function ordCx(id){if(!confirm('تلغي الحجز ده؟'))return;try{await updateDoc(doc(db,'orders',id),{status:'cancelled'})}catch(e){T('حصلت مشكلة')}}

/* ---- مخزن الصيدلية ---- */
function pK(){const el=$('bz_k');if(!el)return;const M=meds(),tot=M.length,out=M.filter(m=>m.q<=0).length,low=M.filter(m=>m.q>0&&m.q<=5).length,ok=tot-out-low,val=M.reduce((s,m)=>s+(+m.p||0)*(+m.q||0),0);
 el.innerHTML=`<div class="cdp"><h5>حالة المخزن</h5><div style="display:flex;gap:14px;align-items:center">${donut([ok,low,out],['#16A06A','#F5B83D','#E0527A'],n(tot)+'<br><small style="font-size:11px">صنف</small>')}<div style="flex:1;font-size:14px;line-height:2.1"><span style="color:#16A06A">● متوفر ${n(ok)}</span><br><span style="color:#D99A1E">● قرب يخلص ${n(low)}</span><br><span style="color:#E0527A">● نفد ${n(out)}</span></div></div><p style="font-size:13px;color:#6E67A0;margin:10px 0 0">قيمة المخزون: <b>${n(val)} ج</b></p></div>`}
function pF(){const el=$('bz_f');if(!el)return;const M=meds(),c={all:M.length,ok:M.filter(m=>m.q>5).length,low:M.filter(m=>m.q>0&&m.q<=5).length,out:M.filter(m=>m.q<=0).length},N={all:'الكل',ok:'متوفر',low:'قرب يخلص',out:'نفد'};
 el.innerHTML=Object.keys(N).map(k=>`<button class="chip${ST.f==k?' on':''}" onclick="BZ.f('${k}')">${N[k]} (${n(c[k])})</button>`).join('')}
function pL(){const el=$('bz_l');if(!el)return;const q=norm(ST.q),f=ST.f;
 const L=meds().filter(m=>(!q||norm(m.n).includes(q))&&(f=='all'||(f=='ok'&&m.q>5)||(f=='low'&&m.q>0&&m.q<=5)||(f=='out'&&m.q<=0))).sort((a,b)=>a.n>b.n?1:-1);
 const c=$('bz_cnt');if(c)c.textContent=n(L.length)+' صنف';
 el.innerHTML=L.slice(0,ST.lim).map(m=>`<div class="li">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]} · <a href="#" style="color:#5B3FD0;text-decoration:none" onclick="BZ.price('${m.id}');return false">${n(m.p||0)} ج ✏️</a></small> ${sbd(m)}</div><div class="bzr"><button class="bt no" onclick="BZ.q('${m.id}',-1)">−</button><b>${n(m.q||0)}</b><button class="bt ok" onclick="BZ.q('${m.id}',1)">+</button></div><button class="bt no" onclick="BZ.del('${m.id}')">🗑</button></div>`).join('')+(L.length>ST.lim?`<button class="pbtn" onclick="BZ.more()">عرض المزيد (${n(L.length-ST.lim)})</button>`:'')||'<p style="color:#6E67A0">مفيش أصناف.</p>'}
function tL(){const el=$('bz_t2');if(!el)return;const q=norm(ST.q),L=tests().filter(t=>!q||norm(t.n).includes(q)).sort((a,b)=>a.n>b.n?1:-1);
 el.innerHTML=L.slice(0,ST.lim).map(t=>`<div class="li">${mth(t)}<div class="x"><b>${esc(t.n)}</b><br><small>${(CM[t.c]||[''])[0]} · <a href="#" style="color:#5B3FD0;text-decoration:none" onclick="BZ.price('${t.id}');return false">${n(t.p||0)} ج ✏️</a></small></div><button class="bt no" onclick="BZ.del('${t.id}')">🗑</button></div>`).join('')+(L.length>ST.lim?`<button class="pbtn" onclick="BZ.more()">عرض المزيد (${n(L.length-ST.lim)})</button>`:'')||'<p style="color:#6E67A0">القايمة فاضية.</p>'}
async function addItem(){const nm=$('bz_n').value.trim(),ps=$('bz_p').value,pr=+ps,ct=$('bz_t').value,ph=cur.k=='ph',cs=ph?$('bz_c').value:'0',q=Math.floor(+cs);
 if(nm.length<2){T('اكتب الاسم');return}if(ps===''||!(pr>=0)){T('اكتب السعر');return}if(ph&&(cs===''||!(q>=0))){T('اكتب الكمية');return}
 try{if(ph){const ex=meds().find(m=>norm(m.n)==norm(nm));if(ex){await setDoc(mref(),{m:{[ex.id]:{q:(+ex.q||0)+q,p:pr}}},{merge:true});$('bz_n').value=$('bz_p').value=$('bz_c').value='';T('تمت الإضافة ✓');return}}
  await setDoc(iref(),{m:{['u'+Date.now().toString(36)]:ph?{n:nm.slice(0,80),c:ct,q,p:pr}:{n:nm.slice(0,80),c:ct,p:pr}}},{merge:true});$('bz_n').value='';$('bz_p').value='';if(ph)$('bz_c').value='';T('تمت الإضافة ✓')}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
async function qty(id,d){const m=INV[id];if(!m)return;try{await setDoc(mref(),{m:{[id]:{q:Math.max(0,(+m.q||0)+d)}}},{merge:true})}catch(e){T('حصلت مشكلة')}}
async function price(id){const m=(cur.k=='ph'?INV:TST)[id];if(!m)return;const v=prompt('السعر الجديد (جنيه)',m.p);if(v===null)return;const p=+v;if(!(p>=0)||v.trim()===''){T('اكتب رقم صحيح');return}
 try{await setDoc(iref(),{m:{[id]:{p}}},{merge:true});T('اتغير السعر ✓')}catch(e){T('حصلت مشكلة')}}
async function delItem(id){if(!confirm('تحذف الصنف ده؟'))return;try{await setDoc(iref(),{m:{[id]:deleteField()}},{merge:true})}catch(e){T('حصلت مشكلة')}}

/* ===== إحصائيات الإدارة الشاملة ===== */
const A={p:'d',d:key(new Date()),O:[],B:[],ck:'',ct:0};
function scanA(){const px=$('px');if(!px||!isA)return;const root=px.querySelector('.pn');if(!root||!root.querySelector('.t4')||root.querySelector('#bza'))return;
 const hs=[...root.querySelectorAll('.cdp')].filter(c=>{const h=c.querySelector('h5');return h&&/حجوزات المنصة|حجوزات يوم معيّن/.test(h.textContent)});
 const box=document.createElement('div');box.id='bza';
 if(hs.length){hs[0].parentNode.insertBefore(box,hs[0]);hs.forEach(h=>h.style.display='none')}else{const t=root.querySelector('.t4');t.parentNode.insertBefore(box,t.nextSibling)}
 aLoad()}
async function aLoad(force){const box=$('bza');if(!box)return;const kk=A.p+A.d;if(!force&&A.ck==kk&&A.O.length+A.B.length>0&&Date.now()-A.ct<60000){aDraw();return}box.innerHTML=aHead()+'<div class="cdp"><p style="margin:0;color:#6E67A0">بنحمّل...</p></div>';
 const[s,e]=rng(A.p,A.d);
 try{if(!DCS)DCS=(await getDocs(collection(db,'doctors'))).docs.map(d=>({id:d.id,...d.data()}));
  A.O=(await getDocs(query(collection(db,'orders'),where('at','>=',s),where('at','<',e)))).docs.map(d=>({id:d.id,...d.data()}));
  A.B=(await getDocs(query(collection(db,'bookings'),where('date','>=',key(new Date(s))),where('date','<=',key(new Date(e-1)))))).docs.map(d=>d.data());
  A.ck=kk;A.ct=Date.now();aDraw()}catch(er){const b=$('bza');if(b)b.innerHTML=aHead()+'<div class="cdp"><p style="margin:0;color:#C2335A">مش قادر أحمّل الإحصائيات. اتأكد من القواعد (الخطوة ١).</p></div>'}}
const aHead=()=>`<div class="cdp"><h5>إحصائيات المنصة الشاملة</h5>${tabs3(A.p,'BZ.aper')}<label>اختار أي يوم</label><input type="date" value="${A.d}" onchange="BZ.adt(this.value)"></div>`;
function aDraw(){const box=$('bza');if(!box)return;const[s,e]=rng(A.p,A.d);let h=aHead();
 const dc=DCS.filter(d=>d.active!==false),D={},days=[];for(let t=s;t<e;t=addD(t,1))days.push(t);
 dc.forEach(d=>{let c=0;days.forEach(t=>{if(new Date(t).getDay()==d.off)return;c+=Math.round(2+hv(d.id+key(new Date(t)))*Math.max(2,(d.to||21)-(d.from||17))*2.2)});D[d.id]={d,demo:c,real:0}});
 A.B.forEach(b=>{if(D[b.doctorId])D[b.doctorId].real++});
 const DL=Object.values(D).map(x=>({d:x.d,c:x.demo+x.real,r:x.real})).sort((a,b)=>b.c-a.c),DT=DL.reduce((a,x)=>a+x.c,0);
 h+=`<div class="cdp"><h5>🩺 حجوزات الدكاترة <span style="font-size:13px;color:#6E67A0">${n(DT)} حجز</span></h5><p style="font-size:12px;color:#6E67A0;margin:0 0 8px">فيها أرقام تجريبية مع الحجوزات الحقيقية (${n(DL.reduce((a,x)=>a+x.r,0))} حقيقي)</p>${DL.slice(0,12).map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x.d.name)}</b><br><small>${esc(x.d.spec||'')} · ${esc(x.d.village||'')}</small></div><b>${n(x.c)} حجز</b><button class="bt pp" onclick="X_mon('doctor','${x.d.id}')">عرض</button></div>`).join('')}${DL.length>12?`<p style="font-size:12px;color:#6E67A0;margin:8px 0 0">وباقي الدكاترة (${n(DL.length-12)}) من صفحة الأطباء.</p>`:''}</div>`;
 ['ph','xr','lb'].forEach(k=>{const O=A.O.filter(o=>o.kind==k&&o.status!='cancelled'),tot=O.reduce((a,o)=>a+(+o.total||0),0),G={};
  PLC.filter(p=>p.type==k).forEach(p=>G[p.id]={p,c:0,t:0});O.forEach(o=>{const g=G[o.placeId];if(g){g.c++;g.t+=(+o.total||0)}});
  const L=Object.values(G).sort((a,b)=>b.t-a.t);
  h+=`<div class="cdp"><h5>${KN[k].ic} ${k=='ph'?'الصيدليات':k=='lb'?'معامل التحاليل':'مراكز الأشعة'}</h5><div class="kpi3">${k3(n(O.length),k=='ph'?'عدد المبيعات':'عدد الزيارات')}${k3(n(tot)+' ج','إجمالي المبالغ')}${k3(n(O.length?Math.round(tot/O.length):0)+' ج','المتوسط')}</div><p style="font-size:12px;color:#6E67A0;margin:10px 0 4px">${A.O.some(o=>o.demo&&o.kind==k)?'فيها بيانات تجريبية · ':''}دوس "تفاصيل" لأسماء الزبائن والأصناف والمبالغ</p>${L.map(g=>`<div class="li"><div class="a">${KN[k].ic}</div><div class="x"><b>${esc(g.p.name)}</b><br><small>${n(g.c)} ${k=='ph'?'عملية':'زيارة'} · ${n(g.t)} ج</small></div><button class="bt pp" onclick="BZ.openP('${g.p.id}')">تفاصيل</button></div>`).join('')||'<p style="color:#6E67A0;margin:0">مفيش أماكن.</p>'}</div>`});
 box.innerHTML=h}

/* ===== جهة المريض ===== */
function modal(h){let m=$('bzm');if(!m){m=document.createElement('div');m.id='bzm';m.className='mdb';m.style.zIndex='50';m.onclick=closeM;document.body.appendChild(m)}m.innerHTML=`<div class="mds" style="max-height:90vh;overflow:auto" onclick="event.stopPropagation()">${h}</div>`}
function closeM(){const m=$('bzm');if(m)m.remove();if(PR)PR.coOpen=0;unMine&&unMine();unMine=null}
async function invOf(pid){const c=MC[pid];if(c&&Date.now()-c.t<60000)return c.l;const s=await getDoc(doc(db,'places',pid,'meds','main'));const l=s.exists()?arr(s.data().m):[];MC[pid]={t:Date.now(),l};return l}
function med(){modal(`<h3>🔎 دوّر على دوائك في كل الصيدليات</h3><input id="bzs" placeholder="اكتب اسم الدواء" oninput="BZ.s()" autocomplete="off"><div id="bzs_r" class="sub" style="margin-top:10px">اكتب اسم الدواء وهتشوف مين عنده وبكام.</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);setTimeout(()=>{const i=$('bzs');i&&i.focus()},60)}
let sT=null;function s(){clearTimeout(sT);sT=setTimeout(doSearch,300)}
async function doSearch(){const i=$('bzs'),box=$('bzs_r');if(!i||!box)return;const q=norm(i.value);if(q.length<2){box.textContent='اكتب اسم الدواء وهتشوف مين عنده وبكام.';return}
 box.textContent='بندوّر...';const W=window.S||{};
 const phs=PLC.filter(x=>x.type=='ph'&&x.active!==false&&(!W.vil||x.village==W.vil)),R=[];
 await Promise.all(phs.map(async p=>{try{(await invOf(p.id)).forEach(m=>{if(norm(m.n).includes(q))R.push({m,p})})}catch(e){}}));
 R.sort((a,b)=>((b.m.q>0)-(a.m.q>0))||((a.m.p||0)-(b.m.p||0)));
 const el=$('bzs_r');if(!el)return;
 el.innerHTML=R.length?R.slice(0,30).map(({m,p})=>`<div class="bk"><div class="r"><b>${esc(m.n)}</b>${sbd(m)}</div><div class="sub">${n(m.p||0)} ج</div><div class="sub">💊 ${esc(p.name)} · ${esc(p.village||'')}</div><div class="acts"><button class="sm" onclick="BZ.close();BZ.prof('${p.id}')">شوف الصيدلية واحجز</button><a class="sm" href="tel:${esc(p.phone||'')}">📞 اتصال</a></div></div>`).join(''):'مفيش صيدلية عندها الدواء ده دلوقتي. جرّب اسم تاني.'}

/* بروفايل الصيدلية / المعمل / المركز */
async function prof(pid){const p=PLC.find(x=>x.id==pid);if(!p||!KN[p.type])return;
 PR={p,k:p.type,items:null,f:'all',c:'all',q:'',lim:40,cart:new Map(),fv:{}};
 let ov=$('bzp');if(!ov){ov=document.createElement('div');ov.id='bzp';document.body.appendChild(ov)}
 ov.style.display='block';ov.scrollTop=0;history.pushState({v:'bzp'},'');drawProf();
 try{const s=await getDoc(doc(db,'places',pid,p.type=='ph'?'meds':'tests','main'));if(PR&&PR.p.id==pid)PR.items=s.exists()?arr(s.data().m):[]}catch(e){if(PR)PR.items=[]}
 drawList()}
function hrsT(p){const T0=new Date().getDay();return `<div class="ht2"><div class="hh"><span>اليوم</span><span>الدوام</span></div>${DGN.map((g,i)=>`<div class="hrw${g==T0?' tdy':''}"><span>${DN[i]}</span><span class="${p.off==g?'cl':''}">${p.off==g?'مغلق':p.open24?'٢٤ ساعة':p.from!=null?hh(p.from)+' – '+hh(p.to):'اتصل للتأكد'}</span></div>`).join('')}</div>`}
function drawProf(){const ov=$('bzp');if(!ov||!PR)return;const p=PR.p,k=PR.k,q=encodeURIComponent((p.village||'')+' '+(p.place||'')+' المنيا'),ph=p.phone;
 ov.innerHTML=`<div class="bzh">${art(p)}<div class="ov"><h1>${esc(p.name)}</h1><div>${KN[k].ic} ${KN[k].nm} · 📍 ${esc(p.village||'')}</div></div><div style="position:absolute;top:14px;left:14px"><button class="rb" style="background:rgba(0,0,0,.38)" aria-label="رجوع" onclick="BZ.pback()">›</button></div></div>
 <div class="stats"><div class="stat"><b id="bzs1">—</b><span>${k=='ph'?'صنف متاح':'عدد الخدمات'}</span></div><div class="stat"><b>${p.open24?'٢٤ ساعة':p.from!=null?hh(p.from):'—'}</b><span>${p.open24?'مفتوحة طول اليوم':'بيفتح'}</span></div><div class="stat"><b>${p.open24?'—':p.to!=null?hh(p.to):'—'}</b><span>بيقفل</span></div></div>
 <div class="sec"><div class="sh"><span class="si">📍</span><b>موقع ${KN[k].nm}</b></div><b>${esc(p.name)}</b><div class="sub" style="margin:2px 0 10px">${esc(p.village||'')}${p.place?'، '+esc(p.place):''}</div><a class="mapb" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}"><span class="pin">📍</span><span class="lab">${esc(p.village||'المنيا')}، المنيا</span></a><div class="rw">${ph?`<a href="tel:${esc(ph)}">📞 اتصال</a><a target="_blank" rel="noopener" href="https://wa.me/${wa(ph)}">💬 واتساب</a>`:''}<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">🗺️ افتح الخريطة</a></div></div>
 <div class="sec"><div class="sh"><span class="si">🕒</span><b>ساعات الدوام الأسبوعية</b></div>${hrsT(p)}</div>
 ${k=='ph'?`<div class="sec"><button class="btn" style="margin:0" onclick="window.rx&&rx('${p.id}')">📷 صوّر الروشتة أو علبة الدواء وابعتها للصيدلي</button></div>`:''}
 <div class="sec"><div class="sh"><span class="si">${KN[k].ic}</span><b>${KN[k].pl}</b></div><input id="bzp_q" placeholder="${k=='ph'?'ابحث باسم الدواء':k=='lb'?'ابحث عن تحليلك':'ابحث عن نوع الأشعة'}" oninput="BZ.pq(this.value)" autocomplete="off">
 ${k=='ph'?'':`<div class="bzhint"><b>مش عارف اسم ${k=='lb'?'تحليلك':'الأشعة'}؟</b><div style="font-size:14px">احجز معادك وفي ${KN[k].nm} الدكتور هيقولك ${k=='lb'?'تحليلك إيه':'الأشعة المطلوبة'}.</div><button class="btn" onclick="BZ.co()">احجز معاد من غير ما تختار</button></div>`}
 <div id="bzp_f" class="chips" style="padding:10px 0 0"></div><div id="bzp_c" class="chips" style="padding:8px 0 0"></div><div id="bzp_l" style="margin-top:8px"><p class="sub">بنحمّل...</p></div></div><div id="bzp_ft"></div><div id="bzp_bar"></div>`}
function drawList(){const ov=$('bzp');if(!ov||!PR||PR.items==null)return;const I=PR.items,k=PR.k,ph=k=='ph',f=$('bzp_f'),cc=$('bzp_c'),l=$('bzp_l');if(!l)return;
 const s1=$('bzs1');if(s1)s1.textContent=n(ph?I.filter(m=>m.q>0).length:I.length);
 if(!I.length){l.innerHTML=`<p class="sub">${KN[k].nm} لسه ما سجّلت القايمة. كلّمهم مباشرة.</p>`;f.innerHTML=cc.innerHTML='';ftr();bar();return}
 if(ph){const c={all:I.length,ok:I.filter(m=>m.q>5).length,low:I.filter(m=>m.q>0&&m.q<=5).length,out:I.filter(m=>m.q<=0).length},N={all:'الكل',ok:'متوفر',low:'قرب يخلص',out:'نفد'};
  f.innerHTML=Object.keys(N).map(x=>`<button class="chip${PR.f==x?' on':''}" onclick="BZ.pf('${x}')">${N[x]} (${n(c[x])})</button>`).join('')}else f.innerHTML='';
 const cs=[...new Set(I.map(x=>x.c))].filter(x=>CM[x]);
 cc.innerHTML=`<button class="chip${PR.c=='all'?' on':''}" onclick="BZ.pc('all')">كل الأنواع</button>`+cs.map(x=>`<button class="chip${PR.c==x?' on':''}" onclick="BZ.pc('${x}')">${CM[x][1]} ${CM[x][0]}</button>`).join('');
 const q=norm(PR.q),L=I.filter(m=>(!q||norm(m.n).includes(q))&&(PR.c=='all'||m.c==PR.c)&&(!ph||PR.f=='all'||(PR.f=='ok'&&m.q>5)||(PR.f=='low'&&m.q>0&&m.q<=5)||(PR.f=='out'&&m.q<=0))).sort((a,b)=>ph?((b.q>0)-(a.q>0))||(a.n>b.n?1:-1):(a.n>b.n?1:-1));
 const act=m=>{const c=PR.cart.get(m.id);if(ph){if(m.q<=0)return '<span class="sb r">نفد</span>';return c?`<div class="bzr"><button class="bt no" onclick="BZ.cq('${m.id}',-1)">−</button><b>${n(c)}</b><button class="bt ok" onclick="BZ.cq('${m.id}',1)">+</button></div>`:`<button class="bt pp" onclick="BZ.cq('${m.id}',1)">احجز</button>`}
  return c?`<button class="bt ok" onclick="BZ.cq('${m.id}',-1)">✓ تم الاختيار</button>`:`<button class="bt pp" onclick="BZ.cq('${m.id}',1)">احجز</button>`};
 l.innerHTML=L.slice(0,PR.lim).map(m=>`<div class="pi">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]} · ${n(m.p||0)} ج${ph&&m.q>0&&m.q<=5?' · باقي '+n(m.q):''}</small>${ph&&m.q>0?'<br>'+sbd(m):''}</div>${act(m)}</div>`).join('')+(L.length>PR.lim?`<button class="btn ghost" onclick="BZ.pmore()">عرض المزيد (${n(L.length-PR.lim)})</button>`:'')||'<p class="sub">مفيش نتائج.</p>';
 ftr();bar()}
function ftr(){const s=$('bzp_ft');if(!s||s.dataset.d)return;const f=document.querySelector('#app .ft');if(f){const c=f.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.style.paddingBottom='24px';s.appendChild(c);s.dataset.d='1'}}
function cart(){return [...PR.cart.entries()].map(([id,q])=>{const m=PR.items.find(x=>x.id==id);return m?{id,n:m.n,q,p:+m.p||0}:null}).filter(Boolean)}
function bar(){const b=$('bzp_bar');if(!b||!PR)return;const L=cart(),t=L.reduce((s,x)=>s+x.p*x.q,0);
 b.innerHTML=L.length?`<div class="pbar"><div><b>${n(L.reduce((s,x)=>s+x.q,0))} ${PR.k=='ph'?'قطعة':'خدمة'}</b><br><small>الإجمالي ${n(t)} ج</small></div><button class="btn" onclick="BZ.co()">كمّل الحجز</button></div>`:''}
function cq(id,d){if(!PR)return;const m=PR.items.find(x=>x.id==id);if(!m)return;let c=(PR.cart.get(id)||0)+d;
 if(PR.k=='ph'){if(c>m.q){T('المتاح من الدواء ده '+n(m.q)+' بس');c=m.q}}else c=Math.min(c,1);
 if(c<=0)PR.cart.delete(id);else PR.cart.set(id,c);drawList();if($('bzm')&&PR.coOpen)co()}
function closeProf(){const ov=$('bzp');if(ov)ov.style.display='none';PR=null}
function pback(){const ov=$('bzp');if(ov&&ov.style.display=='block')history.back();else closeProf()}
addEventListener('popstate',()=>{const ov=$('bzp');if(ov&&ov.style.display=='block')closeProf()});
const nvEl=$('nv');if(nvEl)nvEl.addEventListener('click',()=>{if(PR)closeProf();const o=$('bzP');if(o&&o.style.display=='block')pclose()},true);
function co(){if(!PR)return;const p=PR.p,k=PR.k,L=cart();if(k=='ph'&&!L.length){T('اختار دواء الأول');return}
 const g=id=>($(id)||{}).value;if($('bzo_n')){PR.fv={n:g('bzo_n'),p:g('bzo_p'),d:g('bzo_d'),t:g('bzo_t'),pay:(document.querySelector('input[name=bzpay]:checked')||{}).value,r:g('bzo_r')}}
 const fv=PR.fv||{},pay=fv.pay||'cash',tot=L.reduce((s,x)=>s+x.p*x.q,0);let dts='',tms='';
 if(k!='ph'){const f=(p.from!=null?p.from:8)*60,t=(p.to!=null?p.to:20)*60,now=new Date();
  for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()+i);if(d.getDay()==p.off)continue;dts+=`<option value="${key(d)}"${fv.d==key(d)?' selected':''}>${i==0?'النهارده':i==1?'بكره':d.toLocaleDateString('ar-EG',{weekday:'long'})} ${n(d.getDate())}/${n(d.getMonth()+1)}</option>`}
  for(let m=f;m<t;m+=30)tms+=`<option value="${m}"${String(fv.t)==String(m)?' selected':''}>${tmn(m)}</option>`}
 PR.coOpen=1;
 modal(`<h3>${k=='ph'?'🛍️ حجز من '+esc(p.name):'📅 حجز معاد في '+esc(p.name)}</h3>
 ${L.length?L.map(x=>`<div class="pi"><div class="x"><b>${esc(x.n)}</b><br><small>${n(x.p)} ج</small></div>${k=='ph'?`<div class="bzr"><button class="bt no" onclick="BZ.cq('${x.id}',-1)">−</button><b>${n(x.q)}</b><button class="bt ok" onclick="BZ.cq('${x.id}',1)">+</button></div>`:`<button class="bt no" onclick="BZ.cq('${x.id}',-1)">شيل</button>`}</div>`).join('')+`<p style="margin:8px 0"><b>الإجمالي: ${n(tot)} ج</b></p>`:'<p class="sub">من غير تحديد نوع. هتقول للدكتور في المكان.</p>'}
 ${k!='ph'?`<label>اليوم</label><select id="bzo_d">${dts}</select><label>الميعاد</label><select id="bzo_t">${tms}</select>`:''}
 <label>الاسم</label><input id="bzo_n" value="${esc(fv.n!=null?fv.n:ls('n'))}"><label>رقم الموبايل</label><input id="bzo_p" type="tel" inputmode="tel" value="${esc(fv.p!=null?fv.p:ls('p'))}">
 <label>طريقة الدفع</label><label class="pay${pay=='cash'?' on':''}"><input type="radio" name="bzpay" value="cash" style="width:auto" ${pay=='cash'?'checked':''} onchange="BZ.co()"><div><b>${k=='ph'?'ادفع في الصيدلية':'ادفع في '+KN[k].nm}</b></div></label><label class="pay${pay=='vcash'?' on':''}"><input type="radio" name="bzpay" value="vcash" style="width:auto" ${pay=='vcash'?'checked':''} onchange="BZ.co()"><div><b>فودافون كاش</b></div></label>
 ${pay=='vcash'?`<div class="bk">حوّل على: <b style="direction:ltr;display:inline-block">${esc(p.vcash||p.phone||'اتصل بالمكان')}</b><label>آخر أرقام من رقم عملية التحويل</label><input id="bzo_r" value="${esc(fv.r||'')}" inputmode="numeric" maxlength="12"></div>`:''}
 <button class="btn" onclick="BZ.send()">أكّد الحجز</button><button class="btn ghost" onclick="BZ.close()">إلغاء</button><p class="err" id="bzo_e"></p>`)}
async function send(){const er=$('bzo_e');if(!PR||!U){if(er)er.textContent='استنى ثانية وجرّب تاني.';return}
 const p=PR.p,k=PR.k,L=cart(),nm=$('bzo_n').value.trim(),ph=$('bzo_p').value.trim().replace(/[\s-]/g,''),pay=(document.querySelector('input[name=bzpay]:checked')||{}).value||'cash',ref=$('bzo_r')?$('bzo_r').value.trim():'';
 if(k=='ph'&&!L.length){er.textContent='اختار دواء.';return}if(nm.length<2){er.textContent='اكتب اسمك.';return}if(!/^\d{8,15}$/.test(ph)){er.textContent='اكتب رقم موبايل صحيح.';return}
 if(pay=='vcash'&&ref.length<3){er.textContent='اكتب آخر أرقام من رقم عملية التحويل.';return}
 const o={kind:k,placeId:p.id,placeName:p.name||'',uid:U.uid,name:nm,phone:ph,items:L.map(x=>({id:x.id,n:x.n,q:x.q,p:x.p})),total:L.reduce((s,x)=>s+x.p*x.q,0),pay,status:'new',at:Date.now(),day:key(new Date())};
 if(pay=='vcash')o.ref=ref;if(k!='ph'){o.wd=$('bzo_d').value;o.wt=+$('bzo_t').value}
 er.textContent='بنبعت الحجز...';
 try{await addDoc(collection(db,'orders'),o);ls('n',nm);ls('p',ph);PR.cart.clear();PR.coOpen=0;PR.fv={};drawList();
  modal(`<h3>تم الحجز ✓</h3><div class="ticket" style="text-align:right"><b>${esc(p.name)}</b><p class="sub">${esc(itx(o))}</p>${o.wd?`<p>📅 ${new Date(o.wd+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})} · ${tmn(o.wt)}</p>`:''}<b>${n(o.total)} ج</b> · ${pay=='vcash'?'فودافون كاش':'الدفع في المكان'}</div><p class="sub">${k=='ph'?'الصيدلية هتجهّز طلبك وتكلمك.':KN[k].nm+' هيأكد معاك.'} وتتابع من "حجوزاتي".</p><button class="btn" onclick="BZ.mine()">حجوزاتي</button><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`)}
 catch(e){er.textContent='الحجز مبعتش. جرّب تاني.'}}
function mine(){if(!U){T('استنى ثانية وجرّب تاني');return}unMine&&unMine();
 modal(`<h3>🧾 حجوزاتي في الصيدليات والمعامل</h3><div id="bzmn" class="sub">بنحمّل...</div><button class="btn ghost" onclick="BZ.close()">إغلاق</button>`);
 unMine=onSnapshot(query(collection(db,'orders'),where('uid','==',U.uid)),s=>{const L=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.at||0)-(a.at||0)),el=$('bzmn');if(!el)return;
  el.innerHTML=L.map(o=>`<div class="bk"><div class="r"><b>${KN[o.kind]?KN[o.kind].ic:''} ${esc(o.placeName||'')}</b>${ob(o.kind,o.status)}</div><div class="sub">${esc(itx(o))}</div><div class="sub">${n(o.total||0)} ج · ${fdt(o.at||0)}${appt(o)}</div></div>`).join('')||'مفيش حجوزات لسه.'},()=>{const el=$('bzmn');if(el)el.textContent='مش قادر أحمّل الحجوزات.'})}
function inject(){const W=window.S;if(!W||W.view!='places')return;const pl=$('pl');if(!pl)return;
 if(!$('bzTop')){const d=document.createElement('div');d.id='bzTop';d.className='pad';d.innerHTML=(W.pt=='ph'?'<button class="btn" style="margin:6px 0 0" onclick="BZ.med()">🔎 دوّر على دواء في كل الصيدليات</button>':'')+((W.pt=='ph'||W.pt=='lb'||W.pt=='xr')?'<button class="btn ghost" style="margin:6px 0 0" onclick="BZ.mine()">🧾 حجوزاتي</button>':'');if(d.innerHTML)pl.parentNode.insertBefore(d,pl)}
 if(!KN[W.pt])return;
 pl.querySelectorAll('.pc:not([data-b])').forEach(c=>{const nm=((c.querySelector('.inf b')||{}).textContent||'').trim(),loc=(c.querySelector('.loc')||{}).textContent||'';
  const p=PLC.find(x=>x.type==W.pt&&x.name==nm&&loc.includes(x.village))||PLC.find(x=>x.type==W.pt&&x.name==nm);if(!p)return;c.dataset.b='1';
  const th=c.querySelector('.pl');if(th){th.className='pl bzth';th.removeAttribute('style');th.innerHTML=art(p)}
  c.classList.add('bzc');c.insertAdjacentHTML('beforeend',`<span class="dcb bzb">${KN[W.pt].go} ←</span>`);
  c.onclick=e=>{if(e.target.closest('a,button'))return;prof(p.id)}})}
const appEl=$('app');if(appEl)new MutationObserver(inject).observe(appEl,{childList:true,subtree:true});

window.BZ={addItem,q:qty,del:delItem,price,more,f:k=>{ST.f=k;ST.lim=40;pF();pL()},per:p=>{ST.p=p;oRender()},dt:v=>{if(v){ST.d=v;oRender()}},os:k=>{ST.os=k;ST.ol=30;oRender()},oMore:()=>{ST.ol+=30;oRender()},ordNext,ordCx,aper:p=>{A.p=p;aLoad(1)},adt:v=>{if(v){A.d=v;aLoad(1)}},openP,pclose,med,s,send,mine,close:closeM,prof,pback,co,cq,pq:v=>{if(PR){PR.q=v;PR.lim=40;drawList()}},pf:k=>{if(PR){PR.f=k;PR.lim=40;drawList()}},pc:k=>{if(PR){PR.c=k;PR.lim=40;drawList()}},pmore:()=>{if(PR){PR.lim+=40;drawList()}}};
