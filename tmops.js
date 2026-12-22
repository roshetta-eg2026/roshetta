import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,updateDoc,writeBatch,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const tmn=m=>{const h=Math.floor(m/60),mi=m%60;return n(h%12||12)+':'+(mi<10?'٠':'')+n(mi)+' '+(h<12?'ص':'م')};
const css=document.createElement('style');css.textContent=`#tmo{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:37;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}
#tmo .tm-t{min-width:62px;text-align:center;font-weight:700;color:#5B3FD0}#tmo .acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
#tmo .sm{border:1px solid var(--teal);background:none;color:var(--teal);font:inherit;font-size:13px;font-weight:700;border-radius:12px;padding:6px 10px;cursor:pointer;text-decoration:none}`;document.head.appendChild(css);
let C=null,D=key(new Date()),BK=[],SL=[],u1=null,u2=null;
async function openOps(){const u=auth.currentUser;if(!u||(u.email&&u.email.toLowerCase()=='ahmdalhyny54@gmail.com'))return;let did=null,role='';
 try{const s=await getDoc(doc(db,'staff',u.uid));if(s.exists()&&s.data().status=='active'){did=s.data().doctorId;role='التمرجي: '+s.data().name}}catch(e){}
 if(!did){try{const d=await getDoc(doc(db,'doctors',u.uid));if(d.exists()){did=u.uid;role='الدكتور'}}catch(e){}}
 if(!did){T('الشاشة دي للدكتور أو التمرجي المفعّل');return}
 let dd={};try{const s=await getDoc(doc(db,'doctors',did));dd=s.exists()?s.data():{}}catch(e){}
 C={did,role,dd};D=key(new Date());let ov=$('tmo');if(!ov){ov=document.createElement('div');ov.id='tmo';document.body.appendChild(ov)}ov.style.display='block';ov.scrollTop=0;
 ov.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="TO.close()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">حجوزات ${esc(dd.name||'العيادة')}</b><br><span style="font-size:13px;opacity:.9">${esc(role)}</span></div></div></div>
 <div class="cdp"><div class="sc" style="margin-bottom:10px"><button class="pill2" onclick="TO.day(0)">اليوم</button><button class="pill2" onclick="TO.day(1)">بكره</button></div><input type="date" id="to_d" value="${D}" onchange="TO.dt(this.value)"><div id="to_k" class="kpi3" style="margin-top:12px"></div></div>
 <div class="cdp"><h5>➕ حجز يدوي أو قفل ميعاد</h5><label>اسم المريض</label><input id="to_n"><label>رقم الموبايل</label><input id="to_p" type="tel" inputmode="tel"><label>الميعاد</label><select id="to_t"></select><button class="pbtn" onclick="TO.walk()">احجز للمريض</button><button class="pbtn" style="background:#8A82B8" onclick="TO.block()">اقفل الميعاد ده</button></div>
 <div class="cdp"><h5>الحجوزات <span id="to_c" style="font-size:13px;color:#6E67A0"></span></h5><div id="to_r"><p class="sub">بنحمّل...</p></div></div></div>`;listen()}
function listen(){u1&&u1();u2&&u2();BK=[];SL=[];
 u1=onSnapshot(query(collection(db,'bookings'),where('doctorId','==',C.did),where('date','==',D)),s=>{BK=s.docs.map(d=>({id:d.id,...d.data()}));draw()},e=>draw(e));
 u2=onSnapshot(query(collection(db,'slots'),where('doctorId','==',C.did),where('date','==',D)),s=>{SL=s.docs.map(d=>({id:d.id,...d.data()}));draw()},()=>{})}
function free(){const dd=C.dd,f=(dd.from!=null?dd.from:17)*60,t=(dd.to!=null?dd.to:21)*60,now=new Date(),nm=now.getHours()*60+now.getMinutes(),tk=new Set(SL.map(s=>s.min)),R=[];
 for(let m=f;m<t;m+=15){if(tk.has(m))continue;if(D==key(now)&&m<nm-15)continue;R.push(m)}return R}
function draw(e){if(!C||!$('to_r'))return;const r=$('to_r');
 if(e){r.innerHTML='<p style="color:#C2335A;margin:0">مفيش صلاحية لعرض الحجوزات. اتأكد من القواعد (الخطوة ١ من الجزء السابق).</p>';return}
 const bm=new Set(BK.map(b=>b.min)),bl=SL.filter(s=>!bm.has(s.min)),L=[...BK.map(b=>({k:'b',min:b.min,b})),...bl.map(s=>({k:'s',min:s.min,s}))].sort((a,b)=>a.min-b.min);
 const act=BK.filter(b=>b.st!='cancelled'),arr=act.filter(b=>b.st=='arrived').length,paid=act.reduce((a,b)=>a+(+b.paid||0),0);
 $('to_k').innerHTML=`<div class="kp3"><b>${n(act.length)}</b><small>حجز</small></div><div class="kp3"><b>${n(arr)}</b><small>حضروا</small></div><div class="kp3"><b>${n(paid)} ج</b><small>اتحصّل</small></div>`;
 $('to_c').textContent=n(BK.length)+' حجز'+(bl.length?' · '+n(bl.length)+' مقفول':'');
 const off=C.dd.off!=null&&new Date(D+'T12:00:00').getDay()==C.dd.off;
 r.innerHTML=(off?'<p style="color:#D99A1E;margin:0 0 8px">⚠️ اليوم ده أجازة الدكتور الأسبوعية.</p>':'')+(L.map(x=>{if(x.k=='s')return `<div class="li"><div class="tm-t">${tmn(x.min)}</div><div class="x"><b>🔒 ميعاد مقفول</b></div><button class="sm" onclick="TO.unblock('${x.s.id}')">افتحه</button></div>`;
  const b=x.b,st=b.st=='arrived'?'<span class="sb g">حضر</span>':b.st=='noshow'?'<span class="sb r">ما حضرش</span>':'<span class="sb p">مستني</span>';
  return `<div class="li" style="align-items:flex-start"><div class="tm-t">${tmn(b.min)}</div><div class="x"><b>${esc(b.name)}</b> ${st}<br><small>${esc(b.phone)} · ${b.pay=='vcash'?'فودافون كاش'+(b.ref?' ('+esc(b.ref)+')':''):'دفع في العيادة'}${b.paid?' · دفع '+n(b.paid)+' ج':''}</small><div class="acts"><button class="sm" onclick="TO.st('${b.id}','arrived')">✓ حضر</button><button class="sm" onclick="TO.st('${b.id}','noshow')">✗ ما حضرش</button><button class="sm" onclick="TO.pay('${b.id}')">💵 دفع</button><button class="sm" onclick="TO.cx('${b.id}')">🗑 إلغاء</button><a class="sm" href="tel:${esc(b.phone)}">📞</a></div></div></div>`}).join('')||'<p style="color:#6E67A0;margin:0">مفيش حجوزات في اليوم ده.</p>');
 const s=$('to_t');if(s){const F=free(),h=F.map(m=>`<option value="${m}">${tmn(m)}</option>`).join('')||'<option value="">مفيش مواعيد فاضية</option>';if(s.dataset.h!==h){const v=s.value;s.dataset.h=h;s.innerHTML=h;if(v&&F.includes(+v))s.value=v}}}
const sel=()=>{const v=($('to_t')||{}).value;return v===''||v==null?null:+v};
async function w(fn,ok){try{await fn();if(ok)T(ok)}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}
window.TO={open:openOps,close:()=>{const ov=$('tmo');if(ov){ov.style.display='none';ov.innerHTML=''}u1&&u1();u2&&u2();u1=u2=null},
 day:i=>{const d=new Date();d.setDate(d.getDate()+i);D=key(d);const x=$('to_d');if(x)x.value=D;listen()},dt:v=>{if(v){D=v;listen()}},
 st:(id,st)=>w(()=>updateDoc(doc(db,'bookings',id),{st}),st=='arrived'?'اتسجّل: حضر ✓':'اتسجّل: ما حضرش'),
 pay:id=>{const b=BK.find(x=>x.id==id);const v=prompt('المبلغ اللي اتدفع (جنيه)',b&&b.paid?b.paid:(C.dd.fee||''));if(v===null)return;const p=+v;if(!(p>=0)||String(v).trim()===''){T('اكتب رقم صحيح');return}w(()=>updateDoc(doc(db,'bookings',id),{paid:p,st:'arrived'}),'اتسجّل الدفع ✓')},
 cx:id=>{if(!confirm('تلغي الحجز ده وتفضّي الميعاد؟'))return;w(async()=>{const b=writeBatch(db);b.delete(doc(db,'bookings',id));b.delete(doc(db,'slots',id));await b.commit()},'اتلغى الحجز')},
 walk:()=>{const nm=($('to_n').value||'').trim(),ph=($('to_p').value||'').trim().replace(/[\s-]/g,''),m=sel();if(nm.length<2){T('اكتب اسم المريض');return}if(!/^\d{8,15}$/.test(ph)){T('اكتب رقم موبايل صحيح');return}if(m==null){T('اختار ميعاد فاضي');return}
  const id=C.did+'_'+D+'_'+m,lab=new Date(D+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'});
  w(async()=>{const b=writeBatch(db);b.set(doc(db,'slots',id),{doctorId:C.did,date:D,min:m});b.set(doc(db,'bookings',id),{doctorId:C.did,date:D,min:m,name:nm,phone:ph,pay:'cash',label:lab,docName:C.dd.name||'',at:Date.now()});await b.commit();$('to_n').value='';$('to_p').value=''},'اتحجز للمريض ✓')},
 block:()=>{const m=sel();if(m==null){T('اختار ميعاد فاضي');return}w(()=>writeBatch(db).set(doc(db,'slots',C.did+'_'+D+'_'+m),{doctorId:C.did,date:D,min:m}).commit(),'اتقفل الميعاد 🔒')},
 unblock:id=>w(()=>writeBatch(db).delete(doc(db,'slots',id)).commit(),'اتفتح الميعاد')};
/* ربط الأزرار: التمرجي يفتح الشاشة الجديدة، والدكتور ياخد زرار في كارته */
function hook(){if(!window.TM||window.TM.__o)return false;window.TM.__o=1;window.TM.open=()=>openOps();return true}
const hk=setInterval(()=>{if(hook())clearInterval(hk)},300);
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;const c=$('tm_card');if(c&&/فريق العيادة/.test(c.textContent)&&!$('to_b')){const b=document.createElement('button');b.id='to_b';b.className='pbtn';b.style.margin='0 0 10px';b.textContent='📋 إدارة حجوزات اليوم';b.onclick=()=>openOps();c.insertBefore(b,c.firstChild)}})}).observe(document.body,{childList:true,subtree:true});
const nv=$('nv');if(nv)nv.addEventListener('click',()=>{const ov=$('tmo');if(ov&&ov.style.display=='block')window.TO.close()},true);
