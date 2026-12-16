import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,writeBatch,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app);
const $=i=>document.getElementById(i);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let U=null,MYPH='';
onAuthStateChanged(auth,async u=>{U=u;MYPH='';if(u){try{const s=await getDoc(doc(db,'photos',u.uid));if(s.exists())MYPH=s.data().data||''}catch(e){}}patch()});
const VIL=['بني مزار','بني علي','حلوة','الخواجة','أبشاق'],SPECS=['باطنة','أطفال','عظام','نساء وتوليد','أنف وأذن وحنجرة','عيون','أسنان','جلدية','مسالك بولية'];
const RL={patient:['🙂','مريض'],doctor:['🩺','دكتور'],pharmacy:['💊','صيدلية'],xray:['🩻','مركز أشعة'],lab:['🧬','معمل تحاليل'],hospital:['🏥','مستشفى']};
const URL_={patient:'patient',doctor:'doctor',pharmacy:'pharmacy',lab:'lab',xray:'lab',hospital:'lab'};
const PT={pharmacy:'ph',lab:'lb',xray:'xr',hospital:'hs'};
const SP={xray:'مركز أشعة',hospital:'مستشفى'};
let R={role:null,full:'',thumb:''};
const css=document.createElement('style');css.textContent=`.rg-av{width:112px;height:112px;border-radius:50%;background:var(--tint);color:var(--teal);display:grid;place-items:center;font-size:44px;font-weight:700;background-size:cover;background-position:center;flex:none;border:3px solid var(--line)}
.rg-ph{display:flex;align-items:center;gap:14px;margin:6px 0 4px}.rg-ph .bt2{border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:700;border-radius:14px;padding:11px 18px;cursor:pointer}`;document.head.appendChild(css);
const gate=()=>$('gate');
function step0(){return `<div class="in" data-reg="1"><header><div class="logo">أهلاً بيك في روشتة</div><p class="sub">إنت مين؟</p></header><div class="pad">${Object.entries(RL).map(([k,v])=>`<button class="role" onclick="RG.pick('${k}')"><span>${v[0]}</span><b>${v[1]}</b></button>`).join('')}<button class="btn ghost" onclick="X_adm()">دخول الإدارة</button></div></div>`}
const isB=r=>r!='patient';
function step1(){const r=R.role,b=isB(r),dr=r=='doctor',pl=!dr&&b;
 const nameL=dr?'اسم الدكتور':r=='patient'?'الاسم':'اسم '+(r=='pharmacy'?'الصيدلية':r=='lab'?'المعمل':r=='xray'?'المركز':'المستشفى');
 const phL=dr?'صورتك (إجباري)':r=='pharmacy'?'صورة الصيدلية (إجباري)':r=='lab'?'صورة المعمل (إجباري)':r=='xray'?'صورة المركز (إجباري)':r=='hospital'?'صورة المستشفى (إجباري)':'صورتك الشخصية (اختياري)';
 return `<div class="in" data-reg="1"><button class="back" onclick="RG.back()">› رجوع</button><header style="padding-top:0"><div class="logo">${RL[r][0]} تسجيل ${RL[r][1]}</div><p class="sub">${r=='patient'?'اسمك ورقمك بس، وتبدأ على طول.':'بياناتك هتتراجع من الإدارة قبل التفعيل.'}</p></header><div class="pad">
 <label>${phL}</label><div class="rg-ph"><div class="rg-av" id="rg_av"${R.thumb?` style="background-image:url(${R.thumb})"`:''}>${R.thumb?'':'؟'}</div><div><button class="bt2" type="button" onclick="document.getElementById('rg_f').click()">ارفع صورة</button><input id="rg_f" type="file" accept="image/*" style="display:none" onchange="RG.file(this)"></div></div><p class="sub" style="font-size:13px;margin:0 0 6px">${b?'صورة واضحة، بتتصغّر أوتوماتيك عشان تتحفظ.':'اختياري. هتتصغّر أوتوماتيك عشان تتحفظ.'}</p>
 <label for="g_n">${nameL}</label><input id="g_n"><label for="g_p">رقم الموبايل</label><input id="g_p" type="tel" inputmode="tel">
 ${dr?`<label for="g_s">التخصص</label><select id="g_s">${SPECS.map(s=>`<option>${s}</option>`).join('')}</select><label for="g_k">الدرجة</label><select id="g_k"><option>أخصائي</option><option>استشاري</option></select><label for="g_f">سعر الكشف (جنيه)</label><input id="g_f" type="number" inputmode="numeric">`:''}
 ${b?`<label for="g_v">المنطقة</label><select id="g_v">${VIL.map(s=>`<option>${s}</option>`).join('')}</select><label for="g_a">العنوان (الشارع وبجوار إيه)</label><input id="g_a">${(r=='pharmacy'||r=='hospital')?'<label class="chk"><input id="g_o" type="checkbox" style="width:auto"> مفتوحة ٢٤ ساعة</label>':''}<label for="g_l">رقم الترخيص (تجريبي، اكتب أي حاجة)</label><input id="g_l">`:''}
 <button class="btn" onclick="RG.send()">${r=='patient'?'ابدأ':'ابعت طلب الانضمام'}</button><p class="err" id="g_er"></p></div></div>`}
function render(){const g=gate();if(!g||g.style.display=='none')return;if(g.querySelector('[data-reg]'))return;
 if(g.querySelector('#a_e')||g.querySelector('#g_er')&&!g.querySelector('.role'))return;
 if(g.querySelector('.role')){R={role:null,full:'',thumb:''};g.innerHTML=step0()}else if(g.querySelector('#g_n')){g.innerHTML=step1()}}
new MutationObserver(()=>{render();patch()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
async function proc(f,size,q){const img=new Image();img.src=URL.createObjectURL(f);await img.decode();const c=document.createElement('canvas');c.width=c.height=size;const s=Math.max(size/img.width,size/img.height),w=img.width*s,h=img.height*s;c.getContext('2d').drawImage(img,(size-w)/2,(size-h)/2,w,h);return c.toDataURL('image/jpeg',q)}
const er=t=>{const e=$('g_er');if(e)e.textContent=t};
window.RG={pick:r=>{R={role:r,full:'',thumb:''};const g=gate();g.innerHTML=step1()},back:()=>{R={role:null,full:'',thumb:''};gate().innerHTML=step0()},
 file:async inp=>{const f=inp.files&&inp.files[0];if(!f)return;try{R.full=await proc(f,320,.72);R.thumb=await proc(f,200,.7);const a=$('rg_av');a.style.backgroundImage='url('+R.thumb+')';a.textContent=''}catch(e){er('الصورة دي مش شغالة. جرّب صورة تانية.')}},
 send:async()=>{const r=R.role,b=isB(r),v=i=>$(i)?$(i).value.trim():'',name=v('g_n').replace(/^د\.?\s*/,''),phone=v('g_p').replace(/[\s-]/g,'');
  if(name.length<2){er('اكتب الاسم.');return}if(!/^\d{8,15}$/.test(phone)){er('اكتب رقم موبايل صحيح.');return}
  if(b&&!R.full){er('رفع الصورة إجباري. دوس "ارفع صورة".');return}
  if(r=='doctor'&&!(+v('g_f')>0)){er('اكتب سعر الكشف.');return}
  const u=auth.currentUser;if(!u||u.email){er('استنى ثانية وجرّب تاني.');return}
  try{const bt=writeBatch(db);
   bt.set(doc(db,'users',u.uid),{role:URL_[r],name,phone,status:r=='patient'?'active':'pending',at:Date.now()});
   if(r=='doctor')bt.set(doc(db,'doctors',u.uid),{name:'د. '+name,spec:v('g_s'),rank:v('g_k'),village:v('g_v'),place:v('g_a'),addr:v('g_v')+' · '+v('g_a'),fee:+v('g_f')||100,from:17,to:21,off:5,years:0,phone,license:v('g_l'),active:false,img:R.thumb});
   else if(b){const d={type:PT[r],name,village:v('g_v'),place:v('g_a'),phone,open24:!!($('g_o')&&$('g_o').checked),license:v('g_l'),active:false,img:R.thumb};if(SP[r])d.spec=SP[r];bt.set(doc(db,'places',u.uid),d)}
   if(R.full)bt.set(doc(db,'photos',u.uid),{data:R.full});
   er('بنبعت...');await bt.commit();window.toast&&window.toast(r=='patient'?'أهلاً بيك ✓':'اتبعت طلبك للإدارة ✓');setTimeout(()=>location.reload(),600)}
  catch(e){er('حصلت مشكلة ('+(e.code||'')+'). جرّب تاني.')}}};
/* عرض الصور المرفوعة في القوائم والبروفايلات */
let PLX={},PLI={},DCX={};
onSnapshot(collection(db,'places'),s=>{PLX={};PLI={};s.docs.forEach(d=>{const x=d.data();PLI[d.id]=x;if(x.img)PLX[x.name]=x.img});patch()},()=>{});
onSnapshot(query(collection(db,'doctors'),where('active','==',true)),s=>{DCX={};s.docs.forEach(d=>{const x=d.data();if(x.img)DCX[x.name]=x.img});patch()},()=>{});
let pq=0;function patch(){if(pq)return;pq=requestAnimationFrame(()=>{pq=0;run()})}
function run(){
 document.querySelectorAll('.pc .bzth:not([data-i])').forEach(th=>{const b=th.closest('.pc').querySelector('.inf b'),im=b&&PLX[b.textContent.trim()];if(im){th.dataset.i='1';th.innerHTML=`<img src="${im}" style="width:100%;height:100%;object-fit:cover;display:block">`}});
 ['bzp','hsp'].forEach(id=>{const ov=$(id);if(!ov||ov.style.display!='block')return;const h=ov.querySelector('.bzh .ov h1'),box=ov.querySelector('.bzh'),im=h&&PLX[h.textContent.trim()];if(im&&box&&!box.dataset.i){box.dataset.i='1';const sv=box.querySelector('svg');if(sv)sv.outerHTML=`<img src="${im}" style="width:100%;height:100%;object-fit:cover;display:block">`}});
 document.querySelectorAll('.dc .ph:not([data-i])').forEach(ph=>{const b=ph.closest('.dc').querySelector('.dci b'),im=b&&DCX[b.textContent.trim()];if(im){ph.dataset.i='1';ph.style.backgroundImage=`url(${im})`;ph.style.backgroundSize='cover';ph.style.backgroundPosition='center'}});
 const big=document.querySelector('.big');if(big&&!big.dataset.i){const h=big.querySelector('h1'),im=h&&DCX[h.textContent.trim()];if(im){big.dataset.i='1';big.style.backgroundImage=`url(${im})`;big.style.backgroundSize='cover';big.style.backgroundPosition='center'}}
 const px=$('px');if(px&&MYPH){px.querySelectorAll('.ph2 .av3').forEach(a=>{if(a.textContent.trim()=='🙂'&&!a.dataset.i){a.dataset.i='1';a.textContent='';a.style.backgroundImage=`url(${MYPH})`;a.style.backgroundSize='cover';a.style.backgroundPosition='center'}})}
 const bz=px&&px.querySelector('#bz');if(bz&&U&&!bz.dataset.m){const p=PLI[U.uid];if(p&&(p.type=='xr'||p.type=='hs')){bz.dataset.m='1';bz.innerHTML=`<div class="cdp"><h5>${p.type=='hs'?'لوحة المستشفى':'لوحة مركز الأشعة'}</h5><p>حسابك اتفعّل وبياناتك ظاهرة للمرضى. لوحة التحكم الخاصة بـ${p.type=='hs'?'المستشفى':'مركز الأشعة'} (الحجوزات والإحصائيات) قيد التجهيز وهتتفعل في التحديث الجاي.</p></div>`}}}
