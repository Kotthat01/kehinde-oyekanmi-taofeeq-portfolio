const SC={vland:{d:'vel-landing-d',m:'vel-landing-m',alt:'Velarius landing page'},land:{d:'med-landing-d',m:'med-landing-m',alt:'MyEdVault landing page'},how:{d:'med-howto-d',m:'med-howto-m',alt:'MyEdVault how-to guides page'}};
const AB={vl:[['med-vl-39','A','Chips first','Category chips scroll sideways, with Filter by and a Recent sort on the row below.','Categories are one tap away, but the chips, filter row and sort row push the first video down.'],['med-vl-49','B','Compact toolbar','One category dropdown, with two icon buttons for sort and filter.','The most room for videos, but icon-only buttons have to be learned.'],['med-vl-51','C','Labelled dropdowns','A category dropdown and a Recent sort dropdown share a row, with the result count and a Filter button beneath.','Every control is labelled and the count shows the size of the library, at the cost of an extra row.']]};
function abBlock(k){const d=AB[k];return `<div class="ab"><div class="abt" role="tablist" aria-label="Directions">${d.map(x=>`<button type="button" role="tab" aria-selected="false">${x[1]}</button>`).join('')}</div><div class="abg">${d.map(x=>`<article class="abc"><div class="dcard" style="--bg:${x[1]==="A"?"#e4e2dc":"#dce3ec"}"><div class="dev"><div class="pst"><img src="img/${x[0]}.jpg" alt="Video library direction ${x[1]}: ${esc(x[2])}" loading="lazy"></div></div></div><h3><span>Direction ${x[1]}</span>${esc(x[2])}</h3><p>${esc(x[3])}</p><p class="tr"><b>Trade-off</b>${esc(x[4])}</p></article>`).join('')}</div></div>`}
function initFP(root){root.querySelectorAll('.fp').forEach(el=>{const c=PLAY[el.dataset.fp];if(!c)return;const ph=c.k==='p',ms=c.ms||(ph?3400:3800),sets=c.sets?c.sets.map(x=>({n:x[0],ix:x[1]})):[{n:'',ix:c.f.map((_,i)=>i)}];let si=0;
 el.classList.add(ph?'fpp':'fpd');
 const imgs=c.f.map((f,i)=>`<img${f[3]?' class="tall"':''} src="img/${f[0]}.jpg" alt="${esc(c.n)}: ${esc(f[1])}" ${i?'loading="lazy"':''}>`).join('');
 const tog=c.sets?`<div class="fpset" role="tablist" aria-label="${esc(c.n)} path">${sets.map((x,i)=>`<button type="button" role="tab" aria-selected="${i===0}" data-s="${i}">${esc(x.n)}</button>`).join('')}</div>`:'';
 el.innerHTML=(ph?`<div class="dcard" style="--bg:${["#e4e2dc","#dce3ec","#ecdfe0","#dfe8e1","#eae3d2"][c.n.length%5]}"><div class="dev"><div class="pst"${c.pa?` style="aspect-ratio:${c.pa}"`:''}>${imgs}</div></div></div>`:`${tog}<div class="dcard" style="--bg:#e4e2dc"><div class="win"><div class="wbar"><i></i><i></i><i></i></div><div class="dst" style="aspect-ratio:${c.ar}">${imgs}</div></div></div>`)+`<div class="fsteps" role="tablist" aria-label="${esc(c.n)} steps"></div>`+`<p class="fdesc${ph?' fpdesc':''}" aria-live="polite"></p>`;
 el.style.setProperty('--dw',ms+'ms');
 const im=[...el.querySelectorAll('.dst img,.pst img')],box=el.querySelector('.fsteps'),fd=el.querySelector('.fdesc');let tb=[],cur=0,t,vis=false,hold=false;
 const ix=()=>sets[si].ix;
 const sched=()=>{clearTimeout(t);if(RM||hold||!vis)return;t=setTimeout(()=>{const l=ix();show(l[(l.indexOf(cur)+1)%l.length])},ms)};
 const show=i=>{cur=i;const cd=el.querySelector('.dcard');if(cd)cd.style.setProperty('--bg',['#e4e2dc','#dce3ec','#ecdfe0','#dfe8e1','#eae3d2'][i%5]);im.forEach((x,j)=>x.classList.toggle('on',j===i));tb.forEach(b=>b.setAttribute('aria-selected',+b.dataset.i===i?'true':'false'));im.forEach(x=>{if(x._a){x._a.cancel();x._a=null}});if(c.f[i][3]&&!RM){const x=im[i],go=()=>{const d=x.offsetHeight-x.parentElement.clientHeight;if(d>8&&cur===i){x._a=x.animate([{transform:'translateY(0)'},{transform:`translateY(-${d}px)`}],{duration:d/90*1000,delay:600,direction:'alternate',iterations:Infinity,easing:'ease-in-out'})}};x.complete&&x.naturalWidth?go():x.addEventListener('load',go,{once:true})}if(fd)fd.textContent=c.f[i][2];if(box.scrollWidth>box.clientWidth){const b=tb.find(x=>+x.dataset.i===i);if(b)box.scrollTo({left:b.offsetLeft-(box.clientWidth-b.offsetWidth)/2,behavior:RM?'auto':'smooth'})}sched()};
 const build=()=>{box.innerHTML=ix().map(i=>`<button type="button" role="tab" aria-selected="false" data-i="${i}"><b>${esc(c.f[i][1])}</b>${ph?`<span>${esc(c.f[i][2])}</span>`:''}<i></i></button>`).join('');tb=[...box.querySelectorAll('button')];tb.forEach(b=>b.addEventListener('click',()=>show(+b.dataset.i)));if(!ix().includes(cur))cur=ix()[0];show(cur)};
 el.querySelectorAll('.fpset button').forEach(b=>b.addEventListener('click',()=>{si=+b.dataset.s;el.querySelectorAll('.fpset button').forEach(x=>x.setAttribute('aria-selected',x===b?'true':'false'));cur=ix()[0];build()}));
 el.addEventListener('pointerenter',()=>{hold=true;el.classList.add('paus');clearTimeout(t)});el.addEventListener('pointerleave',()=>{hold=false;el.classList.remove('paus');show(cur)});
 build();new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)show(cur);else clearTimeout(t)},{threshold:.35}).observe(el)})}
function initVPH(root){root.querySelectorAll('.vph').forEach(el=>{const c=PLAY[el.dataset.ph];if(!c)return;
 const sets=c.sets||[['All',c.f.map((_,i)=>i)]];let cur=0,vis=false;
 const TINT=['#e4e2dc','#dce3ec','#ecdfe0','#dfe8e1','#eae3d2'];
 el.innerHTML=(sets.length>1?`<div class="vtabs" role="group" aria-label="Choose a group of screens">${sets.map((x,i)=>`<button type="button" aria-pressed="${i?'false':'true'}">${esc(x[0])}<sup>${x[1].length}</sup></button>`).join('')}</div>`:'<div></div>')+'<div class="vrow"></div>';
 const row=el.querySelector('.vrow'),tabs=[...el.querySelectorAll('.vtabs button')];
 const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
 const scrub=()=>{if(!vis)return;const vh=innerHeight;row.querySelectorAll('figure').forEach(f=>{const r=f.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)return;const p=RM?0:Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height*.3)));const vp=f.querySelector('.pvp'),im=vp.querySelector('img'),d=im.offsetHeight-vp.clientHeight;if(d>8)im.style.transform=`translateY(${(-d*ez(p)).toFixed(1)}px)`;const ph=f.querySelector('.phone');if(ph&&!RM)ph.style.translate=`0 ${((1-p)*36-8).toFixed(1)}px`;const pb=f.querySelector('.pbar i');if(pb)pb.style.transform=`scaleX(${p.toFixed(3)})`})};
 const draw=k=>{cur=k;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===k?'true':'false'));row.scrollLeft=0;row.innerHTML=sets[k][1].map((fi,n)=>{const f=c.f[fi];return `<figure style="--n:${n%4}"><div class="card" style="--bg:${TINT[(k+n)%TINT.length]}"><span class="pnum">${String(n+1).padStart(2,'0')}</span><div class="phone"><div class="pvp"><img${f[3]?' class="tall"':''} src="img/${f[0]}.jpg" alt="${esc(c.n)}: ${esc(f[1])}" ${n>3?'loading="lazy"':''}></div></div><span class="pbar" aria-hidden="true"><i></i></span></div><figcaption><b>${esc(f[1])}</b>${esc(f[2])}</figcaption></figure>`}).join('');row.querySelectorAll('img').forEach(i=>{if(i.complete)scrub();else i.addEventListener('load',scrub)});scrub();
  const io=new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.12});row.querySelectorAll('figure').forEach(f=>RM?f.classList.add('in'):io.observe(f))};
 tabs.forEach((b,i)=>b.addEventListener('click',()=>draw(i)));draw(0);
 let tk=0;const tick=()=>{tk=0;scrub()};const req=()=>{if(!tk)tk=requestAnimationFrame(tick)};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;scrub()},{threshold:0}).observe(el)})}
if(matchMedia('(hover:hover)').matches){document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.dcard,.vph .card');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*16).toFixed(1)+'deg');c.style.setProperty('--rx',((.5-y)*10).toFixed(1)+'deg');c.style.setProperty('--mx',(x*100).toFixed(0)+'%');c.style.setProperty('--my',(y*100).toFixed(0)+'%')});document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('.dcard,.vph .card');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')}})}
function initAB(root){root.querySelectorAll('.ab').forEach(el=>{const cards=[...el.querySelectorAll('.abc')],tabs=[...el.querySelectorAll('.abt button')];
 const sel=i=>{cards.forEach((c,j)=>c.classList.toggle('on',j===i));tabs.forEach((b,j)=>b.setAttribute('aria-selected',j===i?'true':'false'))};
 tabs.forEach((b,i)=>b.addEventListener('click',()=>sel(i)));sel(0)})}
function initSC(root){root.querySelectorAll('.sc').forEach(el=>{const c=SC[el.dataset.sc];if(!c)return;
 el.innerHTML=`<div class="scp"><div class="scw"><div class="win"><div class="wbar"><i></i><i></i><i></i></div><div class="vp"><img src="img/${c.d}.jpg" alt="${esc(c.alt)}, on web"></div></div></div><div class="scm"><div class="sph"><div class="pvp"><img src="img/${c.m}.jpg" alt="${esc(c.alt)}, on mobile"></div></div></div></div>`})}
function initAnim(root){
 root.querySelectorAll('.chnav button,.fidx button').forEach(b=>b.addEventListener('click',()=>{const t=document.getElementById(b.dataset.ch);if(t)t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}));
 initFP(root);initSC(root);initVPH(root);initAB(root);
 const xc=root.querySelector('#xpc');
 if(xc){const lo=Math.log(LV[0][1]),hi=Math.log(LV[8][1]);
  xc.innerHTML='<div class="cols">'+LV.map((l,i)=>`<button type="button" class="col" style="--i:${i};" data-i="${i}" aria-label="Level ${i+1} ${l[0]}, ${l[1].toLocaleString()} XP to level up"><span class="v">${fmtK(l[1])}</span><span class="bar" style="--i:${i};--h:${((18+(Math.log(l[1])-lo)/(hi-lo)*82)/100*150).toFixed(0)}px"></span><span class="l">L${i+1}</span></button>`).join('')+'</div><div class="info" aria-live="polite"></div><div class="note">XP needed to level up, on a log scale so all nine levels fit.</div>';
  const info=xc.querySelector('.info'),cols=[...xc.querySelectorAll('.col')];let cur=0,tm;
  const show=i=>{cur=i;cols.forEach((c,j)=>c.classList.toggle('on',j===i));const l=LV[i];info.innerHTML=`<b>Level ${i+1}: ${l[0]}</b>${l[1].toLocaleString()} XP to level up. ${l[2].toLocaleString()} XP a win, about ${l[3]} wins.`};
  show(0);cols.forEach((c,i)=>{c.addEventListener('click',()=>{clearInterval(tm);show(i)});c.addEventListener('mouseenter',()=>{clearInterval(tm);show(i)})});
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();xc.classList.add('in');if(!RM)tm=setInterval(()=>show((cur+1)%9),1800)}},{threshold:.4}).observe(xc)}
 const dv=root.querySelector('#dv');if(!dv)return;
 const DS=[['profile','Profile'],['play','Play'],['invite','Invite'],['match','Live match'],['result','Result'],['stats','Match stats']],MS=['profile','play','match','match2','result','stats'];
 dv.innerHTML=`<div class="media"><div class="win"><div class="wbar"><i></i><i></i><i></i></div><div class="stack">${DS.map((d,i)=>`<img src="img/cp-d-${d[0]}.jpg" alt="Crestplay web: ${d[1]}" ${i?'loading="lazy"':''}>`).join('')}</div></div><div class="pslide"><div class="phone"><div class="pstack">${MS.map((m,i)=>`<img src="img/cp-m-${m}.jpg" alt="Crestplay mobile: ${m}" ${i?'loading="lazy"':''}>`).join('')}</div></div></div></div><div class="vsw" role="group" aria-label="Switch view"><button type="button" aria-pressed="true">Web</button><button type="button" aria-pressed="false">Mobile</button></div>`;
 dv.classList.add('land');{const md=dv.querySelector('.media'),bt=[...dv.querySelectorAll('.vsw button')];const mark=i=>bt.forEach((b,j)=>b.setAttribute('aria-pressed',j===i?'true':'false'));md.addEventListener('scroll',()=>mark(md.scrollLeft>md.clientWidth/2?1:0),{passive:true});bt.forEach((b,i)=>b.addEventListener('click',()=>md.scrollTo({left:i?md.scrollWidth:0,behavior:RM?'auto':'smooth'})))}
 const di=[...dv.querySelectorAll('.stack img')],mi=[...dv.querySelectorAll('.pstack img')],tabs=[...dv.querySelectorAll('.steps button')];
 let c=0,m=0,auto=!RM,vis=false,t1,t2;const DUR=3800,MD=3000;
 function showD(i){c=i;di.forEach((x,j)=>x.classList.toggle('on',j===i));tabs.forEach((t,j)=>{t.setAttribute('aria-selected',j===i);const b=t.querySelector('i');b.style.transition='none';b.style.width='0'});}
 function showM(i){m=i;mi.forEach((x,j)=>x.classList.toggle('on',j===i))}
 function runD(){clearTimeout(t1);if(auto&&vis)t1=setTimeout(()=>{showD((c+1)%DS.length);runD()},DUR)}
 function runM(){clearTimeout(t2);if(auto&&vis)t2=setTimeout(()=>{showM((m+1)%MS.length);runM()},MD)}
 tabs.forEach((t,i)=>t.addEventListener('click',()=>{auto=false;clearTimeout(t1);clearTimeout(t2);showD(i)}));
 showD(0);showM(0);
 if(!RM){dv.addEventListener('pointermove',e=>{const r=dv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;dv.style.setProperty('--ry',(x*7).toFixed(2)+'deg');dv.style.setProperty('--rx',(-y*5).toFixed(2)+'deg')});dv.addEventListener('pointerleave',()=>{dv.style.setProperty('--ry','0deg');dv.style.setProperty('--rx','0deg')});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){showD(c);runD();runM()}else{clearTimeout(t1);clearTimeout(t2)}},{threshold:.3}).observe(dv)}
}
/* brief builder */
const B={who:'',when:''};
function draft(){const t=$('#stuck').value.trim(),f=$('#from').value.trim();
 const body=`Hi Kehinde,\n\nSomething's stuck: ${t||'[describe what is stuck]'}\nIt's used by: ${B.who||'[who uses it]'}\nTiming: ${B.when||'[when you need it]'}\n\nYou can reach me at ${f||'[your email]'}.\n\nThanks,`;
 const v=(x,ph)=>x?`<b class="v">${esc(x)}</b>`:`<span class="ph">${ph}</span>`;$('#pfrom').innerHTML=v(f,'your email');$('#pre').innerHTML=`Hi Kehinde,\n\nSomething's stuck: ${v(t,'[describe what is stuck]')}\nIt's used by: ${v(B.who,'[who uses it]')}\nTiming: ${v(B.when,'[when you need it]')}\n\nYou can reach me at ${v(f,'[your email]')}.\n\nThanks,`;$('#send').href='mailto:okehindetaofeeq@gmail.com?subject='+encodeURIComponent('Project enquiry')+'&body='+encodeURIComponent(body);return body}
$$('.opts').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const on=!b.classList.contains('on');[...g.children].forEach(x=>x.classList.remove('on'));if(on)b.classList.add('on');B[g.dataset.k]=on?b.textContent:'';draft()}));
['#stuck','#from'].forEach(s=>$(s).addEventListener('input',draft));draft();
$('#copy').addEventListener('click',async()=>{const m=$('#msg');try{await navigator.clipboard.writeText(draft());m.textContent='Copied. Paste it into any email.'}catch(e){const r=document.createRange();r.selectNodeContents($('#pre'));const s=getSelection();s.removeAllRanges();s.addRange(r);m.textContent='Selected. Press copy.'}setTimeout(()=>m.textContent='',2600)});
$('#form').addEventListener('submit',async e=>{e.preventDefault();const m=$('#msg'),btn=$('#sendnow'),t=$('#stuck').value.trim(),f=$('#from').value.trim();
 if(!t){m.textContent='Tell me what is stuck first.';$('#stuck').focus();return}
 if(!/^\S+@\S+\.\S+$/.test(f)){m.textContent='Add your email so I can reply.';$('#from').focus();return}
 $('#f-who').value=B.who;$('#f-when').value=B.when;btn.disabled=true;btn.textContent='Sending...';m.textContent='';
 try{const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData($('#form'))).toString()});if(!res.ok)throw new Error('x');
  btn.textContent='Sent';m.textContent='Got it. I reply within a few minutes.';$('#stuck').value='';draft()}
 catch(err){btn.disabled=false;btn.textContent='Send to Kehinde';m.textContent='Could not send from here. Use Open in my email app or Copy draft.'}
 setTimeout(()=>{btn.disabled=false;btn.textContent='Send to Kehinde'},6000)});
$('#send').addEventListener('click',()=>{$('#msg').textContent='Opening your email app. If nothing opens, use Copy draft.';setTimeout(()=>$('#msg').textContent='',3500)});
/* reveal on scroll */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.08});
$$('.rv').forEach(e=>rio.observe(e));
/* receipts count */
$('#cnt').dataset.to=Object.keys(P).length;
/* requirement demo */
(function(){const body=$('#dbody'),nx=$('#dnext'),rs=$('#dreset'),st=$('#dstep'),inp=$('#dq'),frm=$('#dform');let i=0;
 const DEF='Make course creation easier.';
 const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const up=t=>t.charAt(0).toUpperCase()+t.slice(1);
 function parse(raw){let t=raw.trim().replace(/[.!?]+$/,'')||DEF.replace(/\.$/,'');let q='',sub=t,m;
  if(m=t.match(/^(?:make|improve|enhance|fix|simplify|speed up)\s+(.+?)\s+(easier|better|faster|simpler|smoother|quicker|clearer)(?:\s+(?:for|to|in|on)\s+.+)?$/i)){sub=m[1];q=m[2].toLowerCase()}
  else if(m=t.match(/^(?:make|improve|enhance|fix|simplify|redesign|rework)\s+(.+)$/i)){sub=m[1];q='better'}
  else if(m=t.match(/^(?:add|build|create|implement|introduce|support)\s+(.+)$/i)){sub=m[1];q='add'}
  sub=sub.replace(/^(the|our|my|a|an)\s+/i,'');
  const who=(t.match(/\b(admin|customer|student|learner|teacher|driver|seller|vendor|guest|manager|patient|parent|shopper|member)s?\b/i)||[])[1];
  const actor=who?who.toLowerCase():'user';
  const goal={easier:'finish '+sub+' in fewer, clearer steps',simpler:'finish '+sub+' in fewer, clearer steps',smoother:'move through '+sub+' without getting stuck',faster:'get '+sub+' done without waiting',quicker:'get '+sub+' done without waiting',clearer:'understand '+sub+' at a glance',better:'get a clearer, more reliable '+sub,add:'use '+sub}[q]||('get '+sub+' done without help');
  const why={easier:'I can finish without asking for help',simpler:'I can finish without asking for help',smoother:'I do not drop off halfway',faster:'I spend less time waiting',quicker:'I spend less time waiting',clearer:'I can decide with confidence',better:'I trust the result',add:'I do not need a workaround'}[q]||'I can finish what I came to do';
  const crit=q==='faster'||q==='quicker'?['The time to complete '+sub+' is measured before and after, and the new time is lower.','Nothing is skipped to save time: every required step still happens.','It stays fast on a slow mobile connection.']:['When I start '+sub+', the first step is obvious without instructions.','I can edit or undo any choice before I confirm.',up(sub)+' works on mobile and desktop, and a failure shows a clear message.'];
  const ask=['Who exactly is this for: '+(who?'every '+actor:'which type of user')+'?',q==='add'?'What should happen first, and what is out of scope for now?':'What does "'+(q&&q!=='add'?q:'better')+'" mean here: fewer steps, less typing, or fewer errors?'];
  return{sub,actor,goal,why,crit,ask,title:up(goal)}}
 const words=t=>t.trim().split(/\s+/).filter(Boolean).length;
 function view(){const raw=inp.value.trim()||DEF,d=parse(raw);
  const a=`<p class="raw">"${esc(up(raw.replace(/[.!?]*$/,'')))}."</p><p class="dim">${words(raw)>14?'More detail, but still nothing a developer can build from or a tester can check.':"Vague. Nobody can build it, test it or say when it's done."}</p>`;
  const b=`<span class="tag add" style="width:fit-content">Requirement</span><p><b>As ${/^[aeiou]/.test(d.actor)?'an':'a'}</b> ${esc(d.actor)}, <b>I want</b> to ${esc(d.goal)}, <b>so that</b> ${esc(d.why)}.</p><ul>${d.crit.map(c=>'<li>'+esc(c)+'</li>').join('')}</ul><p class="dim"><b>Questions I would ask first:</b> ${d.ask.map(esc).join(' ')}</p>`;
  const c=`<div class="tk"><div class="tkh mono"><span>TKT-101 · Story</span><span class="st">Ready for sprint</span></div><b>${esc(d.title)}</b><div class="tkrow"><span>Requirement written</span><span>Acceptance criteria</span><span>Design attached</span><span>Estimated</span></div></div><p class="dim">Generated from your words, then checked by a person in real work.</p>`;
  return[a,b,c]}
 const L=['Clarify it','Make it a ticket'];
 function r(){const V=view();body.style.animation='none';body.offsetHeight;body.style.animation='';body.innerHTML=V[i];st.textContent=(i+1)+' / 3';nx.hidden=i===2;rs.hidden=i!==2;nx.textContent=L[i]||'';frm.hidden=i!==0}
 nx.addEventListener('click',()=>{i=Math.min(2,i+1);r()});rs.addEventListener('click',()=>{i=0;r()});
 frm.addEventListener('submit',e=>{e.preventDefault();if(i===0){i=1;r()}});
 inp.addEventListener('input',()=>{if(i===0)r()});
 frm.querySelectorAll('.dtry button').forEach(b=>b.addEventListener('click',()=>{inp.value=b.textContent;i=0;r();inp.focus({preventScroll:true})}));
 r()})();
