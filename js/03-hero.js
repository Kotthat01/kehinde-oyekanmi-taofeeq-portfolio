const dark=()=>{const t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
$('#theme').addEventListener('click',()=>{const n=dark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('theme',n)}catch(e){}colors();draw()});
const tick=()=>{try{$('#clock').textContent='Lagos '+new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Lagos',hour:'2-digit',minute:'2-digit'}).format(new Date())}catch(e){}};tick();setInterval(tick,30000);
/* ---------- hero: tangle that resolves ---------- */
const cv=$('#tangle'),ctx=cv.getContext('2d');
let W=0,H=0,N=0,cols=1,rows=1,nodes=[],edgesT=[],edgesG=[],ink=[17,17,16],hi=[16,42,131];
const hexRGB=h=>{h=h.trim().replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
function colors(){const cs=getComputedStyle(root);try{ink=hexRGB(cs.getPropertyValue('--fg'));hi=hexRGB(cs.getPropertyValue('--hi'))}catch(e){}}
const S={t:0,target:0,mx:-999,my:-999,vis:true};
function seed(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;if(!W||!H)return;const d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 N=clamp(Math.round(W*H/24000),24,54);cols=Math.max(3,Math.round(Math.sqrt(N*W/H)));rows=Math.ceil(N/cols);
 const mx=W*.06,my=H*.1;nodes=[];
 for(let i=0;i<N;i++){const c=i%cols,r2=Math.floor(i/cols);nodes.push({cx:Math.random()*W,cy:Math.random()*H,gx:mx+c/(cols-1)*(W-2*mx),gy:my+r2/Math.max(1,rows-1)*(H-2*my),ph:Math.random()*6.28,ph2:Math.random()*6.28,key:i%7===3,k:(Math.random()-.5)*2})}
 edgesT=[];for(let i=0;i<N;i++){edgesT.push([i,(i+1)%N]);edgesT.push([i,(i*5+2)%N]);if(i%3===0)edgesT.push([i,(i*3+7)%N])}
 edgesG=[];for(let i=0;i<N;i++){if(i%cols<cols-1&&i+1<N)edgesG.push([i,i+1]);if(i+cols<N)edgesG.push([i,i+cols])}}
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function draw(time){if(!W)return;time=(time||0)/1000;ctx.clearRect(0,0,W,H);const T=S.t,pos=[];
 for(const n of nodes){let dl=0;const dx=n.cx-S.mx,dy=n.cy-S.my;const dd=Math.hypot(n.gx-S.mx,n.gy-S.my);if(dd<190)dl=(1-dd/190)*.75;const tl=clamp(T+dl*(1-T)*1.2,0,1),e=ease(tl),w=RM?0:(1-e);
  pos.push({x:n.cx+(n.gx-n.cx)*e+Math.sin(time*.7+n.ph)*14*w,y:n.cy+(n.gy-n.cy)*e+Math.cos(time*.6+n.ph2)*14*w,t:e,key:n.key})}
 ctx.lineWidth=1.2;
 for(const [a,b] of edgesT){const A=pos[a],B=pos[b],e=(A.t+B.t)/2,al=(1-e)*.5;if(al<.02)continue;ctx.strokeStyle=`rgba(${ink},${al})`;const mx=(A.x+B.x)/2,my=(A.y+B.y)/2,k=nodes[a].k*120*(1-e);ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.quadraticCurveTo(mx+k,my-k,B.x,B.y);ctx.stroke()}
 for(const [a,b] of edgesG){const A=pos[a],B=pos[b],e=Math.min(A.t,B.t),al=e*e*.38;if(al<.02)continue;ctx.strokeStyle=`rgba(${ink},${al})`;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke()}
 for(const p of pos){const r=3+(p.key?5*p.t:0);ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.283);if(p.key&&p.t>.35){ctx.fillStyle=`rgba(${hi},${Math.min(1,p.t*1.3)})`;ctx.fill();ctx.strokeStyle=`rgba(${ink},.9)`;ctx.lineWidth=1.5;ctx.stroke();ctx.lineWidth=1.2}else{ctx.fillStyle=`rgba(${ink},${.35+.45*p.t})`;ctx.fill()}}}
/* headline scramble */
root.classList.add('js');
const H1=$('#h1'),GL='abcdefghkmnopqrstuvwxyz';let chars=[];
function mkWord(word,cls){const w=document.createElement('span');w.className='w'+(cls?' '+cls:'');for(const c of word){const s=document.createElement('span');s.className='ch';s.textContent=c;if(/[a-z0-9]/i.test(c)){s.dataset.th=(Math.random()*.86).toFixed(3);chars.push(s)}w.appendChild(s)}return w}
['The','designer','who','also'].forEach(t=>{H1.appendChild(mkWord(t));H1.appendChild(document.createTextNode(' '))});
const NW=document.createElement('span');NW.style.whiteSpace='nowrap';['runs','the','sprint.'].forEach((t,i)=>{NW.appendChild(mkWord(t,'serif mk'));if(i<2)NW.appendChild(document.createTextNode(' '))});H1.appendChild(NW);
function scramble(){const t=Math.min(1,S.t*1.5);chars.forEach(s=>{if(t>=.985||t>=+s.dataset.th+.03){s.classList.remove('u')}else{s.classList.add('u');s.dataset.g=GL[Math.floor(Math.random()*GL.length)]}});$$('#h1 .mk').forEach(m=>m.classList.toggle('on',t>.93))}
/* dial + loop */
function setDial(){}
let lastS=0,raf=0,userDrag=false;
function frame(ts){raf=0;if(!userDrag&&Math.abs(S.target-S.t)>.002){S.t+=(S.target-S.t)*(S.k||.045);setDial(S.t*100)}else if(!userDrag){S.t=S.target}
 if(ts-lastS>90){lastS=ts;scramble()}draw(ts);if(S.vis&&!RM)raf=requestAnimationFrame(frame)}
function kick(){if(!raf)raf=requestAnimationFrame(frame)}
const heroEl=$('#top');
heroEl.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();S.mx=e.clientX-r.left;S.my=e.clientY-r.top;if(RM)draw(0);else kick()});
heroEl.addEventListener('pointerleave',()=>{S.mx=S.my=-999;if(RM)draw(0)});
new IntersectionObserver(es=>{S.vis=es[0].isIntersecting;if(S.vis)kick()},{threshold:0}).observe(heroEl);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{seed();draw(0)},150)});
colors();seed();
if(RM){S.t=S.target=1;scramble();draw(0)}
else{S.t=S.target=0;S.k=.09;setDial(0);scramble();kick();setTimeout(()=>{S.target=1;kick()},150);setTimeout(()=>{S.k=0},1800)}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{colors();draw(0)});
/* counters */
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);$$('.rcpt b[data-to]').forEach(b=>{const to=+b.dataset.to,pre=b.dataset.pre,suf=b.dataset.suf;if(RM){b.textContent=pre+to+suf;return}const t0=performance.now();(function s(n){const k=Math.min(1,(n-t0)/1300),v=Math.round(to*(1-Math.pow(1-k,3)));b.textContent=pre+v+suf;if(k<1)requestAnimationFrame(s)})(t0)})}),{threshold:.4}).observe($('.rcpt'));
