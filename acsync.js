import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import{getFirestore,collection,doc,getDocs,setDoc}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp()),auth=getAuth(getApp());
/* بيانات الحجوزات المحلية بقت مربوطة برقم الحساب، ومتخزّنة على الحساب نفسه في السحابة */
const KEY='rsh_m',G=Storage.prototype.getItem,S=Storage.prototype.setItem,R=Storage.prototype.removeItem;
let UID='';try{UID=G.call(localStorage,'as_uid')||''}catch(e){}
const mp=(t,k)=>(t===localStorage&&k===KEY)?KEY+':'+UID:k;
let tm=0;const later=()=>{clearTimeout(tm);tm=setTimeout(sync,1500)};
Storage.prototype.getItem=function(k){return G.call(this,mp(this,k))};
Storage.prototype.setItem=function(k,v){const r=S.call(this,mp(this,k),v);if(this===localStorage&&k===KEY)later();return r};
Storage.prototype.removeItem=function(k){return R.call(this,mp(this,k))};
async function sync(){const u=UID;if(!u)return;let l=[];try{l=JSON.parse(G.call(localStorage,KEY+':'+u)||'[]')}catch(e){}const C={};
 try{(await getDocs(collection(db,'lib',u,'bk'))).docs.forEach(d=>C[d.id]=d.data())}catch(e){return}
 for(const b of l){if(b&&b.id&&!C[b.id]){try{await setDoc(doc(db,'lib',u,'bk',b.id),b);C[b.id]=b}catch(e){}}}
 if(u!==UID)return;const ids=new Set(l.map(b=>b&&b.id));let ch=false;Object.keys(C).forEach(i=>{if(!ids.has(i)){l.push(C[i]);ch=true}});if(ch)S.call(localStorage,KEY+':'+u,JSON.stringify(l))}
onAuthStateChanged(auth,u=>{UID=u?u.uid:'';try{S.call(localStorage,'as_uid',UID)}catch(e){}if(u)sync()});
