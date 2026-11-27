const $=s=>document.querySelector(s),F=[['t','Short time',{timeStyle:'short'}],['T','Long time',{timeStyle:'medium'}],['d','Short date',{dateStyle:'short'}],['D','Long date',{dateStyle:'long'}],['f','Short date/time',{dateStyle:'long',timeStyle:'short'}],['F','Long date/time',{dateStyle:'full',timeStyle:'short'}],['R','Relative',null]];
let ts=Math.floor(Date.now()/1e3),tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
const off=(t,z)=>{const p={};new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date(t*1e3)).forEach(x=>p[x.type]=+x.value);return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)/1e3-t};
const toUnix=(v,z)=>{const m=v.match(/(\d+)-(\d+)-(\d+)T(\d+):(\d+)/);if(!m)return null;const g=Date.UTC(m[1],m[2]-1,m[3],m[4],m[5])/1e3;let r=g-off(g,z);return g-off(r,z)};
const fromUnix=(t,z)=>{const o=off(t,z);return new Date((t+o)*1e3).toISOString().slice(0,16)};
const rel=t=>{let d=t-Date.now()/1e3;const u=[['year',31536e3],['month',2592e3],['day',86400],['hour',3600],['minute',60],['second',1]];for(const[n,s]of u)if(Math.abs(d)>=s||n==='second')return new Intl.RelativeTimeFormat('en',{numeric:'auto'}).format(Math.round(d/s),n)};
const show=(f,t)=>f[2]?new Intl.DateTimeFormat('en-US',{...f[2],timeZone:tz}).format(new Date(t*1e3)):rel(t);
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1600)}
async function copy(txt,el){try{await navigator.clipboard.writeText(txt)}catch(e){const a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}
toast('Copied '+txt);if(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}hist(txt)}
function hist(c){let h=JSON.parse(localStorage.getItem('tsh')||'[]');h=[c,...h.filter(x=>x!==c)].slice(0,6);try{localStorage.setItem('tsh',JSON.stringify(h))}catch(e){}drawHist()}
function drawHist(){let h=[];try{h=JSON.parse(localStorage.getItem('tsh')||'[]')}catch(e){}$('#hist').innerHTML=h.length?h.map(x=>`<button class="chip" data-c="${x}">${x}</button>`).join(''):'<span class="lead">Copied codes appear here.</span>'}
function render(){$('#unix').value=ts;$('#fmts').innerHTML=F.map(f=>{const c=`<t:${ts}:${f[0]}>`;return `<div class="fmt" data-c="${c}"><strong>${f[1]}</strong><button class="btn">Copy</button><code>${c.replace(/</g,'&lt;')}</code><small>${show(f,ts)}</small></div>`}).join('');
$('#msg').innerHTML=`Event starts <span class="ts">${show(F[4],ts)}</span> (<span class="ts">${show(F[6],ts)}</span>)`}
function fromInput(){const t=toUnix($('#dt').value,tz);if(t){ts=t;render()}}
function setTs(t){ts=t;$('#dt').value=fromUnix(t,tz);render()}
function init(){const zs=Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):[tz];if(!zs.includes(tz))zs.unshift(tz);$('#tz').innerHTML=zs.map(z=>`<option${z===tz?' selected':''}>${z}</option>`).join('');
$('#dt').addEventListener('input',fromInput);$('#tz').addEventListener('change',e=>{tz=e.target.value;fromInput()});
$('#unix').addEventListener('input',e=>{const v=parseInt(e.target.value);if(v){ts=v>1e11?Math.floor(v/1e3):v;$('#dt').value=fromUnix(ts,tz);render()}});
$('#fmts').addEventListener('click',e=>{const f=e.target.closest('.fmt');if(f)copy(f.dataset.c,f)});
$('#hist').addEventListener('click',e=>{if(e.target.dataset.c)copy(e.target.dataset.c)});
document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>setTs(Math.floor(Date.now()/1e3)+ +b.dataset.add));
$('#now').onclick=()=>setTs(Math.floor(Date.now()/1e3));
$('#tom').onclick=()=>{const d=new Date();d.setDate(d.getDate()+1);d.setHours(18,0,0,0);setTs(Math.floor(d/1e3))};
$('#fri').onclick=()=>{const d=new Date();d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));d.setHours(20,0,0,0);setTs(Math.floor(d/1e3))};
setTs(ts);drawHist();setInterval(()=>{$('#fmts .fmt:last-child small').textContent=rel(ts);$('#msg').lastElementChild.textContent=rel(ts)},1000);
if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.grid').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i)));document.querySelectorAll('.reveal').forEach(e=>io.observe(e))}
document.addEventListener('DOMContentLoaded',init);

document.addEventListener('DOMContentLoaded',()=>{
const Z=[['Los Angeles','America/Los_Angeles'],['New York','America/New_York'],['London','Europe/London'],['Berlin','Europe/Berlin'],['Karachi','Asia/Karachi'],['Tokyo','Asia/Tokyo'],['Sydney','Australia/Sydney']],w=document.getElementById('world');
if(w){const d=()=>{w.innerHTML=Z.map(z=>`<div class="wc"><b>${new Intl.DateTimeFormat('en-US',{timeZone:z[1],timeStyle:'medium'}).format(new Date())}</b><span>${z[0]}</span></div>`).join('')};d();setInterval(d,1000)}
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.chip');if(!b)return;const r=document.createElement('span'),k=b.getBoundingClientRect();r.className='rip';r.style.left=e.clientX-k.left+'px';r.style.top=e.clientY-k.top+'px';b.appendChild(r);setTimeout(()=>r.remove(),600)});
document.querySelectorAll('.grid .card').forEach(c=>c.addEventListener('pointermove',e=>{const k=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-k.left+'px');c.style.setProperty('--y',e.clientY-k.top+'px')}))});
