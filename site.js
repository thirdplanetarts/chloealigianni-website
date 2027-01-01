// Views and behaviour. All texts live in content.js.
{
const $=i=>document.getElementById(i),E=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const {projects:P,cats:CATS,about,statement,press,dims,order}=SITE;
const UI={projects:['projects','έργα'],about:['about','σχετικά'],press:['news / press','νέα / τύπος'],contact:['contact','επικοινωνία'],all:['all','όλα'],
name:['Chloe Aligianni','Χλόη Αλιγιάννη'],line:['Choreographer, movement director and interdisciplinary artist','Χορογράφος, κινησιολόγος και διακαλλιτεχνική δημιουργός'],
hProj:['Projects','Έργα'],hAbout:['About','Σχετικά'],hPress:['News and press','Νέα και τύπος'],hContact:['Contact','Επικοινωνία'],
credits:['Credits','Συντελεστές'],back:['All projects','Όλα τα έργα'],prev:['Previous','Προηγούμενο'],next:['Next','Επόμενο'],open:['Open image','Άνοιγμα εικόνας'],
sound:['Rhythm samples','Δείγματα ρυθμών'],col:['For collaborations and general enquiries','Για συνεργασίες και γενικές πληροφορίες'],company:['Performing arts company','Εταιρεία παραστατικών τεχνών'],follow:['Follow','Ακολουθήστε'],
pause:['Pause video','Παύση βίντεο'],play:['Play video','Αναπαραγωγή βίντεο'],read:['Read more','Διαβάστε περισσότερα'],portrait:['Photo by Valeria Isaeva','Φωτογραφία: Βαλέρια Ισάεβα'],photo:['Photo by Eleni Papaioannou','Φωτογραφία: Ελένη Παπαϊωάννου']};
let L=0;try{L=sessionStorage.getItem('lang')=='el'?1:0}catch(e){}
const t=k=>E(UI[k][L]),ROOT=document.documentElement.dataset.root,PAGE=document.documentElement.dataset.page;
const U=k=>ROOT+(k=='home'?'':k+'/'),mem=(k,v)=>{try{return v==null?sessionStorage.getItem(k):sessionStorage.setItem(k,v)}catch(e){}};
const img=(id,dir='full',alt='',cls='')=>{id=id.replace('@',L?'el':'en');const d=dir=='thumb'?[1,1]:dims[id]||[4,3];return `<img src="${ROOT}img/${dir}/${id}.webp" width="${d[0]}" height="${d[1]}" alt="${E(alt)}" class="${cls}" data-i="${id}" loading="lazy" decoding="async">`};
// what a video link plays on the page
const player=u=>{let m;if(m=u.match(/youtube\.com\/watch\?v=([\w-]+)/))return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="Video"></iframe>`;
  if(m=u.match(/vimeo\.com\/(\d+)/))return `<iframe src="https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Video"></iframe>`;
  return `<video src="${E(u)}" controls autoplay playsinline></video>`};
const ext='target="_blank" rel="noopener"',cat=id=>CATS.find(c=>c[0]==id);
const inCat=(p,c)=>p.tags.some(g=>g[2]==c);
let list=P;
function head(v){
  const pr=v=='projects'||cat(v)||P.some(p=>p.id==v);
  $('top').innerHTML=`<a class="name" href="${U('home')}">${t('name')}</a><nav aria-label="Main"><div class="has"><a href="${U('projects')}" ${pr?'aria-current="true"':''}>${t('projects')}</a><div class="menu"><a href="${U('projects')}">${t('all')}</a>${CATS.map(c=>`<a href="${U(c[0])}">${E(c[1+L])}</a>`).join('')}</div></div>${['about','press','contact'].map(k=>`<a href="${U(k)}" ${v==k?'aria-current="true"':''}>${t(k)}</a>`).join('')}</nav><div class="lang"><button data-l="0" lang="en" aria-label="English" aria-pressed="${!L}">EN</button><button data-l="1" lang="el" aria-label="Ελληνικά" aria-pressed="${!!L}">ΕΛ</button></div>`;
  $('foot').innerHTML=`<span>${t('name')}</span><a href="mailto:c.aligianni@gmail.com">c.aligianni@gmail.com</a><a href="https://www.instagram.com/chloealigianni_dance/" ${ext}>Instagram</a><a href="https://www.thirdplanetarts.com" ${ext}>Third Planet</a>`;
}
const home=()=>`<div class="hero"><video id="v" src="${ROOT}home.mp4" muted loop autoplay playsinline></video><div class="in"><h1>${t('name')}</h1><p>${t('line')}</p><div class="disc">${CATS.map(c=>`<a href="${U(c[0])}">${E(c[1+L])}</a>`).join('')}</div></div><button class="pause" id="pz" aria-label="${t('pause')}"><svg viewBox="0 0 14 14"><path d="M2 1h3v12H2zM9 1h3v12H9z"/></svg></button></div>`;
const tile=p=>`<a class="tile" href="${U(p.id)}"><div class="pic">${img(p.tile,'cover').replace('<img ',`<img style="object-position:${p.pos}" `)}<p>${E(p.s[L])}</p></div><h2>${E(p.t[L])}</h2><span>${E(p.y[L])}</span><span>${p.tags.map(g=>E(g[L])).join(', ')}</span><span class="sh">${E(p.s[L])}</span></a>`;
function projects(c){mem('cat',c||'');list=c?P.filter(p=>inCat(p,c)):P;const o=order[c];if(o){const n=p=>{const i=o.indexOf(p.id);return i<0?99:i};list=[...list].sort((a,b)=>n(a)-n(b))}
  return `<div class="page"><h1>${c?E(cat(c)[1+L].replace(/^./,x=>x.toUpperCase())):t('hProj')}</h1><div class="filt"><a href="${U('projects')}" ${c?'':'aria-current="true"'}>${t('all')}</a>${CATS.map(k=>`<a href="${U(k[0])}" ${c==k[0]?'aria-current="true"':''}>${E(k[1+L])}</a>`).join('')}</div><div class="grid">${list.map(tile).join('')}</div></div>`}
const text=b=>b.map(x=>x.startsWith('## ')?`<h3>${E(x.slice(3))}</h3>`:`<p>${E(x)}</p>`).join('');
function project(p){if(!list.includes(p))list=P;const n=list.indexOf(p),a=list[(n-1+list.length)%list.length],b=list[(n+1)%list.length],d=dims[p.main],fit=d[1]>d[0]*1.02||d[0]<800;
  return `<div class="page"><a class="back" href="${U('projects')}">← ${t('back')}</a><div class="proj"><div><button class="mainpic ${fit?'fit':''}" data-g="0" aria-label="${t('open')}">${img(p.main,'full',p.t[L]).replace(' loading="lazy"','')}</button>${p.gal.length>1?`<div class="th">${p.gal.map((g,i)=>i?`<button data-g="${i}" aria-label="${t('open')} ${i+1}">${img(g,'thumb')}</button>`:'').join('')}</div>`:''}</div>
<div><h1>${E(p.t[L])}</h1><div class="meta"><div>${E(p.y[L])}</div><div>${p.tags.map(g=>`<a href="${U(g[2])}">${E(g[L])}</a>`).join(', ')}</div></div>
${p.vids.length?`<div class="vid ${p.vids.length==1||p.vids.some(v=>v[4])?'one':''}" style="margin:0 0 26px">${p.vids.map(v=>`<a href="${E(/^https?:/.test(v[2])?v[2]:ROOT+v[2])}" data-v ${ext}><div class="fr ${v[4]||''}">${img(v[3])}</div>${E(v[L])}</a>`).join('')}</div>`:''}
<div class="txt">${text(p.body[L])}</div>
${p.stk.length?`<div class="stk">${p.stk.map(s=>img(s)).join('')}</div>`:''}${p.sub.length?`<div class="snd"><span>${t('sound')}</span>${p.sub.map(s=>`<a href="${E(s[1])}" ${ext}>${E(s[0])}</a>`).join('')}</div>`:''}
${p.links.length?`<div class="lk">${p.links.map(l=>`<a href="${E(l[2])}" ${ext}>${E(l[L])}</a>`).join('')}</div>`:''}</div></div>
<div class="cr"><h2>${t('credits')}</h2><dl>${p.cr.map(c=>`<div><dt>${E(c[L])}</dt><dd>${E(c[2+L])}</dd></div>`).join('')}</dl>${p.logos.length?`<div class="lg">${p.logos.map(g=>{const q=dims[g.replace('@',L?'el':'en')];return img(g,'full','',q[0]/q[1]<1.9?'sq':'')}).join('')}</div>`:''}</div>
<div class="nx"><a href="${U(a.id)}">← ${E(a.t[L])}</a><a href="${U(b.id)}" style="text-align:right">${E(b.t[L])} →</a></div></div>`}
const aboutV=()=>`<div class="page" style="padding-bottom:0"><h1 style="margin-bottom:24px">${t('hAbout')}</h1><figure>${img('bio','full',UI.name[L],'wide')}<figcaption>${t('portrait')}</figcaption></figure><div class="about"><div class="txt">${text(about[L])}</div><figure>${img('8bfe9446','full')}<figcaption>${t('photo')}</figcaption></figure></div><div class="st"><p>${E(statement[L])}</p></div></div>`;
const pressV=()=>`<div class="page"><h1>${t('hPress')}</h1><ul class="news">${press.map(x=>`<li>${x[6]?img(x[6],'full'):'<span class="no"></span>'}<div>${x[L]?`<p class="d">${E(x[L])}</p>`:''}<h2>${E(Array.isArray(x[2])?x[2][L]:x[2])}</h2><p>${E(x[3+L])}</p>${x[5]?`<p><a href="${E(x[5])}" ${ext}>${t('read')}</a></p>`:''}</div></li>`).join('')}</ul></div>`;
const so=a=>`<ul>${a.map(x=>`<li><a href="${x[1]}" ${ext}>${x[0]}</a></li>`).join('')}</ul>`;
const contactV=()=>`<div class="con">${img('contact','full',UI.name[L])}<div><h1>${t('hContact')}</h1><h2>${t('name')}</h2><p>${t('col')}</p><a class="mail" href="mailto:c.aligianni@gmail.com">c.aligianni@gmail.com</a>${so([['Instagram','https://www.instagram.com/chloealigianni_dance/'],['Facebook','https://www.facebook.com/chloe.aligianni/'],['LinkedIn','https://www.linkedin.com/in/chloe-aligianni-37259b141']])}<h2>Third Planet</h2><p>${t('company')}</p><a class="mail" href="mailto:thirdplanetarts@gmail.com">thirdplanetarts@gmail.com</a>${so([['Website','https://www.thirdplanetarts.com'],['Instagram','https://www.instagram.com/third_planet_co/'],['Facebook','https://www.facebook.com/thirdplanetarts'],['YouTube','https://www.youtube.com/@thirdplanetperformingarts']]).replace('Website',L?'Ιστοσελίδα':'Website')}<p class="pc">${t('portrait')}</p></div></div>`;
let cur=null;
function show(keep){
  const v=PAGE,y=scrollY;cur=P.find(p=>p.id==v);if(cur&&cat(mem('cat')))projects(mem('cat'));
  const h=cur?project(cur):v=='projects'?projects():cat(v)?projects(v):v=='about'?aboutV():v=='press'?pressV():v=='contact'?contactV():home();
  document.documentElement.lang=L?'el':'en';document.body.className=/class="hero"/.test(h)?'home':'';head(v);$('main').innerHTML=h;const T=cur?cur.t[L]:cat(v)?cat(v)[1+L]:{projects:UI.hProj,about:UI.hAbout,press:UI.hPress,contact:UI.hContact}[v]?.[L];document.title=T?T+' | '+UI.name[L]:L?'Χλόη Αλιγιάννη | Χορογράφος':'Chloe Aligianni | Χλόη Αλιγιάννη | Choreographer and interdisciplinary artist, Athens';
  if(keep)scrollTo(0,y);const vd=$('v');if(vd){vd.muted=true;if(matchMedia('(prefers-reduced-motion:reduce)').matches)vd.pause();else vd.play().catch(()=>{})}
}
const go=d=>{const r=$('rail');r.scrollTo({left:(Math.round(r.scrollLeft/r.clientWidth)+d)*r.clientWidth,behavior:'smooth'})};
$('rail').addEventListener('scroll',()=>{const r=$('rail');$('ct').textContent=Math.round(r.scrollLeft/r.clientWidth)+1+' / '+r.children.length});
$('rail').addEventListener('click',e=>{if(e.target.tagName!='IMG')$('lb').close()});
addEventListener('keydown',e=>{if($('lb').open&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();go(e.key=='ArrowLeft'?-1:1)}});
document.addEventListener('click',e=>{
  const l=e.target.closest('[data-l]'),g=e.target.closest('[data-g]'),b=e.target.closest('[data-lb]');
  if(l){L=+l.dataset.l;try{sessionStorage.setItem('lang',L?'el':'en')}catch(_){}show(true);document.querySelector(`[data-l="${L}"]`).focus()}
  if(g&&cur){const r=$('rail');r.innerHTML=cur.gal.map(x=>`<div>${img(x,'full',cur.t[L])}</div>`).join('');$('lb').showModal();r.scrollLeft=g.dataset.g*r.clientWidth;$('ct').textContent=+g.dataset.g+1+' / '+cur.gal.length;document.querySelectorAll('.lb.p,.lb.n').forEach(x=>x.hidden=cur.gal.length<2)}
  const w=e.target.closest('[data-v]');if(w&&!e.ctrlKey&&!e.metaKey){e.preventDefault();const d=document.createElement('div'),u=w.getAttribute('href');d.innerHTML=w.innerHTML;d.firstChild.innerHTML=player(u);d.firstChild.classList.add('on');w.replaceWith(d)}
  if(b){b.dataset.lb=='x'?$('lb').close():go(+b.dataset.lb)}
  if(e.target.closest('#pz')){const v=$('v'),p=v.paused;p?v.play():v.pause();$('pz').innerHTML=`<svg viewBox="0 0 14 14"><path d="${p?'M2 1h3v12H2zM9 1h3v12H9z':'M3 1l10 6-10 6z'}"/></svg>`;$('pz').setAttribute('aria-label',UI[p?'pause':'play'][L])}
});
show();
}
