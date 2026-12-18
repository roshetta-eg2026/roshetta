import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getFirestore,collection,query,where,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp());
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/*PURE*/
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
const STOP=new Set(['المنيا','مصر','دكتور','دكتوره','الدكتور','الدكتوره','د','عياده','عيادة','طبيب','مدينه','قريه','في','تخصص']);
const ALT={ولاده:'توليد',حمل:'توليد',باطنيه:'باطنه',سكر:'باطنه',ضغط:'باطنه',عين:'عيون',ضرس:'اسنان',سنان:'اسنان',تجميل:'جلديه',كلي:'مسالك'};
const toks=q=>norm(q).split(' ').filter(t=>t&&!STOP.has(t));
const hay=d=>norm([d.name,d.spec,d.rank,d.village,d.place,d.addr].join(' '));
const hit=(h,T)=>T.every(t=>h.includes(t)||(ALT[t]&&h.includes(ALT[t])));
/*END*/
let DX=[],ready=false,Q='';
onSnapshot(query(collection(db,'doctors'),where('active','==',true)),s=>{DX=s.docs.map(x=>{const d={id:x.id,...x.data()};d._h=hay(d);return d});ready=true;update();applyQ()},()=>{ready=true});
const EM=[['أسنان','🦷'],['عيون','👁️'],['أطفال','👶'],['نساء','🤰'],['عظام','🦴'],['قلب','❤️'],['جلد','🧴'],['أنف','👂'],['مسالك','💧']];
const em=s=>{for(const[k,v]of EM)if(String(s).includes(k))return v;return'🩺'};
const css=document.createElement('style');css.textContent=`.hsr{display:none!important}
#hqr{margin:12px 18px 0;background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:0 4px 18px rgba(1,110,113,.12);overflow:hidden}
.sr-h{padding:10px 14px;font-size:13px;color:var(--mute);border-bottom:1px solid var(--line)}
.sr-r{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--line);cursor:pointer}
.sr-a{width:46px;height:46px;border-radius:14px;background:var(--tint);display:grid;place-items:center;font-size:24px;overflow:hidden;flex:none}.sr-a img{width:100%;height:100%;object-fit:cover}
.sr-x{flex:1;min-width:0;line-height:1.4}.sr-x b{display:block;font-size:15px}.sr-x small{color:var(--mute)}
.sr-p{text-align:left;line-height:1.4}.sr-p b{display:block;font-size:14px}.sr-p span{font-size:12px;color:var(--teal);font-weight:700}
.sr-e{padding:18px 14px;text-align:center;color:var(--mute);font-size:14px}
.sr-m{display:block;width:100%;border:0;background:var(--tint);color:var(--teal);font:inherit;font-weight:700;padding:12px;cursor:pointer}`;document.head.appendChild(css);
function search(q){const T=toks(q);return DX.filter(d=>hit(d._h,T)).sort((a,b)=>(b.rating||0)-(a.rating||0))}
function update(){const inp=$('hq');if(!inp)return;const q=inp.value.trim();let box=$('hqr');
 if(!q){box&&box.remove();return}
 if(!box){box=document.createElement('div');box.id='hqr';const h=document.querySelector('#app .hdr');(h||inp.form).insertAdjacentElement('afterend',box)}
 if(!ready){box.innerHTML='<div class="sr-e">بنحمّل...</div>';return}
 const R=search(q);
 box.innerHTML=R.length?`<div class="sr-h">${n(R.length)} ${R.length>2&&R.length<11?'نتايج':'نتيجة'}</div>`+R.slice(0,6).map(d=>`<div class="sr-r" onclick="SR.open('${d.id}')"><div class="sr-a">${d.img?`<img src="${d.img}" alt="">`:em(d.spec)}</div><div class="sr-x"><b>${esc(d.name)}</b><small>${esc(d.spec||'')} · 📍 ${esc(d.village||'')}</small></div><div class="sr-p"><b>${n(d.fee||0)} ج</b><span>احجز ←</span></div></div>`).join('')+(R.length>6?`<button class="sr-m" onclick="SR.all()">عرض كل النتائج (${n(R.length)}) ←</button>`:''):`<div class="sr-e">مفيش نتائج لـ "${esc(q)}".<br>جرّب اسم دكتور أو تخصص (زي أطفال) أو مدينة (زي بني مزار).</div>`}
function enhance(){const inp=$('hq');if(!inp||inp.dataset.s)return;inp.dataset.s='1';inp.placeholder='ابحث عن دكتور أو تخصص أو مدينة';
 inp.addEventListener('input',update);if(inp.form)inp.form.onsubmit=e=>{e.preventDefault();inp.blur();update();return false}}
/* بحث صفحة العيادات: نفس الفلترة الذكية */
function applyQ(){const W=window.S;if(!W)return;if(W.view=='home'||!['clinics','doc','form','done'].includes(W.view)){Q='';return}
 if(W.view!='clinics')return;const L=$('lst'),inp=document.querySelector('.sbox input');if(!L)return;
 if(inp&&inp.value!==Q&&document.activeElement!==inp)inp.value=Q;
 const T=toks(Q),cards=[...L.querySelectorAll('.dc')];let vis=0;
 cards.forEach(c=>{const d=c.querySelector('.dci'),ok=!T.length||hit(norm(d?d.textContent:''),T);const want=ok?'':'none';if(c.style.display!==want)c.style.display=want;if(ok)vis++});
 const cnt=$('cnt');if(cnt&&cards.length){const t=n(vis)+' دكتور';if(cnt.textContent!==t)cnt.textContent=t}
 let e=$('sr_empty');if(cards.length&&!vis){if(!e){e=document.createElement('div');e.id='sr_empty';e.className='empty';e.textContent='مفيش دكاترة بالبحث ده. جرّب اسم تاني أو تخصص أو مدينة.';L.appendChild(e)}}else if(e)e.remove()}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.closest&&t.closest('.sbox')&&t.tagName=='INPUT'){e.stopPropagation();Q=t.value;if(window.S)window.S.q='';applyQ()}},true);
const app=$('app');if(app)new MutationObserver(()=>{enhance();applyQ()}).observe(app,{childList:true,subtree:true});
enhance();
window.SR={open:id=>{window.openDoc&&openDoc(id)},all:()=>{const i=$('hq');Q=i?i.value.trim():'';const W=window.S;W.q='';W.cat='';W.vil='';window.go('clinics')}};
