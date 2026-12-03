const PAGES=['projects','about','experience','contact'],MAP={top:'',work:'projects',projects:'projects',about:'about',log:'experience',experience:'experience',brief:'contact',contact:'contact','work-back':'projects'};
function setNav(k){const cur=P[k]?'projects':PAGES.includes(k)?k:'';$$('.top [data-go]').forEach(a=>{if(a.classList.contains('cta')){a.classList.toggle('on',cur==='contact');return}a.classList.toggle('on',a.dataset.go===cur)});$('#menu').setAttribute('aria-expanded','false');$('#mnav').hidden=true}
function route(){const k=location.hash.slice(1),home=$('#home'),cs=$('#case');const pg=PAGES.includes(k)?k:'';PAGES.forEach(p=>{$('#pg-'+p).hidden=p!==pg});
 if(P[k]){home.hidden=true;cs.hidden=false;cs.innerHTML=renderCase(k);initAnim(cs);cs.querySelectorAll('.mess').forEach(initMess)}else{cs.hidden=true;home.hidden=!!pg;if(!pg){if(!S.vis&&W===0){seed();draw(0)}kick()}arrangeAll()}
 setNav(k);scrollTo(0,0);try{document.title=(P[k]?P[k].name+' · ':pg?pg[0].toUpperCase()+pg.slice(1)+' · ':'')+'Kehinde Oyekanmi Taofeeq'}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;const t=a.dataset.go;if(!(t in MAP))return;e.preventDefault();const h=MAP[t];if(location.hash.slice(1)===h){scrollTo({top:0,behavior:RM?'auto':'smooth'});return}if(h)location.hash=h;else{history.pushState(null,'',location.pathname+location.search);route()}});
$('#menu').addEventListener('click',()=>{const m=$('#mnav'),o=m.hidden;m.hidden=!o;$('#menu').setAttribute('aria-expanded',String(o))});
function onScroll(){}
let az;addEventListener('resize',()=>{clearTimeout(az);az=setTimeout(arrangeAll,150)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(arrangeAll);
addEventListener('hashchange',route);route();
