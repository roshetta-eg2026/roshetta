import{getApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import{getFirestore,collection,doc,getDoc,onSnapshot}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp());
const $=i=>document.getElementById(i),n=x=>new Intl.NumberFormat('ar-EG').format(x);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const wa=p=>{p=String(p||'').replace(/\D/g,'');return p[0]=='0'?'2'+p:p};
const hh=h=>h>=24?'١٢ منتصف الليل':n(h%12||12)+':٠٠ '+(h<12?'ص':'م');
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const DN=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],DGN=[6,0,1,2,3,4,5];
function dm(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const PAL=[['#D6455D','#FCE6EB'],['#0E8F6B','#DFF5EC'],['#2B93D1','#E1F1FB'],['#6D4DE0','#ECE7FF']];
function art(p){const r=dm('hs'+p.id),pal=PAL[Math.floor(r()*PAL.length)],a=pal[0];
 let s=`<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="320" height="200" fill="${pal[1]}"/><circle cx="${40+Math.floor(r()*40)}" cy="34" r="18" fill="#fff" opacity=".75"/><circle cx="${250+Math.floor(r()*40)}" cy="48" r="13" fill="#fff" opacity=".65"/><rect y="174" width="320" height="26" fill="#C9D5DA"/>
 <rect x="30" y="92" width="64" height="82" rx="3" fill="#fff"/><rect x="226" y="92" width="64" height="82" rx="3" fill="#fff"/><rect x="82" y="46" width="156" height="128" rx="4" fill="#fff"/><rect x="82" y="46" width="156" height="12" fill="${a}"/>`;
 for(let k=0;k<3;k++)for(let j=0;j<6;j++)s+=`<rect x="${92+j*24}" y="${68+k*28}" width="14" height="16" rx="2" fill="${pal[1]}" stroke="${a}" stroke-opacity=".3"/>`;
 for(let k=0;k<3;k++)for(let j=0;j<2;j++){s+=`<rect x="${40+j*28}" y="${104+k*22}" width="12" height="14" rx="2" fill="${pal[1]}"/><rect x="${236+j*28}" y="${104+k*22}" width="12" height="14" rx="2" fill="${pal[1]}"/>`}
 s+=`<rect x="144" y="136" width="32" height="38" rx="3" fill="${a}"/><circle cx="160" cy="26" r="20" fill="${a}"/><rect x="155" y="14" width="10" height="24" rx="2" fill="#fff"/><rect x="148" y="21" width="24" height="10" rx="2" fill="#fff"/><circle cx="14" cy="170" r="12" fill="#16A06A" opacity=".8"/><circle cx="306" cy="170" r="12" fill="#16A06A" opacity=".8"/></svg>`;return s}
const css=document.createElement('style');css.textContent=`#hsp{position:fixed;left:0;right:0;top:0;bottom:64px;z-index:35;background:var(--bg);overflow:auto;max-width:480px;margin:0 auto;display:none}
.hdp{border:1px solid var(--line);border-radius:14px;margin:8px 0;overflow:hidden;background:var(--card)}.hdp summary{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;font-weight:700;list-style:none}.hdp summary::-webkit-details-marker{display:none}.hdp summary small{margin-right:auto;color:var(--mute);font-weight:400}
.hdp .dr{display:flex;align-items:center;gap:10px;padding:9px 14px;border-top:1px solid var(--line)}.hdp .dr .a{width:34px;height:34px;border-radius:50%;background:var(--tint);display:grid;place-items:center;flex:none}.hdp .dr small{color:var(--mute)}`;document.head.appendChild(css);
let PL=[],H=null;
onSnapshot(collection(db,'places'),s=>{PL=s.docs.map(x=>({id:x.id,...x.data()})).filter(x=>x.type=='hs');inject()},()=>{});
function inject(){const W=window.S;if(!W||W.view!='places'||W.pt!='hs')return;const pl=$('pl');if(!pl)return;
 pl.querySelectorAll('.pc:not([data-h])').forEach(c=>{const nm=((c.querySelector('.inf b')||{}).textContent||'').trim(),loc=(c.querySelector('.loc')||{}).textContent||'';
  const p=PL.find(x=>x.name==nm&&loc.includes(x.village))||PL.find(x=>x.name==nm);if(!p)return;c.dataset.h='1';
  const th=c.querySelector('.pl');if(th){th.className='pl bzth';th.removeAttribute('style');th.innerHTML=art(p)}
  c.classList.add('bzc');c.insertAdjacentHTML('beforeend','<span class="dcb bzb">شوف المستشفى ←</span>');
  c.onclick=e=>{if(e.target.closest('a,button'))return;open(p.id)}})}
const appEl=$('app');if(appEl)new MutationObserver(inject).observe(appEl,{childList:true,subtree:true});
async function open(pid){const p=PL.find(x=>x.id==pid);if(!p)return;H={p,D:null,q:''};
 let ov=$('hsp');if(!ov){ov=document.createElement('div');ov.id='hsp';document.body.appendChild(ov)}
 ov.style.display='block';ov.scrollTop=0;history.pushState({v:'bzh'},'');draw();
 try{const s=await getDoc(doc(db,'places',pid,'meds','dept'));if(H&&H.p.id==pid)H.D=s.exists()?Object.entries(s.data().m||{}).map(([id,v])=>({id,...v})):[]}catch(e){if(H)H.D=[]}
 list()}
const hrs=p=>`<div class="ht2"><div class="hh"><span>اليوم</span><span>الدوام</span></div>${DGN.map((g,i)=>`<div class="hrw${g==new Date().getDay()?' tdy':''}"><span>${DN[i]}</span><span class="${p.off==g?'cl':''}">${p.off==g?'مغلق':p.open24?'٢٤ ساعة':p.from!=null?hh(p.from)+' – '+hh(p.to):'اتصل للتأكد'}</span></div>`).join('')}</div>`;
function draw(){const ov=$('hsp');if(!ov||!H)return;const p=H.p,q=encodeURIComponent((p.village||'')+' '+(p.place||'')+' المنيا');
 ov.innerHTML=`<div class="bzh">${art(p)}<div class="ov"><h1>${esc(p.name)}</h1><div>🏥 ${p.open24?'مفتوحة ٢٤ ساعة':'وحدة صحية'} · 📍 ${esc(p.village||'')}</div></div><div style="position:absolute;top:14px;left:14px"><button class="rb" style="background:rgba(0,0,0,.38)" aria-label="رجوع" onclick="HS.back()">›</button></div></div>
 <div class="stats"><div class="stat"><b id="hs1">—</b><span>عدد الأقسام</span></div><div class="stat"><b id="hs2">—</b><span>عدد الدكاترة</span></div><div class="stat"><b>${p.open24?'٢٤ ساعة':p.from!=null?hh(p.from):'—'}</b><span>${p.open24?'طوارئ طول اليوم':'بيفتح'}</span></div></div>
 <div class="sec"><div class="sh"><span class="si">📍</span><b>موقع المستشفى</b></div><b>${esc(p.name)}</b><div class="sub" style="margin:2px 0 10px">${esc(p.village||'')}${p.place?'، '+esc(p.place):''}</div><a class="mapb" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}"><span class="pin">📍</span><span class="lab">${esc(p.village||'المنيا')}، المنيا</span></a><div class="rw">${p.phone?`<a href="tel:${esc(p.phone)}">📞 اتصال</a><a target="_blank" rel="noopener" href="https://wa.me/${wa(p.phone)}">💬 واتساب</a>`:''}<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">🗺️ افتح الخريطة</a></div></div>
 <div class="sec"><div class="sh"><span class="si">🕒</span><b>ساعات الدوام الأسبوعية</b></div>${hrs(p)}</div>
 <div class="sec"><div class="sh"><span class="si">🩺</span><b>الأقسام والدكاترة</b></div><input id="hs_q" placeholder="ابحث عن قسم أو دكتور" oninput="HS.q(this.value)" autocomplete="off"><div id="hs_l" style="margin-top:10px"><p class="sub">بنحمّل...</p></div></div><div id="hs_ft"></div>`}
function list(){const l=$('hs_l');if(!l||!H||H.D==null)return;const D=H.D,q=norm(H.q);
 const s1=$('hs1'),s2=$('hs2');if(s1)s1.textContent=n(D.length);if(s2)s2.textContent=n(D.reduce((a,x)=>a+(x.docs||[]).length,0));
 if(!D.length){l.innerHTML='<p class="sub">لسه ما اتسجلتش الأقسام. كلّم المستشفى مباشرة.</p>';ftr();return}
 const L=D.map(d=>({...d,docs:(d.docs||[]).filter(x=>!q||norm(d.n).includes(q)||norm(x.n).includes(q))})).filter(d=>!q||d.docs.length||norm(d.n).includes(q));
 l.innerHTML=L.map(d=>`<details class="hdp"${q?' open':''}><summary><span style="font-size:22px">${d.i||'🩺'}</span>${esc(d.n)}<small>${n((d.docs||[]).length)} دكتور</small></summary>${(d.docs||[]).map(x=>`<div class="dr"><div class="a">👨‍⚕️</div><div style="flex:1"><b>${esc(x.n)}</b><br><small>${esc(x.d||'')}</small></div></div>`).join('')||'<div class="dr"><small>مفيش دكاترة مسجلين</small></div>'}</details>`).join('')||'<p class="sub">مفيش نتائج.</p>';ftr()}
function ftr(){const s=$('hs_ft');if(!s||s.dataset.d)return;const f=document.querySelector('#app .ft');if(f){const c=f.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.style.paddingBottom='24px';s.appendChild(c);s.dataset.d='1'}}
function close(){const ov=$('hsp');if(ov)ov.style.display='none';H=null}
addEventListener('popstate',()=>{const ov=$('hsp');if(ov&&ov.style.display=='block')close()});
const nv=$('nv');if(nv)nv.addEventListener('click',()=>{if(H)close()},true);
window.HS={back:()=>{const ov=$('hsp');if(ov&&ov.style.display=='block')history.back();else close()},q:v=>{if(H){H.q=v;list()}}};
