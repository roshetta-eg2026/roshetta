import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getFirestore,doc,getDoc}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp());
const svg=s=>'url("data:image/svg+xml,'+encodeURIComponent(s)+'")';
const TOP=svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150" preserveAspectRatio="none"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1FCFC6"/><stop offset="1" stop-color="#8BEDE8" stop-opacity="0"/></linearGradient></defs><path d="M0 0H300C250 34 200 66 130 78C70 88 28 108 0 150Z" fill="url(#a)" opacity=".62"/><path d="M0 0H350C290 30 220 74 150 94C86 112 40 126 0 176Z" fill="#7DE3DD" opacity=".22"/><g fill="#2BC9C0" opacity=".16"><rect x="52" y="52" width="14" height="40" rx="3"/><rect x="39" y="65" width="40" height="14" rx="3"/><rect x="300" y="26" width="9" height="26" rx="2"/><rect x="291" y="35" width="27" height="9" rx="2"/></g></svg>');
const BOT=svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 130" preserveAspectRatio="none"><path d="M0 70C80 28 165 98 262 66C322 46 372 34 400 42V130H0Z" fill="#35D0C8" opacity=".34"/><path d="M0 96C92 62 172 116 272 90C332 74 376 70 400 74V130H0Z" fill="#14B5AE" opacity=".4"/><g fill="#18B7AE" opacity=".18"><rect x="40" y="58" width="12" height="34" rx="3"/><rect x="29" y="69" width="34" height="12" rx="3"/><rect x="330" y="50" width="12" height="34" rx="3"/><rect x="319" y="61" width="34" height="12" rx="3"/></g></svg>');
const MID=svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 800" preserveAspectRatio="none"><g fill="#28C2B9" opacity=".11"><rect x="334" y="260" width="12" height="34" rx="3"/><rect x="323" y="271" width="34" height="12" rx="3"/><rect x="36" y="470" width="14" height="40" rx="3"/><rect x="23" y="483" width="40" height="14" rx="3"/><rect x="346" y="610" width="10" height="28" rx="2"/><rect x="337" y="619" width="28" height="10" rx="2"/></g></svg>');
const css=document.createElement('style');
css.textContent=`body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:${TOP} top left/100% 150px no-repeat,${BOT} bottom 64px left 0/100% 120px no-repeat,${MID} center/100% 100% no-repeat,linear-gradient(180deg,#E7FAFA,#F3FCFC 55%,#EAF9F9)}
.app,nav{position:relative;z-index:1}nav{position:fixed}
@media(prefers-color-scheme:dark){body::before{display:none}}
html.hb .hero{background:linear-gradient(180deg,rgba(0,76,78,.12),rgba(0,60,64,.34)),var(--hb) left center/cover no-repeat!important;animation:none!important}
html.hb .hero>.bgx{display:none!important}`;
document.head.appendChild(css);
async function load(i){try{const s=await getDoc(doc(db,'assets','ui5'));if(s.exists()&&s.data().data){document.documentElement.style.setProperty('--hb','url("'+s.data().data+'")');document.documentElement.classList.add('hb')}}catch(e){if(i<20)setTimeout(()=>load(i+1),700)}}
load(0);
