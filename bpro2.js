import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,getDocs,query,where}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp()),auth=getAuth(getApp());
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:2}).format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1<10?'0':'')+(d.getMonth()+1)+'-'+(d.getDate()<10?'0':'')+d.getDate();
const tmn=m=>{const h=Math.floor(m/60),mi=m%60,f=new Intl.NumberFormat('ar-EG');return f.format(h%12||12)+':'+(mi<10?'٠':'')+f.format(mi)+' '+(h<12?'ص':'م')};
const css=document.createElement('style');css.textContent=`#tmo{z-index:40!important}#bmn{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:39;background:#F4F1FF;overflow:auto;max-width:480px;margin:0 auto;display:none}.bk-lb{font-weight:700;display:block;margin-bottom:4px}.bk-ib{display:flex;gap:8px}.bk-ib>div{flex:1;min-width:0}.bk-ib small{color:#6E67A0}`;document.head.appendChild(css);
/* ===== ١) التواريخ: يوم معيّن + من/إلى، والحجز اليدوي يظهر فوق الشاشة ===== */
function fix(){const o=$('bk2');if(!o||o.style.display!='block')return;
 const a=$('bk_a'),b=$('bk_b');if(a&&b&&!$('bk_d')){const av=a.value,bv=b.value,chip=o.querySelector('.bk-chips button.on'),single=av&&av==bv,rng=av&&bv&&av!=bv&&!chip,box=a.closest('.bk-dt');
  const h=`<div class="bk-c" style="padding:10px 14px"><b class="bk-lb">📅 يوم معيّن</b><input type="date" id="bk_d" value="${single?av:''}" onchange="BPRO.d1()"></div><div class="bk-c" style="padding:10px 14px"><b class="bk-lb">📆 من تاريخ إلى تاريخ</b><div class="bk-ib"><div><small>من</small><input type="date" id="bk_a" value="${rng?av:''}" onchange="BPRO.rg()"></div><div><small>إلى</small><input type="date" id="bk_b" value="${rng?bv:''}" onchange="BPRO.rg()"></div></div></div>`;
  box.insertAdjacentHTML('beforebegin',h);box.remove()}
 const d=o.querySelector('details');if(d&&d.parentElement&&d.parentElement.classList.contains('bk-c'))d.parentElement.outerHTML='<div class="bk-row2"><button onclick="BPRO.mine()">🧑‍⚕️ حجوزاتي أنا كمريض</button></div>'}
/* ===== ٢) حجوزاتي أنا كمريض: من الحساب نفسه وبالتصنيف ===== */
let MB=[],MO=[],PN={},MT='d';
const pid=id=>{const m=/^(.*)_(\d{4}-\d{2}-\d{2})_(\d+)$/.exec(String(id));return m?{d:m[1],date:m[2],min:+m[3]}:{d:'',date:'',min:0}};
const OS={new:'جديد',confirmed:'اتأكّد',sampled:'اتسحبت العينة',processing:'قيد التحليل',ready:'جاهز',done:'تم',cancelled:'ملغي'};
async function load(){const u=auth.currentUser;MB=[];MO=[];PN={};if(!u)return;try{(await getDocs(collection(db,'lib',u.uid,'bk'))).docs.forEach(d=>MB.push(d.data()))}catch(e){}
 try{JSON.parse(localStorage.getItem('rsh_m')||'[]').forEach(b=>{if(b&&b.id&&!MB.some(x=>x.id==b.id))MB.push(b)})}catch(e){}
 try{MO=(await getDocs(query(collection(db,'orders'),where('uid','==',u.uid)))).docs.map(d=>({id:d.id,...d.data()}))}catch(e){}
 try{(await getDocs(query(collection(db,'places'),where('active','==',true)))).docs.forEach(d=>PN[d.id]=d.data().name)}catch(e){}}
function draw(){const o=$('bmn');if(!o)return;const T2=[['d','👨‍⚕️ دكاترة'],['ph','💊 صيدليات'],['lb','🧬 معامل'],['xr','🩻 أشعة'],['hs','🏥 مستشفيات']],today=key(new Date());
 let h=`<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="BPRO.mineClose()">›</button><div style="flex:1;line-height:1.35"><b style="font-size:19px">🧑‍⚕️ حجوزاتي أنا كمريض</b><br><span style="font-size:13px;opacity:.9">اللي عملته بحسابك إنت كمريض</span></div></div></div></div><div class="bk-chips">${T2.map(t=>`<button class="${MT==t[0]?'on':''}" onclick="BPRO.mt('${t[0]}')">${t[1]}</button>`).join('')}</div>`;
 if(MT=='d'){const L=MB.slice().sort((a,b)=>pid(b.id).date>pid(a.id).date?1:-1);h+=`<div class="bk-c"><h5>الدكاترة اللي حجزت عندهم (${n(L.length)})</h5>${L.map(b=>{const p=pid(b.id),past=p.date<today;return `<div class="bk-kv"><div><b>${esc(b.docName||'دكتور')}</b><br><small>${esc(b.label||p.date)} · ${tmn(p.min)}</small></div><span class="sb ${past?'g':'p'}">${past?'فات':'قادم'}</span></div>`}).join('')||'<small style="color:#6E67A0">لسه ما حجزتش عند أي دكتور بحسابك ده.</small>'}</div>`}
 else if(MT=='hs')h+='<div class="bk-c"><small style="color:#6E67A0">الحجز في المستشفيات لسه مش متاح في التطبيق.</small></div>';
 else{const L=MO.filter(x=>x.kind==MT).sort((a,b)=>(b.at||0)-(a.at||0)),A={};L.forEach(x=>(x.items||[]).forEach(i=>{const k=i.n||i.name||'';A[k]=(A[k]||0)+(+i.q||1)}));
  h+=`<div class="bk-c"><h5>${{ph:'الأدوية اللي اشتريتها',lb:'التحاليل اللي عملتها',xr:'الأشعة اللي عملتها'}[MT]}</h5>${Object.keys(A).map(k=>`<div class="bk-kv"><span>${esc(k)}</span><b>× ${n(A[k])}</b></div>`).join('')||'<small style="color:#6E67A0">مفيش.</small>'}</div><div class="bk-c"><h5>${{ph:'الصيدليات اللي اشتريت منها',lb:'المعامل',xr:'مراكز الأشعة'}[MT]} (${n(L.length)} طلب)</h5>${L.map(x=>`<div class="bk-kv"><div><b>${esc(PN[x.placeId]||'مكان')}</b><br><small>${esc(x.day||'')} · ${(x.items||[]).map(i=>esc(i.n||i.name||'')+' ×'+n(i.q||1)).join('، ')}</small></div><div style="text-align:left"><span class="sb ${x.status=='done'||x.status=='ready'?'g':x.status=='cancelled'?'r':'p'}">${OS[x.status]||x.status}</span><br><b>${x.total!=null?n(x.total)+' ج':''}</b></div></div>`).join('')||'<small style="color:#6E67A0">مفيش.</small>'}</div>`}
 o.innerHTML=h}
function P(){if(!window.BPRO||BPRO.__2)return;BPRO.__2=1;
 BPRO.d1=()=>{const v=$('bk_d').value;if(!v)return;$('bk_a').value=v;$('bk_b').value=v;BPRO.rg()};
 BPRO.mine=async()=>{let o=$('bmn');if(!o){o=document.createElement('div');o.id='bmn';document.body.appendChild(o)}o.style.display='block';o.scrollTop=0;o.innerHTML='<div class="pn"><div class="ph2"><div class="r1"><button class="ib" onclick="BPRO.mineClose()">›</button><b>🧑‍⚕️ حجوزاتي أنا كمريض</b></div></div><p class="sub" style="padding:18px">بنحمّل...</p></div>';await load();draw()};
 BPRO.mt=t=>{MT=t;draw()};BPRO.mineClose=()=>{const o=$('bmn');if(o){o.style.display='none';o.innerHTML=''}}}
setInterval(()=>{P();fix()},400);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#nv button'))BPRO.mineClose&&BPRO.mineClose()},true);
