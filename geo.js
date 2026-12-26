import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getFirestore,collection,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp());
const $=i=>document.getElementById(i);
let E={},ME=null;
const css=document.createElement('style');css.textContent=`.gd{display:inline-block;margin-top:6px;background:#E6F7F5;color:#0A7A70;font-size:12px;font-weight:700;padding:3px 10px;border-radius:10px}`;document.head.appendChild(css);
const grab=s=>s.docs.forEach(d=>{const x=d.data();if(x.lat!=null&&x.lng!=null&&x.name)E[String(x.name).trim()]={lat:+x.lat,lng:+x.lng}});
onSnapshot(query(collection(db,'places'),where('active','==',true)),s=>{grab(s);run()},()=>{});
onSnapshot(query(collection(db,'doctors'),where('active','==',true)),s=>{grab(s);run()},()=>{});
addEventListener('lc-pos',e=>{ME=e.detail;run()});
const me=()=>{if(ME)return ME;const c=window.LC&&LC.last&&LC.last();return c&&Date.now()-c.t<6*3600e3?c:null};
/*PURE*/
const nf=new Intl.NumberFormat('ar-EG',{maximumFractionDigits:1});
const km=m=>m<995?nf.format(Math.round(m/10)*10)+' م':nf.format(m/1000)+' كم';
const mapUrl=e=>'https://www.google.com/maps/search/?api=1&query='+e.lat+','+e.lng;
/*END*/
const dOf=name=>{const e=E[name],u=me();return e&&u&&window.LC?LC.dist(u,e):null};
function fix(root,name){const e=E[name];if(!e||!root)return;const u=mapUrl(e);root.querySelectorAll('a[href*="google.com/maps"]').forEach(a=>{if(a.getAttribute('href')!==u)a.setAttribute('href',u)})}
function run(){
 document.querySelectorAll('.pc').forEach(c=>{const b=c.querySelector('.inf b');if(b)fix(c,b.textContent.trim())});
 ['bzp','hsp'].forEach(id=>{const o=$(id);if(o&&o.style.display=='block'){const h=o.querySelector('.bzh .ov h1');if(h)fix(o,h.textContent.trim())}});
 const big=document.querySelector('.big');if(big){const h=big.querySelector('h1');if(h)fix($('app'),h.textContent.trim())}
 document.querySelectorAll('.pc,.dc').forEach(c=>{const nm=c.querySelector('.inf b,.dci b'),host=c.querySelector('.inf,.dci');if(!nm||!host)return;const d=dOf(nm.textContent.trim());let s=c.querySelector('.gd');
  if(d==null){if(s)s.remove();return}const t='📏 يبعد عنك '+km(d);if(!s){s=document.createElement('span');s.className='gd';host.appendChild(s)}if(s.textContent!==t)s.textContent=t});
 [['pl','.pc'],['lst','.dc']].forEach(([id,sel])=>{const c=$(id);if(!c)return;const cards=[...c.querySelectorAll(sel)];if(cards.length<2)return;const p=cards[0].parentNode;
  const key=x=>{const n=x.querySelector('.inf b,.dci b'),d=n?dOf(n.textContent.trim()):null;return d==null?Infinity:d},idx=new Map(cards.map((x,i)=>[x,i]));
  const sorted=cards.slice().sort((a,b)=>(key(a)-key(b))||(idx.get(a)-idx.get(b)));if(sorted.some((x,i)=>x!==cards[i]))sorted.forEach(x=>p.appendChild(x))})}
let pq=0;new MutationObserver(()=>{if(pq)return;pq=requestAnimationFrame(()=>{pq=0;run()})}).observe(document.body,{childList:true,subtree:true});
