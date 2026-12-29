import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,getDocs,setDoc,addDoc,updateDoc,deleteDoc,query,where}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:2}).format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const addD=(d,k)=>{const x=new Date(d);x.setDate(x.getDate()+k);return x};
/*PURE*/
function agg(auto,ent,a,b){const D={},g=d=>D[d]||(D[d]={A:0,O:0,T:0,X:0}),ci={},co={};
 auto.forEach(x=>{if(x.date>=a&&x.date<=b)g(x.date).A+=x.amt});
 ent.forEach(e=>{if(e.date<a||e.date>b)return;const v=g(e.date);if(e.t=='out'){v.X+=e.amt;co[e.cat]=(co[e.cat]||0)+e.amt}else{if(e.src=='total')v.T+=e.amt;else v.O+=e.amt;ci[e.cat]=(ci[e.cat]||0)+e.amt}});
 let inApp=0,inOut=0,inT=0,outT=0;const days=[];
 Object.keys(D).sort().forEach(d=>{const v=D[d],gross=v.T>0?Math.max(v.T,v.A+v.O):v.A+v.O;inApp+=v.A;inOut+=gross-v.A;inT+=gross;outT+=v.X;days.push({d,in:gross,out:v.X,net:gross-v.X})});
 return{inApp,inOut,inT,outT,net:inT-outT,days,ci,co}}
const DI={d:['كشف','استشارة','عمليات','خدمات أخرى'],ph:['مبيعات أدوية','مستحضرات وعناية','خدمات الصيدلية','أخرى'],lb:['تحاليل','سحب منزلي','أخرى'],xr:['أشعة','سونار','أخرى'],hs:['إيرادات الأقسام','أخرى']};
const DO={d:['إيجار','مرتبات','كهرباء ومياه','مستلزمات طبية','صيانة','أخرى'],ph:['مشتريات أدوية','إيجار','مرتبات','كهرباء ومياه','صيانة','أخرى'],lb:['مستلزمات وكواشف','إيجار','مرتبات','كهرباء ومياه','صيانة','أخرى'],xr:['مستلزمات وأفلام','إيجار','مرتبات','كهرباء ومياه','صيانة','أخرى'],hs:['مرتبات','مستلزمات','كهرباء ومياه','صيانة','أخرى']};
/*END*/
const css=document.createElement('style');css.textContent=`#fin{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:38;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}
.fn-c{background:#fff;border-radius:18px;padding:14px;margin:10px 14px;box-shadow:0 2px 10px rgba(91,63,208,.08)}.fn-c h5{margin:0 0 8px;font-size:16px}
.fn-chips{display:flex;gap:8px;overflow:auto;padding:0 14px 6px}.fn-chips button{border:0;background:#fff;color:#5B3FD0;font:inherit;font-weight:700;border-radius:14px;padding:8px 14px;white-space:nowrap;cursor:pointer}.fn-chips button.on{background:#5B3FD0;color:#fff}
.fn-big{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:10px 14px}.fn-big div{background:#fff;border-radius:16px;padding:12px 6px;text-align:center;box-shadow:0 2px 10px rgba(91,63,208,.08)}.fn-big b{display:block;font-size:18px}.fn-big small{color:#6E67A0}
.fn-kv{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #F0ECFB}.fn-kv:last-child{border:0}.fn-kv small{color:#6E67A0}
.fn-act{display:flex;gap:8px;margin:10px 14px}.fn-act button{flex:1;border:0;font:inherit;font-weight:700;border-radius:14px;padding:12px;cursor:pointer;color:#fff}
.fn-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #F0ECFB;cursor:pointer}.fn-row:last-child{border:0}.fn-row .x{flex:1;min-width:0}.fn-row small{color:#6E67A0}
.fn-dt{display:flex;gap:8px;padding:0 14px 8px}.fn-dt input{flex:1;min-width:0}
#fn_md{position:fixed;inset:0;z-index:80;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}#fn_md .mds{background:#fff;width:100%;max-width:480px;border-radius:24px 24px 0 0;padding:18px;max-height:90vh;overflow:auto;box-sizing:border-box}#fn_md select,#fn_md input,#fn_md textarea{width:100%;box-sizing:border-box}`;document.head.appendChild(css);
let O=null,ENT=[],CFG={inc:[],out:[]},AUTO=[],A0=key(new Date()),B0=A0,PR='today',LD=false;
const isDone=o=>o.status=='done'||(o.kind=='lb'&&o.status=='ready');
onAuthStateChanged(auth,async u=>{O=null;ENT=[];AUTO=[];LD=false;if(u&&!(u.email&&u.email.toLowerCase()==ADMIN)){try{const d=await getDoc(doc(db,'doctors',u.uid));if(d.exists())O={uid:u.uid,kind:'d',name:d.data().name};else{const p=await getDoc(doc(db,'places',u.uid));if(p.exists())O={uid:u.uid,kind:p.data().type,name:p.data().name}}}catch(e){}}run();if(O)load().then(run)});
async function load(){try{ENT=(await getDocs(collection(db,'lib',O.uid,'fin'))).docs.map(d=>({id:d.id,...d.data()}))}catch(e){ENT=[]}
 try{const c=await getDoc(doc(db,'lib',O.uid,'cfg','fin'));CFG=Object.assign({inc:[],out:[]},c.exists()?c.data():{})}catch(e){}
 AUTO=[];try{if(O.kind=='d'){(await getDocs(query(collection(db,'bookings'),where('doctorId','==',O.uid)))).docs.forEach(d=>{const b=d.data();if(+b.paid>0)AUTO.push({date:b.date,amt:+b.paid})})}
  else if(['ph','lb','xr'].includes(O.kind)){(await getDocs(query(collection(db,'orders'),where('placeId','==',O.uid)))).docs.forEach(d=>{const o=d.data();if(isDone(o)&&+o.total>0)AUTO.push({date:o.day||key(new Date(o.at||0)),amt:+o.total})})}}catch(e){}
 LD=true}
const cats=t=>(t=='in'?(DI[O.kind]||['أخرى']).concat(CFG.inc||[]):(DO[O.kind]||['أخرى']).concat(CFG.out||[]));
function run(){const px=$('px');if(!px)return;const root=px.querySelector('.pn'),hd=root&&root.querySelector('.ph2');if(!hd)return;let c=$('fin_card');
 if(!O){if(c)c.remove();return}let h=`<h5>💰 الماليات</h5>`;if(LD){const t=key(new Date()),s=agg(AUTO,ENT,t,t);h+=`<div class="kpi3"><div class="kp3"><b>${n(s.inT)}</b><small>داخل النهارده</small></div><div class="kp3"><b>${n(s.outT)}</b><small>خارج</small></div><div class="kp3"><b>${n(s.net)}</b><small>الصافي</small></div></div>`}else h+='<p class="sub" style="margin:0">بنحمّل...</p>';
 h+=`<p style="margin:8px 0 6px;font-size:13px;color:#6E67A0">كل جنيه داخل أو خارج: من التطبيق ومن بره التطبيق.</p><button class="pbtn" onclick="FN.open()">افتح الماليات</button>`;
 if(!c){c=document.createElement('div');c.id='fin_card';c.className='cdp';hd.insertAdjacentElement('afterend',c)}if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;run()})}).observe(document.body,{childList:true,subtree:true});
function setP(p){PR=p;const t=new Date();if(p=='today'){A0=B0=key(t)}else if(p=='yest'){A0=B0=key(addD(t,-1))}else if(p=='week'){A0=key(addD(t,-6));B0=key(t)}else if(p=='month'){A0=key(new Date(t.getFullYear(),t.getMonth(),1));B0=key(t)}else if(p=='last'){A0=key(new Date(t.getFullYear(),t.getMonth()-1,1));B0=key(new Date(t.getFullYear(),t.getMonth(),0))}}
const dl=d=>new Date(d+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'short'});
function draw(){const o=$('fin');if(!o||!O)return;const s=agg(AUTO,ENT,A0,B0),ph=O.kind=='ph';
 const P=[['today','النهارده'],['yest','أمس'],['week','٧ أيام'],['month','الشهر'],['last','الشهر اللي فات']];
 const tb=(m,L)=>Object.keys(L).sort((a,b)=>L[b]-L[a]).map(k=>`<div class="fn-kv"><span>${esc(k)}</span><b>${n(L[k])} ج</b></div>`).join('')||'<small style="color:#6E67A0">مفيش.</small>';
 const L=ENT.filter(e=>e.date>=A0&&e.date<=B0).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:(b.at||0)-(a.at||0));
 o.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="FN.close()">›</button><div style="flex:1"><b style="font-size:19px">💰 الماليات</b><br><span style="font-size:13px;opacity:.9">${esc(O.name||'')}</span></div></div></div></div>
 <div class="fn-chips">${P.map(p=>`<button class="${PR==p[0]?'on':''}" onclick="FN.p('${p[0]}')">${p[1]}</button>`).join('')}</div>
 <div class="fn-dt"><input type="date" id="fn_a" value="${A0}" onchange="FN.rg()"><input type="date" id="fn_b" value="${B0}" onchange="FN.rg()"></div>
 <div class="fn-big"><div><b style="color:#16A06A">${n(s.inT)}</b><small>${ph?'إجمالي المبيعات':'إجمالي الداخل'}</small></div><div><b style="color:#C2335A">${n(s.outT)}</b><small>الخارج</small></div><div><b style="color:${s.net<0?'#C2335A':'#5B3FD0'}">${n(s.net)}</b><small>الصافي</small></div></div>
 <div class="fn-act"><button style="background:#16A06A" onclick="FN.add('in')">➕ دخل</button><button style="background:#C2335A" onclick="FN.add('out')">➖ مصروف</button><button style="background:#8A82B8" onclick="FN.cfg()">⚙️ خانات</button></div>
 <div class="fn-c"><h5>تفصيل الداخل</h5><div class="fn-kv"><span>من التطبيق (تلقائي من ${O.kind=='d'?'الحجوزات المدفوعة':'الطلبات المتسلّمة'})</span><b>${n(s.inApp)} ج</b></div><div class="fn-kv"><span>خارج التطبيق</span><b>${n(s.inOut)} ج</b></div>${ph?`<div class="fn-kv"><span>المشتريات</span><b>${n(s.co['مشتريات أدوية']||0)} ج</b></div>`:''}</div>
 <div class="fn-c"><h5>الداخل حسب الخانة (المسجّل يدوياً)</h5>${tb('i',s.ci)}</div><div class="fn-c"><h5>الخارج حسب الخانة</h5>${tb('o',s.co)}</div>
 <div class="fn-c"><h5>جرد الأيام</h5>${s.days.slice().reverse().slice(0,62).map(d=>`<div class="fn-kv"><div>${dl(d.d)}<br><small>داخل ${n(d.in)} · خارج ${n(d.out)}</small></div><b style="color:${d.net<0?'#C2335A':'#16A06A'}">${n(d.net)} ج</b></div>`).join('')||'<small style="color:#6E67A0">مفيش حركة في الفترة دي.</small>'}</div>
 <div class="fn-c"><h5>السجلات اليدوية</h5>${L.map(e=>`<div class="fn-row" onclick="FN.edit('${e.id}')"><div class="x"><b>${esc(e.cat)}</b><br><small>${dl(e.date)}${e.src=='total'?' · إجمالي اليوم':''}${e.note?' · '+esc(e.note):''}</small></div><b style="color:${e.t=='in'?'#16A06A':'#C2335A'}">${e.t=='in'?'+':'−'}${n(e.amt)}</b></div>`).join('')||'<small style="color:#6E67A0">لسه ماسجّلتش حاجة. دوس ➕ دخل أو ➖ مصروف.</small>'}</div>
 <div class="fn-act"><button style="background:#25D366" onclick="FN.share()">📤 شارك الملخص واتساب</button></div><p class="sub" style="text-align:center;padding:0 18px 20px;line-height:1.8">"إجمالي اليوم" لو سجّلته بيتحسب شامل طلبات التطبيق، فمش بيتجمع عليها مرتين.</p>`}
function modal(h){const o=$('fn_md');if(o)o.remove();const m=document.createElement('div');m.id='fn_md';m.onclick=e=>{if(e.target==m)m.remove()};m.innerHTML=`<div class="mds">${h}</div>`;document.body.appendChild(m)}
function form(t,e){const c=cats(t),cur=e?e.cat:c[0];modal(`<h3 style="margin:0 0 8px">${e?'تعديل السجل':t=='in'?'➕ دخل جديد':'➖ مصروف جديد'}</h3><input type="hidden" id="fm_t" value="${t}"><label>المبلغ (جنيه)</label><input id="fm_a" type="number" inputmode="decimal" value="${e?e.amt:''}"><label>الخانة</label><select id="fm_c">${c.map(x=>`<option${x==cur?' selected':''}>${esc(x)}</option>`).join('')}</select><button class="pill2" style="margin-top:6px" onclick="FN.newCat('${t}')">➕ خانة جديدة</button>${t=='in'?`<label>نوع الدخل</label><select id="fm_s"><option value="out"${e&&e.src=='total'?'':' selected'}>خارج التطبيق (دخل إضافي)</option><option value="total"${e&&e.src=='total'?' selected':''}>إجمالي اليوم (شامل طلبات التطبيق)</option></select>`:''}<label>التاريخ</label><input id="fm_d" type="date" value="${e?e.date:B0}"><label>ملاحظة (اختياري)</label><input id="fm_n" value="${e?esc(e.note||''):''}" placeholder="دخلت عن طريق إيه أو اتصرفت في إيه"><button class="pbtn" onclick="FN.save('${e?e.id:''}')">حفظ</button>${e?`<button class="pbtn" style="background:#C2335A" onclick="FN.del('${e.id}')">🗑 حذف</button>`:''}`)}
window.FN={open:async()=>{if(!O)return;let o=$('fin');if(!o){o=document.createElement('div');o.id='fin';document.body.appendChild(o)}o.style.display='block';o.scrollTop=0;if(!LD)o.innerHTML='<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="FN.close()">›</button><b>💰 الماليات</b></div></div><p class="sub" style="padding:18px">بنحمّل...</p></div>';await load();setP(PR=='x'?'month':PR);draw();run()},
 close:()=>{const o=$('fin');if(o){o.style.display='none';o.innerHTML=''}},p:p=>{setP(p);draw()},rg:()=>{const a=$('fn_a').value,b=$('fn_b').value;if(a&&b&&a<=b){A0=a;B0=b;PR='x';draw()}},
 add:t=>form(t,null),edit:id=>{const e=ENT.find(x=>x.id==id);if(e)form(e.t,e)},
 newCat:async t=>{const v=(prompt('اسم الخانة الجديدة')||'').trim().slice(0,30);if(v.length<2)return;if(cats(t).includes(v)){T('الخانة موجودة');return}const k=t=='in'?'inc':'out';CFG[k]=(CFG[k]||[]).concat(v);try{await setDoc(doc(db,'lib',O.uid,'cfg','fin'),CFG);form(t,null);const s=$('fm_c');if(s)s.value=v;T('اتضافت الخانة ✓')}catch(e){T('حصلت مشكلة')}},
 cfg:()=>{const L=t=>(CFG[t]||[]).map(x=>`<div class="fn-kv"><span>${esc(x)}</span><button class="pill2" onclick="FN.rmCat('${t}','${esc(x).replace(/'/g,'')}')">حذف</button></div>`).join('')||'<small style="color:#6E67A0">مفيش خانات من عندك.</small>';
  modal(`<h3 style="margin:0 0 8px">⚙️ خاناتي</h3><b>خانات الداخل</b>${L('inc')}<button class="pill2" style="margin:6px 0" onclick="FN.newCat('in')">➕ خانة داخل جديدة</button><br><b>خانات المصروفات</b>${L('out')}<button class="pill2" style="margin:6px 0" onclick="FN.newCat('out')">➕ خانة مصروف جديدة</button><button class="pbtn" onclick="document.getElementById('fn_md').remove()">تمام</button>`)},
 rmCat:async(k,v)=>{CFG[k]=(CFG[k]||[]).filter(x=>x.replace(/'/g,'')!=v);try{await setDoc(doc(db,'lib',O.uid,'cfg','fin'),CFG);FN.cfg()}catch(e){T('حصلت مشكلة')}},
 save:async id=>{const t=$('fm_t').value,a=+$('fm_a').value,c=$('fm_c').value,d=$('fm_d').value;if(!(a>0)){T('اكتب مبلغ صحيح');return}if(!d){T('اختار التاريخ');return}
  const x={t,amt:a,cat:c,date:d,note:($('fm_n').value||'').slice(0,120),src:t=='in'?($('fm_s')?$('fm_s').value:'out'):'',at:Date.now()};
  try{if(id){await setDoc(doc(db,'lib',O.uid,'fin',id),x);const i=ENT.findIndex(e=>e.id==id);ENT[i]={id,...x}}else{const r=await addDoc(collection(db,'lib',O.uid,'fin'),x);ENT.push({id:r.id,...x})}$('fn_md').remove();T('اتسجّل ✓');draw();run()}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}},
 del:async id=>{if(!confirm('تحذف السجل ده؟'))return;try{await deleteDoc(doc(db,'lib',O.uid,'fin',id));ENT=ENT.filter(e=>e.id!=id);$('fn_md').remove();T('اتحذف');draw();run()}catch(e){T('حصلت مشكلة')}},
 share:()=>{const s=agg(AUTO,ENT,A0,B0),t=`💰 ملخص ${O.name||''}\nمن ${A0} إلى ${B0}\nالداخل: ${n(s.inT)} ج (تطبيق ${n(s.inApp)} + خارج ${n(s.inOut)})\nالخارج: ${n(s.outT)} ج\nالصافي: ${n(s.net)} ج`;window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank')}};
const nv=document.getElementById('nv');if(nv)nv.addEventListener('click',()=>{const o=$('fin');if(o&&o.style.display=='block')FN.close()},true);
