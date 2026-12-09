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
const DAYS=['سبت','أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة'],DG=[6,0,1,2,3,4,5];
const ST={active:['مفعّل','#16A06A'],pending:['مستني الموافقة','#D9822B'],suspended:['موقوف','#E0527A'],rejected:['مرفوض','#E0527A']};
const GRN='#16A06A',RED='#E0384F';
let X={me:null,admin:false,ent:null,tid:null,sub:'doctor',BK:[],U:[],D:[],P:[],AB:[],step:0,role:null,open:false,gs:0,off:null,photo:'',ok:0,q:'',sp:'d',sd:'',cper:'w',ad:''};
let unE=null,unB=null,unA=[];
const css=document.createElement('style');css.textContent=`
.cw{margin:0!important}.cr{margin:0 18px}
.ar{background:none!important;box-shadow:none!important;width:18px!important;height:56px!important;border-radius:0!important;color:#038E91!important;font-size:30px!important;padding:0!important;font-weight:700;overflow:visible}
.cw>.ar:first-child{left:0!important}.cw>.ar:last-child{right:0!important}
.cmpw{background-position:0 100%!important}
#gate{position:fixed;inset:0;z-index:20;background:var(--bg);overflow:auto;display:none}
#px{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:5;background:#F4F1FF;overflow:auto;display:none}nav{z-index:6}
.in{max-width:480px;margin:0 auto;padding-bottom:24px}
.role{display:flex;align-items:center;gap:14px;width:100%;padding:18px;margin:10px 0;border:1px solid var(--line);border-radius:18px;background:var(--card);font:inherit;font-size:18px;color:var(--ink);cursor:pointer}.role span{font-size:34px}
.chk{display:flex;gap:8px;align-items:center}
.pn{max-width:480px;margin:0 auto;color:#1F1A44;padding-bottom:20px}
.pn *{box-sizing:border-box}
.ph2{background:linear-gradient(135deg,#4B2FC4,#7C4DFF 70%,#9B7BFF);color:#fff;padding:14px 16px 16px;border-radius:0 0 30px 30px;box-shadow:0 8px 24px rgba(91,63,208,.25)}
.r1{display:flex;align-items:center;gap:10px}
.av3{width:56px;height:56px;border-radius:50%;border:2px solid #ffffff90;background-color:#ffffff33;display:grid;place-items:center;font-size:26px;flex:none;background-repeat:no-repeat}
.ib{position:relative;width:44px;height:44px;border-radius:50%;background:#ffffff2e;display:grid;place-items:center;font-size:20px;border:0;color:#fff;cursor:pointer;flex:none}
.ib sup{position:absolute;top:-4px;right:-2px;background:#FF4D6D;color:#fff;border-radius:10px;min-width:18px;height:18px;font-size:11px;display:grid;place-items:center;padding:0 4px}
.ib i{position:absolute;top:7px;right:9px;width:9px;height:9px;border-radius:50%;background:#FF4D6D}
.sb2{margin-top:12px;background:#fff;border-radius:22px;padding:0 14px;height:46px;display:flex;align-items:center;gap:8px;color:#8B84B8}
.sb2 input{border:0!important;padding:0!important;background:none!important;height:100%;color:#1F1A44}
.rowh{display:flex;justify-content:space-between;align-items:center;padding:16px 16px 0}
.cdp{background:#fff;border-radius:22px;padding:14px;margin:14px 14px 0;box-shadow:0 4px 16px rgba(91,63,208,.09)}
.cdp h5{margin:0 0 10px;font-size:16px;display:flex;justify-content:space-between;align-items:center;gap:6px}
.pill2{border:0;background:#EDE7FF;color:#5B3FD0;border-radius:14px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.pill2.on{background:#5B3FD0;color:#fff}
.t4{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:0 14px;margin-top:14px}
.tl{background:#fff;border:1px solid #E6DEFF;border-radius:20px;padding:14px 8px;text-align:center;box-shadow:0 4px 14px rgba(91,63,208,.08);cursor:pointer;font:inherit;color:#1F1A44}.tl span{display:block;font-size:30px}.tl b{display:block}.tl small{color:#8B84B8}
.kpi3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.kp3{background:#F4F1FF;border-radius:16px;padding:10px 4px;text-align:center}.kp3 b{display:block;font-size:18px}.kp3 small{font-size:11px;color:#6E67A0}.kp3 em{font-style:normal;font-size:12px;color:#16A06A;font-weight:700}
.dn{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;flex:none}.dn>div{width:72px;height:72px;border-radius:50%;background:#fff;display:grid;place-items:center;text-align:center;font-weight:700;line-height:1.2;font-size:18px}
.bs{display:flex;align-items:flex-end;gap:6px;height:150px}.bc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:#6E67A0;cursor:pointer;text-align:center;line-height:1.25}.bc i{display:block;width:16px}
.lbl{display:flex}.lbl span{text-align:center;font-size:10px;color:#6E67A0;line-height:1.25;overflow:visible;white-space:nowrap}.lbl span b{color:#1F1A44;font-size:11px}
.ttl{margin:14px 0 6px;font-weight:700}
.rp{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #F0ECFF}.rp:last-child{border:0}.rp .tm{min-width:64px;font-weight:700;font-size:13px;color:#5B3FD0}.rp .x{flex:1;line-height:1.35}.rp small{color:#6E67A0}
.sb{display:inline-block;border-radius:10px;padding:2px 10px;font-size:12px;font-weight:700}.sb.g{background:#E3F6EA;color:#16A06A}.sb.p{background:#EDE7FF;color:#5B3FD0}.sb.r{background:#FFE3E8;color:#C2335A}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;direction:rtl;text-align:center}.cal b{font-size:11px;color:#6E67A0;padding:4px 0}
.cal button{border:0;background:none;font:inherit;height:36px;border-radius:12px;color:#1F1A44;cursor:pointer;position:relative}
.cal button.td{background:#5B3FD0;color:#fff}.cal button.vc{background:#FFE3E8;color:#C2335A;font-weight:700}.cal button.of{color:#B8B2D8}
.cal button.hb::after{content:'';position:absolute;bottom:3px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:#7C4DFF}
.li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid #F0ECFF}.li:last-child{border:0}
.li .a{width:42px;height:42px;border-radius:50%;background:#EDE7FF;display:grid;place-items:center;font-size:20px;flex:none}.li .x{flex:1;line-height:1.4}.li small{color:#6E67A0}
.bdg{display:inline-block;background:#E3F6EA;color:#16A06A;border-radius:10px;padding:2px 10px;font-weight:700;font-size:12px}
.bt{border:0;border-radius:14px;padding:7px 12px;font:inherit;font-weight:700;font-size:13px;cursor:pointer}.bt.ok{background:#DDF5E6;color:#16A06A}.bt.no{background:#FFE3E8;color:#C2335A}.bt.pp{background:#5B3FD0;color:#fff}
.pbtn{display:block;width:100%;border:0;border-radius:16px;background:linear-gradient(135deg,#5B3FD0,#7C4DFF);color:#fff;font:inherit;font-weight:700;font-size:16px;padding:14px;margin-top:12px;cursor:pointer}
.tbl{width:100%;border-collapse:collapse;font-size:13px}.tbl th{background:#F0ECFF;color:#4B3FA0;padding:8px 4px}.tbl td{padding:8px 4px;text-align:center;border-bottom:1px solid #F0ECFF}
.pn input,.pn select{background:#fff;border:1px solid #E1D9FF;color:#1F1A44;width:100%;padding:11px;border-radius:12px;font:inherit}.pn label{display:block;margin:10px 0 4px;font-weight:700;font-size:14px}
.pn .chip{background:#EDE7FF;color:#5B3FD0;border:0}.pn .chip.on{background:#5B3FD0;color:#fff}
.sc{display:flex;gap:8px;overflow-x:auto}.sc button{flex:none}`;document.head.appendChild(css);
const gate=document.createElement('div');gate.id='gate';document.body.appendChild(gate);
const px=document.createElement('div');px.id='px';document.body.appendChild(px);
function T(t){window.toast&&window.toast(t)}
function dm(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const by=r=>X.U.filter(u=>u.role==r);
const stl=s=>{const t=ST[s]||['',''];return `<span style="font-size:12px;font-weight:700;color:${t[1]}">${t[0]}</span>`};
const k3=(a,l,e)=>`<div class="kp3"><b>${a}</b><small>${l}</small>${e?`<br><em>↑ ${e}</em>`:''}</div>`;
const donut=(v,col,ctr)=>{let a=0;const t=v.reduce((x,y)=>x+y,0)||1;const g=v.map((x,i)=>{const s=a;a+=x/t*100;return `${col[i]} ${s}% ${a}%`}).join(',');return `<div class="dn" style="background:conic-gradient(${g})"><div>${ctr}</div></div>`};
const addD=(k,m)=>{const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+m);return key(d)};
const wsat=k=>addD(k,-((new Date(k+'T12:00:00').getDay()+1)%7));
const dnum=k=>n(+k.slice(8));
const hl=h=>n(h%12||12)+(h<12?' ص':' م');
const NM=['أحمد','محمد','محمود','مصطفى','علي','حسن','خالد','عمر','يوسف','إبراهيم','سارة','منى','هدى','نور','آية','مريم','فاطمة','ندى'],NL=['علي','حسن','محمود','عبد الله','سعيد','إبراهيم','فؤاد','السيد','صلاح','عثمان','نصر','جابر'];
function dayData(d,k,B){const r=dm(d.id+'|'+k),T0=key(new Date()),now=new Date(),nm=now.getHours()*60+now.getMinutes(),f=(d.from||17)*60,t=(d.to||21)*60,sl=[];for(let m=f;m<t;m+=15)sl.push(m);
 const rows=B.filter(b=>b.date==k).map(b=>({m:b.min,n:b.name,p:b.phone,real:1,c:0})),used=new Set(rows.map(x=>x.m)),free=sl.filter(m=>!used.has(m)),want=Math.max(rows.length,Math.round(sl.length*(.35+.4*r())));
 while(rows.length<want&&free.length){const m=free.splice(Math.floor(r()*free.length),1)[0];rows.push({m,n:NM[Math.floor(r()*NM.length)]+' '+NL[Math.floor(r()*NL.length)],p:'01'+[0,1,2,5][Math.floor(r()*4)]+String(Math.floor(r()*1e8)).padStart(8,'0'),real:0,c:r()<.14?1:0})}
 rows.forEach(x=>{x.st=x.c?'ملغي':k<T0?'مكتمل':k>T0?'مؤكد':(x.m<nm?'مكتمل':'مؤكد')});rows.sort((a,b)=>a.m-b.m);
 const c=rows.filter(x=>x.c).length;return{rows,total:rows.length,canc:c,done:rows.length-c}}
function hourC(D,d){const a=[],c=[],L=[];for(let h=d.from||17;h<(d.to||21);h++){a.push(D.rows.filter(x=>!x.c&&Math.floor(x.m/60)==h).length);c.push(D.rows.filter(x=>x.c&&Math.floor(x.m/60)==h).length);L.push(hl(h))}return{a,c,L}}
const rowP=x=>`<div class="rp"><div class="tm">${tm(x.m)}</div><div class="x"><b>${esc(x.n)}</b><br><small>${esc(x.p)}${x.real?'':' · تجريبي'}</small></div><span class="sb ${x.st=='ملغي'?'r':x.st=='مكتمل'?'g':'p'}">${x.st}</span></div>`;
const bars3=(a,c,L,cl)=>{const m=Math.max(...a.map((v,i)=>v+c[i]),1);return `<div class="bs">${a.map((v,i)=>`<div class="bc"${cl?` onclick="${cl[i]}"`:''}><b style="font-size:12px;color:#1F1A44">${n(v+c[i])}</b><div style="display:flex;flex-direction:column;justify-content:flex-end;height:96px;align-items:center"><i style="height:${c[i]/m*92}px;background:#F4A3B8;border-radius:4px 4px 0 0"></i><i style="height:${Math.max(3,v/m*92)}px;background:#5B3FD0;${c[i]?'':'border-radius:4px 4px 0 0'}"></i></div>${L[i]}</div>`).join('')}</div><p style="margin:8px 0 0;font-size:12px;color:#6E67A0"><span style="color:#5B3FD0">● فعلية</span> <span style="color:#E0527A">● ملغية</span> · الرقم فوق العمود = إجمالي الحجوزات</p>`};
function stockH(C,G,W){if(!C.length)return '<p style="color:#6E67A0">مفيش بيانات.</p>';const H=170,mn=Math.min(...C.map(x=>x.l)),mx=Math.max(...C.map(x=>x.h)),pd=(mx-mn)*.1||2,lo=mn-pd,hi=mx+pd,Y=v=>(H-(v-lo)/(hi-lo)*H).toFixed(1),bw=W/C.length;let s='';
 for(let i=1;i<4;i++)s+=`<line x1="0" x2="${W}" y1="${H*i/4}" y2="${H*i/4}" stroke="#E6E0FF" stroke-width="1"/>`;
 s+=`<line x1="0" x2="${W}" y1="${Y(C[0].o)}" y2="${Y(C[0].o)}" stroke="#B8B2D8" stroke-dasharray="4 4"/>`;
 C.forEach((c,i)=>{const x=(i*bw+bw/2).toFixed(1),col=c.off?'#C9C4E4':c.c>=c.o?GRN:RED,top=Y(Math.max(c.o,c.c)),bh=Math.max(2,Math.abs(Y(c.o)-Y(c.c)));s+=`<line x1="${x}" x2="${x}" y1="${Y(c.h)}" y2="${Y(c.l)}" stroke="${col}" stroke-width="1.2"/><rect x="${(x-bw*.32).toFixed(1)}" y="${top}" width="${(bw*.64).toFixed(1)}" height="${bh.toFixed(1)}" rx="1" fill="${col}"/>`});
 return `<div style="direction:ltr"><svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block">${s}</svg><div class="lbl" style="direction:ltr">${G.map(g=>`<span style="flex:${g.n}">${g.t}</span>`).join('')}</div></div>`}
function av(e,z,over){if(over)return `<div class="av3" style="width:${z}px;height:${z}px">${over}</div>`;
 if(e&&X.me&&e.id==X.me.id&&X.photo)return `<div class="av3" style="width:${z}px;height:${z}px;background-image:url(${X.photo});background-size:cover;background-position:center"></div>`;
 const S0=window.SPm;if(S0&&e&&e.ph!=null){const c=S0.cols,r=S0.rows,i=e.ph;return `<div class="av3" style="width:${z}px;height:${z}px;background-image:var(--sp);background-size:${c*z}px ${r*z*4/3}px;background-position:${-(i%c)*z}px ${-Math.floor(i/c)*z*4/3}px"></div>`}
 return `<div class="av3" style="width:${z}px;height:${z}px">${e&&e.type=='ph'?'💊':e&&e.type=='lb'?'🔬':'🩺'}</div>`}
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
 px.innerHTML=h}
function head(t,sub,avh,btn){const up=X.BK.filter(b=>b.date>=key(new Date())).length;return `<div class="ph2"><div class="r1">${btn||'<span class="ib">🩺</span>'}<div style="flex:1;line-height:1.35"><b style="font-size:19px">${t}</b><br><span style="font-size:13px;opacity:.9">${sub}</span></div><button class="ib" onclick="X_notes()">🔔<i></i></button><button class="ib" onclick="X_pts()">👥${up?`<sup>${n(up)}</sup>`:''}</button>${avh}</div><div class="sb2">🔍<input id="q_in" placeholder="ابحث..." value="${esc(X.q)}" oninput="X_q(this.value)"></div></div>`}
function X_notes(){T('مفيش إشعارات جديدة')}
function X_pts(){const e=$('tb')||$('ent');e&&e.scrollIntoView({behavior:'smooth'})}
function patR(){const m=JSON.parse(localStorage.getItem('rsh_m')||'[]').length;return `<div class="pn">${head(esc(X.me.name),'مريض · '+esc(X.me.phone),av(null,56,'🙂'),'<span class="ib">🙂</span>')}<div class="cdp"><h5>حسابي</h5><p>حجوزاتك على التليفون ده: ${n(m)}</p><p style="font-size:13px;color:#6E67A0;margin:0">حسابك مربوط بالتليفون ده لحد ما نفعّل رسالة تأكيد الرقم.</p><button class="pbtn" onclick="X_out()">تبديل الحساب</button></div></div>`}
function waitR(){const s=X.me.status;return `<div class="pn">${head(esc(X.me.name),ROLES[X.me.role][0]+' · '+esc(X.me.phone),av(X.ent,56))}<div class="cdp"><h5>${s=='pending'?'طلبك قيد المراجعة':s=='rejected'?'تم رفض الطلب':'الحساب موقوف'}</h5><p>${s=='pending'?'هتتفعّل لوحة التحكم أول ما الإدارة توافق.':'تواصل مع الإدارة.'}</p><button class="pbtn" onclick="X_out()">تبديل الحساب</button></div></div>`}
function phR(e){return `<div class="pn">${head(esc(X.me.name),ROLES[X.me.role][0]+' · '+esc(X.me.phone),av(e,56))}<div class="cdp"><h5>تم اعتماد حسابك ✓</h5><p>لوحة ${X.me.role=='pharmacy'?'الصيدلية (المخزن والبحث عن الدواء والإحصائيات)':'المعمل (الطلبات وحالتها والإحصائيات)'} جاية في التحديث الجاي بنفس الستايل.</p><button class="pbtn" onclick="X_out()">تبديل الحساب</button></div></div>`}
const cur=()=>X.tid&&X.tid.kind=='doctor'?X.D.find(x=>x.id==X.tid.id):X.ent;
function rowsH(d){const r=dm(d.id+'t');let L=X.BK.slice().sort((a,b)=>b.at-a.at).slice(0,6).map(b=>({n:b.name,p:b.phone,t:tm(b.min),d:String(b.label).split(' ')[0],real:1}));let i=0;
 while(L.length<4&&i++<20){L.push({n:NM[Math.floor(r()*NM.length)]+' '+NL[Math.floor(r()*NL.length)],p:'01'+String(Math.floor(r()*1e9)).padStart(9,'0'),t:tm(16*60+Math.floor(r()*16)*15),d:DAYS[Math.floor(r()*7)],real:0})}
 const q=(X.q||'').trim();L=L.filter(x=>!q||x.n.indexOf(q)>-1||x.p.indexOf(q)>-1);
 return L.map(x=>`<div class="li"><div class="a">${x.real?'🙂':'👤'}</div><div class="x"><b>${esc(x.n)}</b><br><small>${esc(x.p)}${x.real?'':' · تجريبي'}</small></div><div style="text-align:left"><b>${x.t}</b><br><span class="bdg">${esc(x.d)}</span></div></div>`).join('')||'<p style="color:#6E67A0">مفيش نتائج.</p>'}
function calH(d,T0,off){const now=new Date(),y=now.getFullYear(),m=now.getMonth(),cols=(new Date(y,m,1).getDay()+1)%7,dim=new Date(y,m+1,0).getDate(),vac=new Set(d.vac||[]),hb=new Set(X.BK.map(b=>b.date));
 let h=DAYS.map(x=>`<b>${x.slice(0,3)}</b>`).join('')+'<span></span>'.repeat(cols);
 for(let i=1;i<=dim;i++){const dd=new Date(y,m,i),k=key(dd);h+=`<button class="${[k==T0?'td':'',vac.has(k)?'vc':'',dd.getDay()==off?'of':'',hb.has(k)?'hb':''].join(' ')}" onclick="X_day('${d.id}','${k}')">${n(i)}</button>`}
 return `<div class="cal">${h}</div>`}
const tabs3=(cur_,fn)=>`<div class="sc" style="margin-bottom:10px">${[['d','يومي'],['w','أسبوعي'],['m','شهري']].map(t=>`<button class="pill2${cur_==t[0]?' on':''}" onclick="${fn}('${t[0]}')">${t[1]}</button>`).join('')}</div>`;
function statsH(d,B){const T0=key(new Date()),k=X.sd||T0;
 let h=`<div class="cdp"><h5>إحصائيات المرضى</h5>${tabs3(X.sp,'X_sp')}<label>اختار أي يوم بأي تاريخ</label><input type="date" value="${k}" onchange="X_sd(this.value)">`;
 if(X.sp=='d'){const D=dayData(d,k,B),H=hourC(D,d);h+=`<div class="kpi3" style="margin-top:12px">${k3(n(D.total),'إجمالي الحجوزات')}${k3(n(D.done),k<T0?'اتنفذت':'مؤكدة')}${k3(n(D.canc),'ملغية')}</div><p class="ttl">الحجوزات بالساعة</p>${bars3(H.a,H.c,H.L)}<p class="ttl">أسماء المرضى ومواعيدهم</p>${D.rows.map(rowP).join('')||'<p style="color:#6E67A0">مفيش حجوزات.</p>'}`}
 if(X.sp=='w'){const s=wsat(k),W=[...Array(7)].map((_,i)=>({k:addD(s,i)})).map(x=>({...x,...dayData(d,x.k,B)})),a=W.map(x=>x.done),c=W.map(x=>x.canc),L=W.map((x,i)=>DAYS[i]+'<br>'+dnum(x.k)),tot=W.reduce((q,x)=>q+x.total,0),tt=W.map(x=>x.total),mx=Math.max(...tt),mn=Math.min(...tt);
  h+=`<div style="display:flex;justify-content:space-between;margin:10px 0"><button class="pill2" onclick="X_wk(-7)">› الأسبوع اللي فات</button><button class="pill2" onclick="X_wk(7)">الأسبوع الجاي ‹</button></div><div class="kpi3">${k3(n(tot),'إجمالي الأسبوع')}${k3(DAYS[tt.indexOf(mx)]+' '+n(mx),'الأكتر حجزاً')}${k3(DAYS[tt.indexOf(mn)]+' '+n(mn),'الأقل حجزاً')}</div><p class="ttl">دوس على أي يوم تشوف أسماء مرضاه</p>${bars3(a,c,L,W.map(x=>`X_sday('${x.k}')`))}`}
 if(X.sp=='m'){const y=+k.slice(0,4),mo=+k.slice(5,7)-1,dim=new Date(y,mo+1,0).getDate(),G=[];let tot=0,cn=0;
  for(let i=1;i<=dim;i++){const g=Math.floor((i-1)/7),D=dayData(d,key(new Date(y,mo,i)),B);G[g]=G[g]||{a:0,c:0,s:g*7+1,e:Math.min(dim,g*7+7)};G[g].a+=D.done;G[g].c+=D.canc;tot+=D.total;cn+=D.canc}
  const tt=G.map(g=>g.a+g.c),bi=tt.indexOf(Math.max(...tt));
  h+=`<p class="ttl">${new Date(y,mo,1).toLocaleDateString('ar-EG',{month:'long',year:'numeric'})}</p><div class="kpi3">${k3(n(tot),'إجمالي الشهر')}${k3(n(tot-cn),'فعلية')}${k3(n(cn),'ملغية')}</div><p class="ttl">الحجوزات كل أسبوع</p>${bars3(G.map(g=>g.a),G.map(g=>g.c),G.map(g=>n(g.s)+'–'+n(g.e)))}<p style="font-size:13px;color:#6E67A0;margin:8px 0 0">الأكتر حجزاً: الأيام ${n(G[bi].s)}–${n(G[bi].e)} (${n(tt[bi])} حجز)</p>`}
 return h+'<p style="font-size:12px;color:#6E67A0;margin:10px 0 0">الحجوزات الحقيقية بتتحسب مع بيانات تجريبية.</p></div>'}
function trendH(d,B){const T0=key(new Date()),k=X.sd||T0,f=d.from||17,t=d.to||21,u=2.5,C=[],G=[];let note='',bk=0,cap=0;
 const cd=(o,c,r,off)=>({o,c,h:Math.max(o,c)+r()*1.6,l:Math.min(o,c)-r()*1.6,off});
 if(X.cper=='d'){const D=dayData(d,k,B),S=new Set(D.rows.filter(x=>!x.c).map(x=>x.m)),r=dm(d.id+k+'d');let lv=100;
  for(let m=f*60;m<t*60;m+=15){const up=S.has(m),o=lv;lv+=up?u:-u;C.push(cd(o,lv,r));cap++;if(up)bk++}
  for(let h=f;h<t;h++)G.push({t:hl(h),n:4});note='كل شمعة = ربع ساعة. أخضر طالع = اتحجز · أحمر نازل = فاضي. يوم '+k}
 else if(X.cper=='w'){const s=wsat(k),r=dm(d.id+s+'w');let lv=100;
  for(let i=0;i<7;i++){const dk=addD(s,i),D=dayData(d,dk,B),off=new Date(dk+'T12:00:00').getDay()==d.off;let tot=0;
   for(let h=f;h<t;h++){const c=D.rows.filter(x=>!x.c&&Math.floor(x.m/60)==h).length,o=lv;if(!off){tot+=c;bk+=c;cap+=4;lv+=(c-2)*u*.6}C.push(cd(o,lv,r,off))}
   G.push({t:DAYS[i].slice(0,3)+'<br><b>'+(off?'أجازة':n(tot))+'</b>',n:Math.max(1,t-f)})}
  note='كل يوم = شموع بعدد ساعات الشغل، والرقم تحت اليوم = حجوزاته. أخضر = ساعة أحسن من المتوسط · أحمر = أقل'}
 else{const y=+k.slice(0,4),mo=+k.slice(5,7)-1,dim=new Date(y,mo+1,0).getDate(),mid=f+Math.floor((t-f)/2),r=dm(d.id+y+'-'+mo+'m');let lv=100;
  for(let i=1;i<=dim;i++){const dd=new Date(y,mo,i),D=dayData(d,key(dd),B),off=dd.getDay()==d.off,P=D.rows.filter(x=>!x.c);
   [[f,mid],[mid,t]].forEach(q=>{const sl=(q[1]-q[0])*4,c=P.filter(x=>Math.floor(x.m/60)>=q[0]&&Math.floor(x.m/60)<q[1]).length,o=lv;if(!off){cap+=sl;bk+=c;lv+=(c-sl/2)*u*.5}C.push(cd(o,lv,r,off))});
   G.push({t:(i==1||i%5==0)?n(i):'',n:2})}
  note='شمعتين لكل يوم (أول الشغل وآخره) على مدار الشهر. أخضر = أحسن من المتوسط · أحمر = أقل'}
 const pc=cap?Math.round(bk/cap*100):0;
 return `<div class="cdp"><h5>اتجاه الحجوزات</h5>${tabs3(X.cper,'X_cper')}<div class="kpi3" style="margin-bottom:10px">${k3(n(bk),'محجوز')}${k3(n(Math.max(0,cap-bk)),'فاضي')}${k3(n(pc)+'٪','الإشغال')}</div>${stockH(C,G,340)}<p style="font-size:12px;color:#6E67A0;margin:8px 0 0">${note} · بيانات تجريبية مع الحجوزات الحقيقية.</p></div>`}
function docR(d,adm){const r=dm(d.id),T0=key(new Date()),off=X.off==null?d.off:X.off,B=X.BK,up=B.filter(b=>b.date>=T0).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.min-b.min);
 const tot=7*(8+Math.floor(r()*6)),cp=72+Math.floor(r()*12),cn=4+Math.floor(r()*6),rt=(4.3+r()*.6).toFixed(1),td=dayData(d,T0,B).total,mn=new Date().toLocaleDateString('ar-EG',{month:'long',year:'numeric'});
 const vac=(d.vac||[]).slice().sort();
 return `<div class="pn">${head(esc(d.name),esc((d.rank||'')+' '+(d.spec||'')+' · '+(d.village||'')),av(d,56),adm?'<button class="ib" onclick="X_back()">›</button>':'')}
 <div class="rowh"><b style="font-size:20px">لوحة القيادة</b><span class="pill2 on">🏠 لوحة القيادة</span></div>
 <div class="cdp"><h5>حالة المواعيد اليومية</h5><div style="display:flex;gap:14px;align-items:center">${donut([cp,cn,100-cp-cn],['#16A06A','#E0527A','#5B3FD0'],n(tot)+'<br><small style="font-size:11px">حجز</small>')}<div style="flex:1;font-size:14px;line-height:2.1"><span style="color:#16A06A">● مكتملة ${n(cp)}٪</span><br><span style="color:#E0527A">● ملغية ${n(cn)}٪</span><br><span style="color:#5B3FD0">● في الانتظار ${n(100-cp-cn)}٪</span></div></div></div>
 ${statsH(d,B)}
 <div class="cdp"><h5>أداء العيادة</h5><div class="kpi3">${k3('⭐ '+rt,'متوسط التقييمات','٠٫٢')}${k3(n(tot*4),'حجوزات الشهر','١٥٪')}${k3(n(td),'حجوزات النهارده','')}</div></div>
 <div class="cdp"><h5>جدول المواعيد · ${mn}</h5>${calH(d,T0,off)}<p style="font-size:12px;color:#6E67A0;margin:8px 0 0">دوس على أي يوم عشان تسجّله إجازة (أحمر) أو تلغيها. النقطة = فيه حجوزات.</p></div>
 <div class="cdp" id="tb"><h5>أحدث سجلات المرضى</h5><div id="rows">${rowsH(d)}</div></div>
 <div class="cdp"><h5>الحجوزات الجاية <span style="font-size:13px;color:#6E67A0">${n(up.length)} حجز</span></h5>${up.length?up.slice(0,10).map(b=>`<div class="li"><div class="a">🔔</div><div class="x"><b>${esc(b.name)}</b><br><small>${tm(b.min)} · ${esc(b.label)}</small></div><button class="bt no" onclick="X_cx('${b.id}')">إلغاء</button></div>`).join(''):'<p style="color:#6E67A0">مفيش حجوزات حقيقية جاية لسه.</p>'}</div>
 ${trendH(d,B)}
 <div class="cdp"><h5>إعدادات العيادة</h5><label>يوم الأجازة الأسبوعي</label><div class="sc">${DAYS.map((x,i)=>`<button class="chip${DG[i]==off?' on':''}" onclick="X_off(${DG[i]})">${x}</button>`).join('')}</div><div style="display:flex;gap:10px"><div style="flex:1"><label>من ساعة</label><select id="s_f">${[...Array(25).keys()].map(i=>`<option value="${i}"${i==d.from?' selected':''}>${n(i)}:٠٠</option>`).join('')}</select></div><div style="flex:1"><label>إلى ساعة</label><select id="s_t">${[...Array(25).keys()].map(i=>`<option value="${i}"${i==d.to?' selected':''}>${n(i)}:٠٠</option>`).join('')}</select></div></div><label>سعر الكشف (جنيه)</label><input id="s_fee" type="number" value="${d.fee||''}"><label>رقم فودافون كاش</label><input id="s_vc" value="${esc(d.vcash||'')}"><button class="pbtn" onclick="X_save('${d.id}')">حفظ</button></div>
 ${vac.length?`<div class="cdp"><h5>الإجازات المسجّلة</h5>${vac.map(v=>`<div class="li"><div class="a">🏖️</div><div class="x"><b>${v}</b></div><button class="bt no" onclick="X_rv('${d.id}','${v}')">إلغاء</button></div>`).join('')}</div>`:''}
 ${adm?'':'<div class="cdp"><button class="pbtn" style="margin:0" onclick="X_out()">تبديل الحساب</button></div>'}</div>`}
function X_sp(p){X.sp=p;panelR()}
function X_cper(p){X.cper=p;panelR()}
function X_sd(v){X.sd=v||'';panelR()}
function X_wk(m){X.sd=addD(X.sd||key(new Date()),m);panelR()}
function X_sday(k){X.sd=k;X.sp='d';panelR()}
function X_off(g){X.off=g;panelR()}
function X_q(v){X.q=v;const d=cur();if(X.admin&&!X.tid){const e=$('ent');if(e)e.innerHTML=entH()}else if(d&&$('rows'))$('rows').innerHTML=rowsH(d)}
async function X_save(id){try{await updateDoc(fd(db,'doctors',id),{off:+(X.off==null?cur().off:X.off),from:+$('s_f').value,to:+$('s_t').value,fee:+$('s_fee').value||0,vcash:$('s_vc').value.trim()});X.off=null;T('تم الحفظ ✓')}catch(e){T('حصلت مشكلة')}}
async function X_day(id,k){const d=cur();if(!d||k<key(new Date()))return;const off=X.off==null?d.off:X.off;if(new Date(k+'T12:00:00').getDay()==off){T('ده يوم الأجازة الأسبوعية');return}
 if((d.vac||[]).includes(k)){if(confirm('تلغي الإجازة يوم '+k+'؟'))X_rv(id,k)}else if(confirm('تسجّل إجازة يوم '+k+'؟ المواعيد هتتقفل.'))X_vac(id,k)}
async function X_vac(id,dv){const d=cur();if(!d)return;try{const ex=await getDocs(query(collection(db,'slots'),where('doctorId','==',id),where('date','==',dv))),have=new Set(ex.docs.map(x=>x.data().min)),b=writeBatch(db);for(let m=d.from*60;m<d.to*60;m+=15)if(!have.has(m))b.set(fd(db,'slots',id+'_'+dv+'_'+m),{doctorId:id,date:dv,min:m});b.update(fd(db,'doctors',id),{vac:[...(d.vac||[]),dv]});await b.commit();T('تم تسجيل الإجازة ✓')}catch(e){T('حصلت مشكلة')}}
async function X_rv(id,dv){const d=cur();try{const bk=await getDocs(query(collection(db,'bookings'),where('doctorId','==',id),where('date','==',dv))),bs=new Set(bk.docs.map(x=>x.data().min)),ex=await getDocs(query(collection(db,'slots'),where('doctorId','==',id),where('date','==',dv))),b=writeBatch(db);ex.docs.forEach(s=>{if(!bs.has(s.data().min))b.delete(s.ref)});b.update(fd(db,'doctors',id),{vac:(d.vac||[]).filter(x=>x!=dv)});await b.commit();T('اتلغت الإجازة')}catch(e){T('حصلت مشكلة')}}
async function X_cx(id){if(!confirm('تلغي الحجز ده؟'))return;try{const b=writeBatch(db);b.delete(fd(db,'bookings',id));b.delete(fd(db,'slots',id));await b.commit()}catch(e){T('حصلت مشكلة')}}

/* الإدارة */
const entOf=u=>u.role=='doctor'?['doctors',u.id]:['places',u.id];
function plat(k){let t=0,c=0;const L=[];X.D.forEach(d=>{const D=dayData(d,k,X.AB.filter(b=>b.doctorId==d.id));t+=D.total;c+=D.canc;L.push([d,D.total])});L.sort((a,b)=>b[1]-a[1]);return{t,c,d:t-c,L}}
function entH(){const s=X.sub,q=(X.q||'').trim();let L;
 if(s=='patient')L=by('patient').map(u=>({id:u.id,name:u.name,sub:u.phone,st:u.status,u,kind:'patient'}));
 else{const U=X.U.filter(u=>u.role==s),E=s=='doctor'?X.D:X.P.filter(p=>p.type==(s=='lab'?'lb':'ph'));L=E.map(e=>{const u=U.find(x=>x.id==e.id);return{id:e.id,name:e.name,sub:e.spec||e.village||'',st:u?u.status:'active',u,demo:!u,kind:s}})}
 L=L.filter(x=>!q||String(x.name).indexOf(q)>-1);
 return `<table class="tbl"><tr><th>الاسم</th><th>الحالة</th><th>إجراءات</th></tr>${L.slice(0,60).map(x=>`<tr><td style="text-align:right"><b>${esc(x.name)}</b><br><small style="color:#6E67A0">${esc(x.sub)}${x.demo?' · تجريبي':''}</small></td><td>${stl(x.st)}</td><td>${x.kind!='patient'?`<button class="bt pp" onclick="X_mon('${x.kind}','${x.id}')">عرض</button> `:''}${x.u?`<button class="bt ${x.st=='active'?'no':'ok'}" onclick="X_st('${x.id}','${x.st=='active'?'suspended':'active'}')">${x.st=='active'?'إيقاف':'تفعيل'}</button> <button class="bt no" onclick="X_del('${x.id}')">حذف</button>`:''}</td></tr>`).join('')||'<tr><td colspan="3">مفيش بيانات.</td></tr>'}</table>`}
function adminR(){const P=X.U.filter(u=>u.status=='pending'),nd=X.D.length,np=X.P.filter(p=>p.type=='ph').length,nl=X.P.filter(p=>p.type=='lb').length,npt=by('patient').length+780,T0=key(new Date()),s=wsat(T0),W=[...Array(7)].map((_,i)=>plat(addD(s,i))),ak=X.ad||T0,A=plat(ak);
 const subs=[['doctor','الأطباء'],['lab','المعامل'],['pharmacy','الصيدليات'],['patient','المرضى']];
 return `<div class="pn">${head('مدير التطبيق','إدارة شاملة لمنصة روشيتا',av(null,56,'🛡️'),'<button class="ib" onclick="X_out()" style="width:auto;padding:0 12px;font:inherit;font-size:13px">خروج</button>')}
 <div class="t4"><button class="tl" onclick="X_ent('patient')"><span>👥</span><b>المرضى</b><small>${n(npt)}</small></button><button class="tl" onclick="X_ent('doctor')"><span>🩺</span><b>الأطباء</b><small>${n(nd)}</small></button><button class="tl" onclick="X_ent('pharmacy')"><span>💊</span><b>الصيدليات</b><small>${n(np)}</small></button><button class="tl" onclick="X_ent('lab')"><span>🔬</span><b>المعامل</b><small>${n(nl)}</small></button></div>
 <div class="cdp"><h5>حالة المنصة العامة</h5><div style="display:flex;gap:14px;align-items:center">${donut([npt,nd,np,nl],['#16A06A','#7C4DFF','#F5B83D','#2B93D1'],n(npt+nd+np+nl)+'<br><small style="font-size:11px">مستخدم</small>')}<div style="flex:1;font-size:14px;line-height:2"><span style="color:#16A06A">● مرضى ${n(npt)}</span><br><span style="color:#7C4DFF">● أطباء ${n(nd)}</span><br><span style="color:#D99A1E">● صيدليات ${n(np)}</span><br><span style="color:#2B93D1">● معامل ${n(nl)}</span></div></div></div>
 <div class="cdp"><h5>حجوزات المنصة (الأسبوع)</h5>${bars3(W.map(x=>x.d),W.map(x=>x.c),DAYS.map((x,i)=>x+'<br>'+dnum(addD(s,i))),W.map((_,i)=>`X_ad('${addD(s,i)}')`))}</div>
 <div class="cdp"><h5>حجوزات يوم معيّن</h5><label>اختار أي يوم</label><input type="date" value="${ak}" onchange="X_ad(this.value)"><div class="kpi3" style="margin-top:12px">${k3(n(A.t),'إجمالي الحجوزات')}${k3(n(A.d),'فعلية')}${k3(n(A.c),'ملغية')}</div><p class="ttl">أكتر الدكاترة حجزاً في اليوم ده</p>${A.L.slice(0,5).map((x,i)=>`<div class="li"><div class="a">${n(i+1)}</div><div class="x"><b>${esc(x[0].name)}</b><br><small>${esc(x[0].spec||'')} · ${esc(x[0].village||'')}</small></div><b>${n(x[1])} حجز</b></div>`).join('')||'<p style="color:#6E67A0">مفيش بيانات.</p>'}</div>
 <div class="cdp"><h5>أداء النمو العام</h5><div class="kpi3">${k3('⭐ ٤٫٧','متوسط التقييمات','٠٫٢')}${k3(n(X.AB.length+2850),'إجمالي الحجوزات','١٥٪')}${k3(n(by('patient').length+1820),'المستخدمين النشطين','١٨٪')}</div><p style="font-size:12px;color:#6E67A0;margin:8px 0 0">فيها أرقام تجريبية.</p></div>
 <div class="cdp"><h5>طلبات انضمام جديدة <span style="font-size:13px;color:#6E67A0">${n(P.length)}</span></h5>${P.map(u=>{const e=(u.role=='doctor'?X.D:X.P).find(x=>x.id==u.id)||{};return `<div class="li"><div class="a">${ROLES[u.role][1]}</div><div class="x"><b>${esc(u.name)}</b><br><small>${ROLES[u.role][0]} · ${esc(e.spec||'')} ${esc(e.village||'')} · ترخيص: ${esc(e.license||'—')}</small></div><div><button class="bt ok" onclick="X_st('${u.id}','active')">موافقة</button> <button class="bt no" onclick="X_st('${u.id}','rejected')">رفض</button></div></div>`}).join('')||'<p style="color:#6E67A0">مفيش طلبات جديدة.</p>'}</div>
 <div class="cdp" id="tb"><h5>تفاصيل الكيانات</h5><div class="sc" style="margin-bottom:10px">${subs.map(s=>`<button class="pill2${X.sub==s[0]?' on':''}" onclick="X_ent('${s[0]}')">${s[1]}</button>`).join('')}</div><div id="ent">${entH()}</div></div>
 <div class="cdp"><h5>تجربة نشاط تجاري</h5><p style="font-size:13px;color:#6E67A0;margin:0 0 6px">افتح لوحة أي نشاط وجرّبها.</p><button class="pbtn" style="margin:6px 0" onclick="X_demo('doctor')">🩺 لوحة دكتور</button><button class="pbtn" style="margin:6px 0" onclick="X_demo('pharmacy')">💊 لوحة صيدلية</button><button class="pbtn" style="margin:6px 0" onclick="X_demo('lab')">🔬 لوحة معمل</button></div></div>`}
function entR(){const k=X.tid.kind;if(k=='doctor'){const d=X.D.find(x=>x.id==X.tid.id);return d?docR(d,true):'<div class="pn"><div class="cdp">مش لاقي الدكتور.<button class="pbtn" onclick="X_back()">رجوع</button></div></div>'}
 const p=X.P.find(x=>x.id==X.tid.id)||{};return `<div class="pn">${head(esc(p.name||''),esc((p.village||'')+' · '+(p.place||'')),av(p,56),'<button class="ib" onclick="X_back()">›</button>')}<div class="cdp"><h5>لوحة ${k=='pharmacy'?'الصيدلية':'المعمل'}</h5><p>جاية في التحديث الجاي: ${k=='pharmacy'?'المخزن والأدوية والإحصائيات':'الطلبات وحالتها والإحصائيات'}.</p></div></div>`}
function X_ad(v){X.ad=v||'';panelR()}
function X_ent(s){X.sub=s;X.q='';panelR();$('tb')&&$('tb').scrollIntoView({behavior:'smooth'})}
function X_mon(k,id){X.tid={kind:k,id};X.off=null;X.sd='';if(k=='doctor')subBk(id);panelR();px.scrollTop=0}
function X_demo(k){const e=k=='doctor'?X.D.find(d=>d.demo):X.P.find(p=>p.type==(k=='lab'?'lb':'ph'));if(!e){T('مفيش نشاط تجريبي لسه');return}X_mon(k,e.id)}
function X_back(){X.tid=null;X.BK=[];unB&&unB();panelR()}
async function X_st(id,s){const u=X.U.find(x=>x.id==id);try{const b=writeBatch(db);b.update(fd(db,'users',id),{status:s});if(u.role!='patient'){const e=entOf(u);b.update(fd(db,e[0],e[1]),{active:s=='active'})}await b.commit();T('تم ✓')}catch(e){T('حصلت مشكلة')}}
async function X_del(id){if(!confirm('تحذف الحساب نهائياً؟'))return;const u=X.U.find(x=>x.id==id);try{const b=writeBatch(db);b.delete(fd(db,'users',id));if(u.role!='patient'){const e=entOf(u);b.delete(fd(db,e[0],e[1]))}await b.commit()}catch(e){T('حصلت مشكلة')}}
function X_out(){signOut(auth).then(()=>{closePanel();X.gs=0})}
Object.assign(window,{X_role,X_adm,X_gb,X_admLogin,X_reg,X_save,X_off,X_day,X_sp,X_cper,X_sd,X_wk,X_sday,X_ad,X_q,X_ent,X_mon,X_demo,X_back,X_st,X_del,X_out,X_cx,X_rv,X_vac,X_notes,X_pts});
