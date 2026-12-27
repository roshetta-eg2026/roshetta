import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,updateDoc,deleteField,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=t=>window.toast&&window.toast(t);
const p2=x=>(x<10?'0':'')+x,key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
/*PURE*/
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const nf=new Intl.NumberFormat('ar-EG');
const hl=h=>h==0||h==24?'١٢ منتصف الليل':h<12?nf.format(h)+' ص':h==12?'١٢ ظهراً':nf.format(h-12)+' م';
const sum=d=>(d.open24?'مفتوح ٢٤ ساعة':'من '+hl(d.from!=null?d.from:8)+' إلى '+hl(d.to!=null?d.to:22))+(d.off!=null&&d.off!==''?' · الإجازة: '+DAYS[d.off]:' · من غير إجازة أسبوعية')+(d.shut?' · مقفول مؤقتاً':'');
/*END*/
const css=document.createElement('style');css.textContent=`#sch{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:38;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}
#sch select,#sch input[type=date]{width:100%}#sch .sw{display:flex;align-items:center;gap:10px;font-weight:700;margin:6px 0}#sch .sw input{width:22px;height:22px;flex:none}
#sch .dch{display:inline-flex;align-items:center;gap:6px;background:#EDE7FF;color:#5B3FD0;border-radius:12px;padding:6px 10px;margin:4px 4px 0 0;font-weight:700;font-size:13px}#sch .dch button{border:0;background:none;color:#C2335A;font-size:16px;cursor:pointer;padding:0}
.sch-x{display:inline-block;margin:6px 4px 0 0}`;document.head.appendChild(css);
let O=null,PL={},S=null;
onAuthStateChanged(auth,async u=>{O=null;if(u&&!(u.email&&u.email.toLowerCase()==ADMIN)){try{const s=await getDoc(doc(db,'places',u.uid));if(s.exists()&&['ph','lb','xr'].includes(s.data().type))O={uid:u.uid,...s.data()}}catch(e){}}run()});
onSnapshot(query(collection(db,'places'),where('active','==',true)),s=>{PL={};s.docs.forEach(d=>{const x=d.data();if(x.name)PL[String(x.name).trim()]=x});if(O&&PL[O.name])Object.assign(O,PL[O.name]);run()},()=>{});
function run(){const px=$('px');
 if(px){const root=px.querySelector('.pn'),hd=root&&root.querySelector('.ph2');if(hd){let c=$('sch_card');
  if(!O){if(c)c.remove()}else{const h=`<h5>⏰ مواعيد الدوام والإجازات</h5><p style="margin:0 0 6px">${esc(sum(O))}</p><button class="pbtn" onclick="SC.open()">عدّل المواعيد</button>`;
   if(!c){c=document.createElement('div');c.id='sch_card';c.className='cdp';hd.insertAdjacentElement('afterend',c)}if(c.dataset.h!==h){c.dataset.h=h;c.innerHTML=h}}}}
 const today=key(new Date()),mk=(d)=>d&&(d.shut||(d.closed||[]).includes(today))?(d.shut?'🚫 مقفول مؤقتاً':'🚫 إجازة النهارده'):null;
 document.querySelectorAll('.pc').forEach(c=>{const b=c.querySelector('.inf b'),host=c.querySelector('.inf');if(!b||!host)return;const t=mk(PL[b.textContent.trim()]);let s=c.querySelector('.sch-x');
  if(t){if(!s){s=document.createElement('span');s.className='sb r sch-x';host.appendChild(s)}if(s.textContent!==t)s.textContent=t}else if(s)s.remove()});
 const o=$('bzp');if(o&&o.style.display=='block'){const h=o.querySelector('.bzh .ov h1');if(h){const t=mk(PL[h.textContent.trim()]);let s=o.querySelector('.sch-x');if(t){if(!s){s=document.createElement('span');s.className='sb r sch-x';h.insertAdjacentElement('afterend',s)}if(s.textContent!==t)s.textContent=t}else if(s)s.remove()}}}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;run()})}).observe(document.body,{childList:true,subtree:true});
const hopts=(a,b,v)=>{let h='';for(let i=a;i<=b;i++)h+=`<option value="${i}"${i==v?' selected':''}>${hl(i)}</option>`;return h};
function dchips(){const e=$('sc_c');if(!e)return;e.innerHTML=S.closed.map(d=>`<span class="dch">${new Date(d+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}<button onclick="SC.delD('${d}')">✕</button></span>`).join('')||'<p style="color:#6E67A0;margin:6px 0 0">مفيش إجازات في أيام معينة.</p>'}
window.SC={open:async()=>{if(!O)return;let d=O;try{const s=await getDoc(doc(db,'places',O.uid));if(s.exists())d=s.data()}catch(e){}
  const today=key(new Date());S={open24:!!d.open24,from:d.from!=null?+d.from:8,to:d.to!=null?+d.to:22,off:d.off!=null&&d.off!==''?+d.off:'',closed:(d.closed||[]).filter(x=>x>=today).sort(),shut:!!d.shut};
  let o=$('sch');if(!o){o=document.createElement('div');o.id='sch';document.body.appendChild(o)}o.style.display='block';o.scrollTop=0;
  o.innerHTML=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="SC.close()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">⏰ مواعيد الدوام</b><br><span style="font-size:13px;opacity:.9">${esc(d.name||'')}</span></div></div></div>
 <div class="cdp"><label class="sw"><input type="checkbox" id="sc_24"${S.open24?' checked':''} onchange="SC.t24()"> مفتوح ٢٤ ساعة</label><div id="sc_h"><label>بيفتح الساعة</label><select id="sc_f">${hopts(0,23,S.from)}</select><label>بيقفل الساعة</label><select id="sc_t">${hopts(1,24,S.to)}</select></div>
 <label>الإجازة الأسبوعية</label><select id="sc_o"><option value="">مفيش إجازة أسبوعية</option>${DAYS.map((x,i)=>`<option value="${i}"${S.off===i?' selected':''}>${x}</option>`).join('')}</select></div>
 <div class="cdp"><h5>إجازة في يوم معيّن</h5><input type="date" id="sc_d" min="${key(new Date())}"><button class="pbtn" onclick="SC.addD()">أضف يوم إجازة</button><div id="sc_c"></div></div>
 <div class="cdp"><label class="sw"><input type="checkbox" id="sc_s"${S.shut?' checked':''}> مقفول مؤقتاً (ظرف طارئ)</label><p class="sub" style="margin:0">هيظهر للناس إنك مقفول لحد ما تشيل العلامة دي.</p></div>
 <div class="cdp"><button class="pbtn" onclick="SC.save()">حفظ المواعيد</button></div></div>`;SC.t24();dchips()},
 close:()=>{const o=$('sch');if(o){o.style.display='none';o.innerHTML=''}},
 t24:()=>{const h=$('sc_h');if(h)h.style.display=$('sc_24').checked?'none':'block'},
 addD:()=>{const v=$('sc_d').value;if(!v){T('اختار اليوم الأول');return}if(!S.closed.includes(v))S.closed.push(v);S.closed.sort();$('sc_d').value='';dchips()},
 delD:d=>{S.closed=S.closed.filter(x=>x!=d);dchips()},
 save:async()=>{const o24=$('sc_24').checked,f=+$('sc_f').value,t=+$('sc_t').value,off=$('sc_o').value;
  if(!o24&&f>=t){T('وقت الفتح لازم يبقى قبل وقت القفل. لو شغال لبعد منتصف الليل اختار "مفتوح ٢٤ ساعة".');return}
  try{await updateDoc(doc(db,'places',O.uid),{open24:o24,from:f,to:t,off:off===''?deleteField():+off,closed:S.closed,shut:$('sc_s').checked});
   Object.assign(O,{open24:o24,from:f,to:t,off:off===''?null:+off,closed:S.closed,shut:$('sc_s').checked});T('اتحفظت المواعيد ✓');SC.close();run()}catch(e){T('حصلت مشكلة ('+(e.code||'')+')')}}};
const nv=$('nv');if(nv)nv.addEventListener('click',()=>{const o=$('sch');if(o&&o.style.display=='block')window.SC.close()},true);
