import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDoc,setDoc,updateDoc,addDoc,query,orderBy,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=getApp(),auth=getAuth(app),db=getFirestore(app),ADMIN='ahmdalhyny54@gmail.com';
const $=i=>document.getElementById(i);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tf=t=>new Date(t).toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit'});
const df=t=>{const d=new Date(t);return d.toDateString()==new Date().toDateString()?tf(t):d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})};
const RL={patient:'مريض',doctor:'دكتور',pharmacy:'صيدلية',lab:'معمل',guest:'زائر'};
const css=document.createElement('style');css.textContent=`
#cht{position:fixed;inset:0;z-index:40;display:none;flex-direction:column;max-width:480px;margin:0 auto;background:#F4F1FF;color:#1F1A44;font-family:inherit}
#cht *{box-sizing:border-box}
.ch-h{display:flex;align-items:center;gap:12px;padding:14px 16px;background:linear-gradient(135deg,#016E71,#01A6AA);color:#fff}
.ch-h button{border:0;width:42px;height:42px;border-radius:14px;background:rgba(255,255,255,.2);color:#fff;font-size:20px;cursor:pointer;flex:none}
.ch-h b{display:block;font-size:17px}.ch-h small{font-size:12px;opacity:.85}
.ch-h.ad{background:linear-gradient(135deg,#4B2FC4,#7C4DFF)}
.ch-m{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}
.ch-b{max-width:80%;padding:9px 13px;border-radius:16px;font-size:14px;line-height:1.7;word-wrap:break-word;white-space:pre-wrap}
.ch-b small{display:block;font-size:10px;opacity:.65;margin-top:2px}
.ch-b.me{align-self:flex-start;background:#016E71;color:#fff;border-bottom-right-radius:4px}
.ch-b.ot{align-self:flex-end;background:#fff;color:#1F1A44;border:1px solid #E1D9FF;border-bottom-left-radius:4px}
.ch-e{margin:auto;text-align:center;color:#6E67A0;font-size:14px;padding:20px;line-height:1.9}
.ch-f{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #E6DEFF}
.ch-f input{flex:1;border:1px solid #D9D1F5;border-radius:14px;padding:12px;font:inherit;font-size:15px;background:#fff;color:#1F1A44;min-width:0}
.ch-f button{border:0;border-radius:14px;padding:0 18px;background:#016E71;color:#fff;font:inherit;font-weight:700;cursor:pointer}
.ch-f.ad button{background:#5B3FD0}
.ch-r{display:flex;align-items:center;gap:10px;width:100%;text-align:right;border:0;background:#fff;border-radius:16px;padding:12px;margin:6px 0;font:inherit;color:#1F1A44;cursor:pointer;box-shadow:0 2px 8px rgba(91,63,208,.08)}
.ch-r .av{width:42px;height:42px;border-radius:50%;background:#EDE7FF;display:grid;place-items:center;font-size:20px;flex:none}
.ch-r .x{flex:1;min-width:0;line-height:1.4}.ch-r .x small{display:block;color:#6E67A0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ch-r i{width:11px;height:11px;border-radius:50%;background:#FF4D6D;flex:none}
#ch-fab{position:fixed;left:14px;bottom:78px;z-index:7;width:54px;height:54px;border-radius:50%;border:0;background:linear-gradient(135deg,#4B2FC4,#7C4DFF);color:#fff;font-size:24px;cursor:pointer;box-shadow:0 6px 18px rgba(91,63,208,.45);display:none}
#ch-fab sup{position:absolute;top:-4px;right:-4px;background:#FF4D6D;color:#fff;border-radius:10px;min-width:20px;height:20px;font-size:12px;display:none;place-items:center;padding:0 5px;font-family:inherit}`;
document.head.appendChild(css);
const ov=document.createElement('div');ov.id='cht';document.body.appendChild(ov);
const fab=document.createElement('button');fab.id='ch-fab';fab.innerHTML='💬<sup id="ch-bd"></sup>';fab.onclick=()=>openChat();document.body.appendChild(fab);
let U=null,isA=false,cur=null,view='',prof=null,LIST=[],unM=null,unW=null,unL=null,prevUA=null,openU=false;
const T=t=>window.toast&&window.toast(t);
function stop(){unM&&unM();unM=null}
function scrollEnd(){const m=$('ch-m');if(m)m.scrollTop=m.scrollHeight}
async function myProf(){if(prof)return prof;let p={name:'زائر',role:'guest'};try{const s=await getDoc(doc(db,'users',U.uid));if(s.exists()){const d=s.data();p={name:String(d.name||'زائر').slice(0,60),role:d.role||'guest'}}}catch(e){}prof=p;return p}
function msgsH(L,mineFrom){return L.length?L.map(m=>`<div class="ch-b ${m.from==mineFrom?'me':'ot'}">${esc(m.text)}<small>${tf(m.at)}</small></div>`).join(''):'<div class="ch-e">اكتب رسالتك وهتوصل لمدير التطبيق.<br>هيرد عليك هنا في نفس الشات.</div>'}
function userView(){view='user';ov.innerHTML=`<div class="ch-h"><button onclick="chatClose()" aria-label="رجوع">›</button><div><b>دردش معنا</b><small>الإدارة بترد عليك هنا</small></div></div><div class="ch-m" id="ch-m"><div class="ch-e">بنحمّل...</div></div><div class="ch-f"><input id="ch-i" maxlength="600" placeholder="اكتب رسالتك..." onkeydown="if(event.key==='Enter')chatSend()"><button onclick="chatSend()">إرسال</button></div>`;
 stop();unM=onSnapshot(query(collection(db,'chats',U.uid,'msgs'),orderBy('at')),s=>{const L=s.docs.map(x=>x.data());const m=$('ch-m');if(m){m.innerHTML=msgsH(L,'user');scrollEnd()}},()=>{const m=$('ch-m');if(m)m.innerHTML='<div class="ch-e">مش قادر أحمّل الرسايل. اتأكد من النت.</div>'});
 updateDoc(doc(db,'chats',U.uid),{uu:false}).catch(()=>{})}
function listView(){view='list';stop();cur=null;ov.innerHTML=`<div class="ch-h ad"><button onclick="chatClose()" aria-label="رجوع">›</button><div><b>محادثات التطبيق</b><small>رسائل المرضى والأطباء والصيدليات والمعامل</small></div></div><div class="ch-m" id="ch-m"></div>`;renderList()}
function renderList(){const m=$('ch-m');if(!m||view!='list')return;m.innerHTML=LIST.length?LIST.map(c=>`<button class="ch-r" onclick="chatOpen('${c.id}')"><span class="av">${c.role=='doctor'?'🩺':c.role=='pharmacy'?'💊':c.role=='lab'?'🔬':'🙂'}</span><span class="x"><b>${esc(c.name||'زائر')} · ${RL[c.role]||'زائر'}</b><small>${esc(c.last||'')}</small></span><small style="color:#6E67A0">${df(c.at)}</small>${c.ua?'<i></i>':''}</button>`).join(''):'<div class="ch-e">مفيش محادثات لسه.</div>'}
function convView(id){view='conv';cur=id;const c=LIST.find(x=>x.id==id)||{};ov.innerHTML=`<div class="ch-h ad"><button onclick="chatBack()" aria-label="رجوع">›</button><div><b>${esc(c.name||'زائر')}</b><small>${RL[c.role]||'زائر'}</small></div></div><div class="ch-m" id="ch-m"></div><div class="ch-f ad"><input id="ch-i" maxlength="600" placeholder="اكتب ردك..." onkeydown="if(event.key==='Enter')chatSend()"><button onclick="chatSend()">رد</button></div>`;
 stop();unM=onSnapshot(query(collection(db,'chats',id,'msgs'),orderBy('at')),s=>{const L=s.docs.map(x=>x.data());const m=$('ch-m');if(m){m.innerHTML=msgsH(L,'admin');scrollEnd()}},()=>{});
 updateDoc(doc(db,'chats',id),{ua:false}).catch(()=>{})}
function openChat(){if(!U){T('استنى ثانية وجرّب تاني');return}ov.style.display='flex';openU=true;if(isA)listView();else userView()}
function chatClose(){stop();ov.style.display='none';openU=false;view=''}
function chatBack(){listView()}
function chatOpen(id){convView(id)}
async function chatSend(){const i=$('ch-i');if(!i||!U)return;const t=i.value.trim();if(!t)return;i.value='';
 try{if(isA&&cur){await addDoc(collection(db,'chats',cur,'msgs'),{from:'admin',text:t,at:Date.now()});await updateDoc(doc(db,'chats',cur),{last:t.slice(0,120),at:Date.now(),uu:true,ua:false})}
 else if(!isA){const p=await myProf();await addDoc(collection(db,'chats',U.uid,'msgs'),{from:'user',text:t,at:Date.now()});await setDoc(doc(db,'chats',U.uid),{name:p.name,role:p.role,last:t.slice(0,120),at:Date.now(),ua:true,uu:false})}}
 catch(e){i.value=t;T('الرسالة مبعتتش. جرّب تاني.')}}
function setBadge(c){const b=$('ch-bd');if(b){b.textContent=c;b.style.display=c?'grid':'none'}}
onAuthStateChanged(auth,u=>{U=u;prof=null;unW&&unW();unL&&unL();unW=unL=null;prevUA=null;LIST=[];
 isA=!!(u&&u.email&&u.email.toLowerCase()==ADMIN);fab.style.display=isA?'block':'none';
 if(openU)chatClose();
 if(!u)return;
 if(isA){unL=onSnapshot(query(collection(db,'chats'),orderBy('at','desc')),s=>{LIST=s.docs.map(x=>({id:x.id,...x.data()}));const c=LIST.filter(x=>x.ua).length;setBadge(c);if(prevUA!==null&&c>prevUA)T('💬 رسالة جديدة في الشات');prevUA=c;if(view=='list')renderList()},()=>{})}
 else{let first=true;unW=onSnapshot(doc(db,'chats',u.uid),s=>{const un=s.exists()&&s.data().uu===true,d=$('cdot');if(d)d.style.display=un&&!openU?'block':'none';if(un&&!first&&!openU)T('💬 رد جديد من الإدارة');first=false},()=>{})}});
Object.assign(window,{openChat,chatClose,chatBack,chatOpen,chatSend});
