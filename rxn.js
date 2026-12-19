const $=i=>document.getElementById(i);
const css=document.createElement('style');
css.textContent=`.rxs .rxa{display:flex;flex-direction:column;gap:6px;flex:none}.rxs .rxa .pill{white-space:nowrap;padding:8px 12px;font-size:13px}
#rxm img{display:block;width:100%;max-height:220px;object-fit:contain;border-radius:14px;background:var(--tint);margin:8px 0}
#rxm .lk{display:block;width:100%;border:0;background:none;color:var(--teal);font:inherit;font-weight:700;padding:12px;cursor:pointer}`;
document.head.appendChild(css);
function swap(){document.querySelectorAll('.rxs:not([data-n])').forEach(r=>{r.dataset.n='1';
 r.innerHTML='<div class="ic">💊</div><div class="tx"><b>دوّر على دوائك</b><span class="sub">اكتب اسم الدواء أو صوّر الدواء.</span></div><div class="rxa"><button class="pill" onclick="RXN.write()">✍️ اكتب الاسم</button><button class="pill" onclick="RXN.photo()">📷 صوّر الدواء</button></div>'})}
const app=$('app');if(app)new MutationObserver(swap).observe(app,{childList:true,subtree:true});swap();
function search(name){close();if(window.BZ&&BZ.med){BZ.med();setTimeout(()=>{const i=$('bzs');if(i){i.value=name||'';if(name)i.dispatchEvent(new Event('input'))}},80)}}
function close(){const m=$('rxm');if(m)m.remove()}
window.RXN={write:()=>search(''),
 photo:()=>{let f=$('rxf');if(!f){f=document.createElement('input');f.type='file';f.accept='image/*';f.id='rxf';f.style.display='none';document.body.appendChild(f)}
  f.value='';f.onchange=()=>{const file=f.files&&f.files[0];if(!file)return;const url=URL.createObjectURL(file);close();
   const m=document.createElement('div');m.id='rxm';m.className='mdb';m.style.zIndex='60';m.onclick=close;
   m.innerHTML=`<div class="mds" style="max-height:90vh;overflow:auto" onclick="event.stopPropagation()"><h3>📷 صورة الدواء</h3><img src="${url}" alt=""><p class="sub" style="line-height:1.8">التطبيق مش بيتعرف على الدواء من الصورة لوحده. اقرا الاسم المكتوب على العلبة واكتبه هنا، وهنقولك مين عنده وبكام.</p><input id="rxn" placeholder="اسم الدواء المكتوب على العلبة" autocomplete="off"><button class="btn" onclick="RXN.go()">ابحث</button><button class="lk" onclick="RXN.send()">أو ابعت الصورة لصيدلية تجهّزهولك ←</button><button class="btn ghost" onclick="document.getElementById('rxm').remove()">إغلاق</button></div>`;
   document.body.appendChild(m);setTimeout(()=>{const i=$('rxn');i&&i.focus()},200)};f.click()},
 go:()=>{const v=($('rxn')||{}).value||'';search(v.trim())},
 send:()=>{close();window.goP&&goP('ph',1)}};
