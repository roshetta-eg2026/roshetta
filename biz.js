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
 el.innerHTML=L.slice(0,ST.lim).map(m=>`<div class="li">${mth(m)}<div class="x"><b>${esc(m.n)}</b><br><small>${(CM[m.c]||[''])[0]} · <a href="#" st
