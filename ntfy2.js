/* إرسال إشعارات ntfy بطريقة POST البسيطة (من غير preflight) مع إظهار نتيجة الإرسال */
const of=window.fetch;
const toast=t=>window.toast&&window.toast(t);
function send(u){return new Promise(res=>{try{const url=new URL(u),m=url.searchParams.get('message')||'',t=url.searchParams.get('title')||'';
 url.searchParams.delete('message');url.pathname=url.pathname.replace(/\/publish$/,'');
 const x=new XMLHttpRequest();x.open('POST',url.toString(),true);x.setRequestHeader('Content-Type','text/plain;charset=UTF-8');
 x.onload=()=>{const ok=x.status>=200&&x.status<300;if(!ok)toast('ntfy رد '+x.status+': '+String(x.responseText||'').slice(0,120));else if(/تجربة/.test(t))toast('ntfy ✓ استلم الإشعار (رد '+x.status+')');res({ok,status:x.status})};
 x.onerror=()=>{toast('ntfy: مقدرتش أوصل للسيرفر. اتأكد من النت.');res({ok:false,status:0})};x.send(m)}catch(e){res({ok:false,status:0})}})}
window.fetch=function(u,o){const s=typeof u==='string'?u:(u&&u.url)||'';if(s.indexOf('https://ntfy.sh/')===0)return send(s);return of.apply(window,arguments)};
