/* case files: tangle -> order */
const zone=(l,t,w,h,t2)=>({l,t,w,h,t2});
const LAY={win:{frames:[zone(10,8,80,84,'WORKSPACE')],pts:[[28,44],[50,44],[72,44],[28,72],[50,72],[72,72]],lines:[]},
 lms:{dense:1,frames:[zone(2,3,46,40,'Learn'),zone(52,3,46,40,'Content and events'),zone(2,46,46,40,'People'),zone(52,46,46,40,'Plans and billing')],pts:null,lines:[]},
 cpl:{dense:1,frames:[zone(2,5,46,74,'Play'),zone(52,5,46,36,'Progress'),zone(52,43,46,36,'Social')],pts:[[14,19],[38,19],[14,32],[38,32],[14,45],[66,19],[87,19],[66,30],[87,30],[66,56],[87,56],[66,67]],lines:[]},
 gum:{dense:1,frames:[zone(2,5,56,86,'Business dashboard'),zone(62,5,36,86,'Guest app')],pts:[[17,21],[45,21],[17,34],[45,34],[17,47],[45,47],[17,60],[82,21],[82,34],[82,47],[82,60],[82,73]],lines:[]},
 pipe:{frames:[zone(2,22,48,56,'Your class'),zone(54,6,44,88,'Study buddy')],pts:[[14,50],[40,50],[80,24],[80,42],[80,60],[80,78]],lines:[[0,1],[1,2],[1,3],[1,4],[1,5]]},
 phone:{frames:[zone(31,5,38,90,'APP')],pts:[[50,22],[50,34],[50,46],[50,58],[50,70],[50,82]],lines:[]}};
LAY.lms.pts=[
 /*Learn*/[14,16],[38,16],[14,27],[38,27],[14,38],
 /*Content*/[66,16],[87,16],[66,27],
 /*People*/[14,59],[38,59],[14,70],[38,70],[14,81],
 /*Plans*/[66,59],[87,59],[66,70],[87,70],[66,81],
 /*Mentra*/[76,38],[38,38]];
const COV={myedvault:['med-landing-d','MyEdVault landing page'],crestplay:['cp-d-profile','Crestplay profile screen'],velarius:['vel-landing-d','Velarius landing page'],gumble:['gumble-landing','Gumble landing page']};

const ORDER=['myedvault','crestplay','gumble','velarius'];
const HM={myedvault:['p','mk-med-pegboard','MyEdVault Add Video screen on a phone'],crestplay:['p','mk-cp-pedestal','Crestplay on a laptop'],velarius:['p','mk-vel-laptop-dash','Velarius dashboard on a laptop'],gumble:['p','mk-gum-table-card','The Gumble landing page on a laptop']};
const TAGS={myedvault:['Responsive web app','Mobile view','Admin dashboard','Client dashboard','Design system'],crestplay:['Web app','Mobile app','Game system'],velarius:['Landing page','Web app','Mobile app','Tablet view','Client dashboard','Admin dashboard'],gumble:['Landing page','Mobile app','Tablet view','Client dashboard']};
function hcardHTML(k){const p=P[k],m=HM[k],i=Object.keys(P).indexOf(k)+1;const img=!m?`<span class="hc-img hc-t"><span class="serif">${esc(p.name.split(',')[0])}</span><span class="mono">Case study</span></span>`:m[0]==='p'?`<span class="hc-img"><img src="img/${m[1]}.jpg" alt="${esc(m[2])}" loading="lazy"></span>`:`<span class="hc-img hc-w"><span class="hc-win"><span class="hc-bar"><i></i><i></i><i></i></span><img src="img/${m[1]}.jpg" alt="${esc(m[2])}" loading="lazy"></span></span>`;return `<a class="hcard" href="#${k}">${img}<h3>${esc(p.name)}</h3><p>${esc(p.sub.startsWith('[')?'Case study in progress.':p.sub)}</p>${(TAGS[k]||[]).length?`<span class="hctags">${TAGS[k].map(t=>`<span>${t}</span>`).join('')}</span>`:''}<span class="go">View case study &rarr;</span></a>`}
$('#hcards').innerHTML=ORDER.slice(0,3).filter(k=>P[k]).map(hcardHTML).join('');
$('#files').innerHTML=ORDER.filter(k=>P[k]).map(hcardHTML).join('');
document.querySelectorAll('#files .file').forEach(f=>{const st=f.querySelector('.fstage.has');if(!st)return;const bt=[...f.querySelectorAll('.fchips button')];bt.forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.v==='mess';st.classList.toggle('mv',m);bt.forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'))}))});
function scatterChips(box){$$('.chip',box).length;box.querySelectorAll('.chip').forEach(c=>{c.style.setProperty('--x',(10+Math.random()*80).toFixed(1)+'%');c.style.setProperty('--y',(14+Math.random()*68).toFixed(1)+'%');c.style.setProperty('--r',((Math.random()-.5)*44).toFixed(1)+'deg')})}
function arrange(box){
 const st=box.querySelector('.stage');if(!st||!st.clientWidth)return;
 const p=P[box.dataset.k],L=LAY[p.layout],ch=[...st.querySelectorAll('.chip')];
 if(!box._z)box._z=ch.map((_,i)=>{const q=L.pts[i];let z=0;L.frames.forEach((f,j)=>{if(q[0]>=f.l&&q[0]<=f.l+f.w&&q[1]>=f.t&&q[1]<=f.t+f.h)z=j});return z});
 const G=8,PD=12,LB=32;box.style.height='';
 const pack=()=>{const W=st.clientWidth,H=st.clientHeight;let ok=true;const out=[];
  L.frames.forEach((f,j)=>{const fx=f.l/100*W,fy=f.t/100*H,fw=f.w/100*W,fh=f.h/100*H,aw=fw-2*PD,ah=fh-LB-PD;
   const rows=[];let row=[],rw=0;
   ch.forEach((c,i)=>{if(box._z[i]!==j)return;const w=c.offsetWidth,h=c.offsetHeight;if(w>aw)ok=false;if(row.length&&rw+G+w>aw){rows.push({row,rw});row=[];rw=0}rw+=(row.length?G:0)+w;row.push([c,i,w,h])});
   if(row.length)rows.push({row,rw});
   const hs=rows.map(r=>Math.max(...r.row.map(x=>x[3])));const th=hs.reduce((x,y)=>x+y,0)+G*Math.max(0,rows.length-1);if(th>ah)ok=false;
   let y=fy+LB+Math.max(0,(ah-th)/2);
   rows.forEach((r,ri)=>{let x=fx+(fw-r.rw)/2;r.row.forEach(([c,i,w,h])=>{out[i]=[x+w/2,y+hs[ri]/2];x+=w+G});y+=hs[ri]+G})});
  return{ok,out,W,H}};
 let res;
 for(let g=0;g<8;g++){let sc=1;for(;;){st.style.setProperty('--cs',sc);res=pack();if(res.ok||sc<=.72)break;sc=Math.round((sc-.04)*100)/100}
  if(res.ok)break;box.style.height=(box.offsetHeight+32)+'px'}
 ch.forEach((c,i)=>{c.style.setProperty('--ox',res.out[i][0].toFixed(1)+'px');c.style.setProperty('--oy',res.out[i][1].toFixed(1)+'px')});
 const sv=st.querySelector('svg');if(sv)sv.innerHTML=L.lines.map(([a,b])=>`<line x1="${(res.out[a][0]/res.W*100).toFixed(2)}" y1="${(res.out[a][1]/res.H*100).toFixed(2)}" x2="${(res.out[b][0]/res.W*100).toFixed(2)}" y2="${(res.out[b][1]/res.H*100).toFixed(2)}" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" stroke-dasharray="4 4"/>`).join('')}
function arrangeAll(){$$('.mess').forEach(arrange)}
function initMess(box){const p=P[box.dataset.k],L=LAY[p.layout];let h='';
 L.frames.forEach(f=>{h+=`<div class="frame" data-t="${esc(f.t2==='WORKSPACE'?p.title+' workspace':f.t2==='APP'?p.title:f.t2)}" style="left:${f.l}%;top:${f.t}%;width:${f.w}%;height:${f.h}%"></div>`});box.classList.toggle('dense',!!L.dense);
 if(L.lines.length)h+=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>`;
 h+=p.chips.map((c,i)=>`<div class="chip${p.key.includes(i)?' k':''}" style="--ox:${L.pts[i][0]}%;--oy:${L.pts[i][1]}%;--d:${i*70}ms">${esc(c)}</div>`).join('');
 box.innerHTML=`<div class="stage">${h}</div><div class="foot"><span class="mono hint">Drag the pieces</span><button class="btn sm tog" type="button">Untangle</button></div>`;box.style.color='var(--fg)';const st=box.querySelector('.stage');arrange(box);
 scatterChips(box);const tog=box.querySelector('.tog');let touched=false;
 const hint=box.querySelector('.hint');const set=on=>{arrange(box);box.classList.toggle('ordered',on);hint.textContent=on?'Same pieces. Now they live inside the product.':'Drag the pieces';tog.textContent=on?'Tangle it again':'Untangle';if(!on)scatterChips(box)};
 tog.addEventListener('click',()=>{touched=true;set(!box.classList.contains('ordered'))});
 box.querySelectorAll('.chip').forEach(c=>{c.addEventListener('pointerdown',e=>{if(box.classList.contains('ordered'))return;touched=true;c.setPointerCapture(e.pointerId);c.classList.add('drag');e.preventDefault()});
  c.addEventListener('pointermove',e=>{if(!c.classList.contains('drag'))return;const r=st.getBoundingClientRect();c.style.setProperty('--x',clamp((e.clientX-r.left)/r.width*100,6,94)+'%');c.style.setProperty('--y',clamp((e.clientY-r.top)/r.height*100,8,92)+'%')});
  const end=()=>c.classList.remove('drag');c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)});
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!touched)set(true)},RM?0:1800)}},{threshold:.65}).observe(box)}
$$('.mess').forEach(initMess);
