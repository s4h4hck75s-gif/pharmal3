(function(){
'use strict';
var D=window.SITE, $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return n.toLocaleString('fr-FR')};
var COLORS={'bacteriologie':'#0d9488','biochimie-clinique':'#d97706','chimie':'#7c3aed','virologie':'#e11d48','grossesse':'#db2777','hematologie':'#dc2626','immunologie':'#2563eb','mycologie':'#65a30d','parasitologie':'#ea580c','sante-publique':'#0891b2'};
var ICON={'bacteriologie':'B','biochimie-clinique':'Bc','chimie':'Ct','virologie':'V','grossesse':'G','hematologie':'H','immunologie':'I','mycologie':'M','parasitologie':'P','sante-publique':'Sp'};
var mkey=function(m){return m.app||'chimie'};
var DESC={'bacteriologie':'Cocci, entérobactéries, infections ORL, urinaires, digestives, IST, antibiogramme, résistances et tuberculose.','biochimie-clinique':'Équilibres acido-basique et hydro-électrolytique, bilans hépatique, pancréatique, inflammatoire, fer et phosphocalcique.','chimie':'Relations structure-activité, paramètres ADME, stéroïdes et découverte du médicament (fiches et QCM).','virologie':'Herpèsvirus (HSV, VZV, CMV, EBV), virus neurotropes, hépatites, VIH, HPV, arbovirus et virus respiratoires.','grossesse':'Physiologie, suivi biologique, contraception, IVG, PMA, pharmacologie, prévention, santé mentale et violences.','hematologie':'Cellules souches, anémies, leucémies, myélome, hémostase, anticoagulants, thérapeutiques et cas cliniques.','immunologie':'Déficits immunitaires, hypersensibilités, transfusion, lupus et polyarthrite rhumatoïde.','mycologie':'Candida, Malassezia, Cryptococcus, aspergilloses, pneumocystose, dermatophytes, techniques et antifongiques.','parasitologie':'Paludisme, toxoplasmose, leishmaniose, amibes, helminthes, filarioses, entomologie, myiases et ectoparasites.','sante-publique':'Organisation de la santé, prévention, évaluation des besoins et politiques publiques.'};
var STORE='pl3_prog',prog={};
try{prog=JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){}
var save=function(){try{localStorage.setItem(STORE,JSON.stringify(prog))}catch(e){}};
var STAT=['Vu','Revu','Maîtrisé','À revoir'],SC={'Vu':'#3b82f6','Revu':'#22c55e','Maîtrisé':'#8b5cf6','À revoir':'#ef4444'};

/* theme, nav */
$('#theme').addEventListener('click',function(){var t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('pl3_theme',t)}catch(e){}});
var burger=$('#burger'),links=$('#links');
burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#links a').forEach(function(a){a.addEventListener('click',function(){links.classList.remove('open');burger.setAttribute('aria-expanded',false)})});
$('#yr').textContent=new Date().getFullYear();
var nav=$('#nav'),bar=$('#scrollbar'),top=$('#toTop');
function onScroll(){var y=window.scrollY,h=document.documentElement.scrollHeight-innerHeight;nav.classList.toggle('scrolled',y>10);bar.style.width=(h>0?y/h*100:0)+'%';top.classList.toggle('show',y>700)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
top.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
var secs=['matieres','methode','ressources','faq','contact'].map(function(i){return document.getElementById(i)});
if('IntersectionObserver' in window){
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('#links a').forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
  secs.forEach(function(s){so.observe(s)});
  var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.12});
  $$('.reveal').forEach(function(el){ro.observe(el)});
}else{$$('.reveal').forEach(function(el){el.classList.add('in')})}

/* counters */
function count(el,to,dur){dur=dur||1400;var t0=null;function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=fmt(Math.round(to*e));if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st)}
var T=D.totals;
var hs=$('#heroStats');
[[T.courses,'cours'],[T.fc,'flashcards'],[T.qcm,'questions de QCM'],[D.mats.filter(function(m){return m.app}).length,'matières']].forEach(function(a){var d=document.createElement('div');d.innerHTML='<b data-to="'+a[0]+'">0</b><span>'+a[1]+'</span>';hs.appendChild(d)});
$('#fl1').dataset.to=T.fc;$('#fl2').dataset.to=T.qcm;
var band=$('#bandStats');
[[T.courses,'cours avec fiche et QCM'],[T.fc,'flashcards'],[T.trous,'textes à trous'],[T.qcm,'questions de QCM'],[T.qroc,'questions QROC'],[T.assoc,'exercices d’association']].forEach(function(a){var d=document.createElement('div');d.innerHTML='<b data-to="'+a[0]+'">0</b><span>'+a[1]+'</span>';band.appendChild(d)});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('[data-to]',e.target).forEach(function(b){count(b,+b.dataset.to)});cio.unobserve(e.target)}})},{threshold:.3});
[hs,band].forEach(function(el){cio.observe(el)});
/* floats: counter writes into inner b */
$$('.float').forEach(function(f){var b=$('b',f);new IntersectionObserver(function(es,o){if(es[0].isIntersecting){count(b,+b.dataset.to);o.disconnect()}},{threshold:.5}).observe(f)});
/* featured */
var I=D.infectio;
$('#featStats').innerHTML=[[I.modules,'cours'],[I.fc,'flashcards'],[I.qcm,'questions de QCM'],[I.qroc,'QROC']].map(function(a){return '<div><b>'+fmt(a[0])+'</b><span>'+a[1]+'</span></div>'}).join('');

/* matieres */
function mastered(list){return list.filter(function(c){return prog[c.f]==='Maîtrisé'}).length}
function renderMats(){
  $('#matGrid').innerHTML=D.mats.map(function(m){
    var k=mkey(m),c=COLORS[k],cs=D.courses.filter(function(x){return x.m===m.key}),mt=mastered(cs),s=m.stats;
    var meta=s?'<span><b>'+s.modules+'</b> cours</span><span><b>'+fmt(s.fc)+'</b> flashcards</span><span><b>'+fmt(s.qcm)+'</b> QCM</span>':'<span><b>'+m.n+'</b> cours</span><span>Fiches + QCM</span>';
    return '<article class="mat reveal in" style="--c:'+c+'"><div class="mat-ic">'+ICON[k]+'</div><h3>'+m.name+'</h3><p style="color:var(--muted);font-size:.93rem">'+DESC[k]+'</p><div class="mat-meta">'+meta+'</div><div><div class="mat-bar" title="'+mt+' / '+cs.length+' cours maîtrisés"><i style="width:'+(cs.length?mt/cs.length*100:0)+'%"></i></div><small style="color:var(--muted);font-size:.78rem">'+mt+' / '+cs.length+' maîtrisés</small></div><div class="mat-act">'+(m.app?'<a class="btn primary" href="apps/'+m.app+'.html" target="_blank" rel="noopener">Ouvrir l’app</a>':'')+'<button class="btn ghost" data-filter="'+m.key+'">Les cours</button></div></article>'}).join('');
  $$('[data-filter]').forEach(function(b){b.addEventListener('click',function(){setFilter(b.dataset.filter);document.getElementById('ressources').scrollIntoView({behavior:'smooth'})})});
}

/* features */
var FE=[
 {t:'Fiche complète',h:'Le cours entier, sans rien perdre',p:'Chaque cours est repris dans une fiche détaillée, avec les tableaux, les schémas et les éléments mis en avant dans les diapositives.',l:['Texte clair et structuré par parties','Figures et tableaux intégrés','Disponible aussi en PDF à imprimer'],d:'ic:doc'},
 {t:'Points clés',h:'Aller à l’essentiel',p:'Une synthèse des notions à retenir et des explications pour bien comprendre avant de mémoriser.',l:['Les idées centrales du cours','Explications pas à pas','Idéal avant un partiel'],d:'ic:bulb'},
 {t:'Apprendre par cœur',h:'Mémoriser dans le bon ordre',p:'Les listes, classifications et séquences à connaître par cœur sont séparées pour être travaillées activement.',l:['Listes et classifications','Séquences ordonnées','Révision répétée'],d:'ic:list'},
 {t:'Flashcards',h:'Retourne la carte, vérifie, recommence',p:'Des milliers de cartes question/réponse issues des cours pour une mémorisation active.',l:['Question d’un côté, réponse de l’autre','Cartes par cours ou toutes matières','Idéal pour réviser en petites sessions'],d:'flash'},
 {t:'Textes à trous',h:'Complète les mots essentiels',p:'Des extraits de cours dont les termes clés sont masqués : tu les retrouves et l’application corrige.',l:['Termes clés masqués','Correction immédiate','Entraîne la mémoire précise'],d:'cloze'},
 {t:'QCM & QROC',h:'Entraîne-toi comme à l’examen',p:'Des QCM à plusieurs propositions avec justification des erreurs, et des QROC à réponse courte.',l:['Plusieurs propositions vraies ou fausses','Justification de chaque erreur','Cas cliniques en PDF'],d:'qcm'},
 {t:'Associations',h:'Relie ce qui va ensemble',p:'Des exercices pour associer un terme à sa définition, un médicament à sa cible ou un virus à sa maladie.',l:['Notions à relier','Retour immédiat','Parfait pour les comparaisons'],d:'match'},
 {t:'Examens blancs',h:'Vérifie où tu en es',p:'Des modes de révision globaux, des examens blancs et des statistiques pour repérer les cours à retravailler.',l:['Examens blancs multi-cours','Statistiques de réussite','Révisions espacées'],d:'ic:chart'}
];
var IC={doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/>',bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'};
var tabs=$('#featTabs'),panel=$('#featPanel');
tabs.innerHTML=FE.map(function(f,i){return '<button class="tab" role="tab" aria-selected="'+(i===0)+'" data-i="'+i+'">'+f.t+'</button>'}).join('');
function demo(kind){
  if(kind.indexOf('ic:')===0)return '<div class="big-ic"><svg viewBox="0 0 24 24" width="72" height="72" fill="none" stroke="url(#ig)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs>'+IC[kind.slice(3)]+'</svg></div>';
  if(kind==='flash')return '<div><div class="flip" tabindex="0" role="button" aria-label="Retourner la carte"><div><div class="f">Quel est le temps de doublement du bacille tuberculeux ?</div><div class="bk">≈ 20 heures : culture lente (E. coli : 20 minutes).</div></div></div><span class="hint">Clique sur la carte pour la retourner</span></div>';
  if(kind==='cloze')return '<div class="cloze">Le bacille tuberculeux est un germe <input data-a="aérobie" aria-label="Réponse" placeholder="…"> strict, à paroi riche en acides <input data-a="mycoliques" aria-label="Réponse" placeholder="…">.<br><button class="btn small primary" id="clzChk" style="margin-top:10px">Vérifier</button><span class="hint">Réponses attendues : aérobie, mycoliques</span></div>';
  if(kind==='qcm')return '<div style="width:100%;text-align:left"><b style="display:block;margin-bottom:10px">La varicelle est contagieuse…</b><div class="demo-opts" id="mini"></div><span class="hint" id="miniFb" style="text-align:center"></span></div>';
  if(kind==='match')return '<div><div class="match" id="mt" style="grid-template-rows:repeat(4,auto);grid-auto-flow:column"></div><span class="hint">Relie chaque terme à sa cible ou sa définition</span></div>';
}
function bindDemo(kind){
  if(kind==='flash'){var f=$('.flip',panel);var t=function(){f.classList.toggle('on')};f.addEventListener('click',t);f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})}
  if(kind==='cloze'){$('#clzChk').addEventListener('click',function(){$$('.cloze input',panel).forEach(function(i){var ok=i.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')===i.dataset.a.normalize('NFD').replace(/[̀-ͯ]/g,'');i.classList.toggle('ok',ok);i.classList.toggle('bad',!ok)})})}
  if(kind==='qcm'){var o=[['dès l’éruption seulement',0],['48 à 72 h avant l’éruption et jusqu’à la cicatrisation',1],['uniquement pendant la fièvre',0]];var m=$('#mini');m.innerHTML=o.map(function(x,i){return '<button class="opt" data-i="'+i+'"><span class="k">'+'ABC'[i]+'</span>'+x[0]+'</button>'}).join('');$$('.opt',m).forEach(function(b){b.addEventListener('click',function(){var r=o[+b.dataset.i][1];$$('.opt',m).forEach(function(x){x.disabled=true;if(o[+x.dataset.i][1])x.classList.add('ok')});if(!r)b.classList.add('bad');$('#miniFb').textContent=r?'Exact : l’isolement est donc peu efficace.':'Pas tout à fait : la contagiosité débute avant l’éruption.'})})}
  if(kind==='match'){
    var L=[['Rifampicine','rpoB'],['Isoniazide','katG'],['Varicelle','Primo-infection'],['Zona','Réactivation']],R=L.map(function(x,i){return [x[1],i]});R.sort(function(a,b){return (a[0]<b[0])?-1:1});
    var mt=$('#mt');mt.innerHTML=L.map(function(x,i){return '<button data-s="l" data-i="'+i+'">'+x[0]+'</button>'}).join('')+R.map(function(x){return '<button data-s="r" data-i="'+x[1]+'">'+x[0]+'</button>'}).join('');
    var sel=null,done=0;
    $$('button',mt).forEach(function(b){b.addEventListener('click',function(){
      if(!sel||sel.dataset.s===b.dataset.s){if(sel)sel.classList.remove('sel');sel=b;b.classList.add('sel');return}
      if(sel.dataset.i===b.dataset.i){sel.classList.remove('sel');sel.classList.add('done');b.classList.add('done');done++;sel=null}
      else{var s=sel;s.classList.remove('sel');s.classList.add('shake');b.classList.add('shake');setTimeout(function(){s.classList.remove('shake');b.classList.remove('shake')},400);sel=null}
    })})}
}
function showTab(i){
  var f=FE[i];$$('.tab',tabs).forEach(function(t,j){t.setAttribute('aria-selected',j===i)});
  panel.innerHTML='<div><h3>'+f.h+'</h3><p>'+f.p+'</p><ul>'+f.l.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div class="tab-demo">'+demo(f.d)+'</div>';
  panel.style.animation='none';panel.offsetHeight;panel.style.animation='';bindDemo(f.d);
}
tabs.addEventListener('click',function(e){var b=e.target.closest('.tab');if(b)showTab(+b.dataset.i)});
showTab(0);

/* hero demo quiz */
var Q=[
 {tag:'Bactériologie · Tuberculose',q:'Quel est le traitement standard de la tuberculose sensible ?',o:['Isoniazide seule pendant 1 mois','2 mois d’isoniazide + rifampicine + pyrazinamide + éthambutol, puis 4 mois d’isoniazide + rifampicine','Rifampicine seule pendant 12 mois'],a:1,fb:'La monothérapie sélectionne les mutants résistants : on associe plusieurs antituberculeux (schéma de 6 mois).'},
 {tag:'Grossesse · Santé mentale',q:'Le baby blues survient entre le 2e et le 5e jour. Quand est son pic ?',o:['Le 3e jour','Le 10e jour','Au 6e mois'],a:0,fb:'Il disparaît spontanément en moins de 2 semaines et ne nécessite pas de traitement médicamenteux.'},
 {tag:'Virologie · VZV',q:'Le zona correspond à…',o:['La primo-infection par le VZV','La réactivation du VZV latent dans un ganglion sensitif','Une infection par le HSV-2'],a:1,fb:'La varicelle est la primo-infection ; le zona est la récurrence, localisée à un dermatome.'}
],qi=0;
function showQ(){var x=Q[qi];$('#demoTag').textContent=x.tag;$('#demoCount').textContent=(qi+1)+' / '+Q.length;$('#demoQ').textContent=x.q;$('#demoFb').textContent='';$('#demoNext').hidden=true;
  $('#demoOpts').innerHTML=x.o.map(function(t,i){return '<button class="opt" data-i="'+i+'"><span class="k">'+'ABC'[i]+'</span><span>'+t+'</span></button>'}).join('');
  $$('#demoOpts .opt').forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.i;$$('#demoOpts .opt').forEach(function(z){z.disabled=true;if(+z.dataset.i===x.a)z.classList.add('ok')});if(i!==x.a)b.classList.add('bad');$('#demoFb').textContent=(i===x.a?'Bonne réponse. ':'Pas tout à fait. ')+x.fb;$('#demoNext').hidden=false})})}
$('#demoNext').addEventListener('click',function(){qi=(qi+1)%Q.length;showQ()});showQ();

/* resources */
var filter='',query='',sfilter='';
var chips=$('#chips');
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function renderChips(){
  var all=D.courses.length;
  chips.innerHTML='<button class="fchip'+(filter===''?' on':'')+'" data-f="">Tout<small>'+all+'</small></button>'+D.mats.map(function(m){return '<button class="fchip'+(filter===m.key?' on':'')+'" data-f="'+m.key+'">'+m.name+'<small>'+m.n+'</small></button>'}).join('');
}
chips.addEventListener('click',function(e){var b=e.target.closest('.fchip');if(b)setFilter(b.dataset.f)});
function setFilter(f){filter=f;renderChips();renderRes()}
function mk(c){return COLORS[mkey(D.mats.filter(function(m){return m.key===c.m})[0])]}
function renderRes(){
  var list=D.courses.filter(function(c){
    if(filter&&c.m!==filter)return false;
    if(query&&norm(c.t+' '+c.mn).indexOf(norm(query))<0)return false;
    var s=prog[c.f]||'';
    if(sfilter==='none'&&s)return false;
    if(sfilter&&sfilter!=='none'&&s!==sfilter)return false;
    return true});
  $('#resCount').textContent=list.length+' cours affiché'+(list.length>1?'s':'');
  $('#resEmpty').hidden=list.length>0;
  $('#resList').innerHTML=list.map(function(c,i){
    var m=D.mats.filter(function(x){return x.key===c.m})[0],col=COLORS[mkey(m)],v=prog[c.f]||'';
    return '<div class="res" style="--c:'+col+';animation-delay:'+Math.min(i*25,400)+'ms"><div class="res-t"><small>'+c.mn+'</small><b>'+c.t+'</b></div><div class="res-links"><a class="lk" href="'+encodeURI(c.f)+'" target="_blank" rel="noopener">Fiche</a>'+(c.q?'<a class="lk" href="'+encodeURI(c.q)+'" target="_blank" rel="noopener">QCM</a>':'')+(c.c?'<a class="lk" href="'+encodeURI(c.c)+'" target="_blank" rel="noopener">Cas cliniques</a>':'')+(m.app?'<a class="lk app" href="apps/'+m.app+'.html" target="_blank" rel="noopener">Application</a>':'')+'</div><select class="status" data-f="'+c.f+'" data-v="'+v+'" aria-label="Avancement : '+c.t+'"><option value="">Avancement</option>'+STAT.map(function(s){return '<option'+(s===v?' selected':'')+'>'+s+'</option>'}).join('')+'</select></div>'}).join('');
}
$('#resList').addEventListener('change',function(e){var s=e.target.closest('.status');if(!s)return;if(s.value)prog[s.dataset.f]=s.value;else delete prog[s.dataset.f];s.dataset.v=s.value;save();updateProg();renderMats();if(sfilter)renderRes()});
$('#q').addEventListener('input',function(e){query=e.target.value.trim();renderRes()});
$('#statusFilter').addEventListener('change',function(e){sfilter=e.target.value;renderRes()});
function updateProg(){
  var n=D.courses.length,cnt={};STAT.forEach(function(s){cnt[s]=0});D.courses.forEach(function(c){var s=prog[c.f];if(s)cnt[s]++});
  var m=cnt['Maîtrisé'],pct=Math.round(m/n*100),C=326.7;
  $('#ringFg').style.strokeDashoffset=C*(1-m/n);$('#ringPct').textContent=pct+'%';
  var started=STAT.reduce(function(a,s){return a+cnt[s]},0);
  $('#progTxt').textContent=started?started+' cours suivis sur '+n+' · '+m+' maîtrisés.':'Aucun cours suivi pour l’instant : choisis un statut sur chaque cours pour suivre ta progression.';
  $('#legend').innerHTML=STAT.map(function(s){return '<span><i style="background:'+SC[s]+'"></i>'+s+' : '+cnt[s]+'</span>'}).join('');
}
$('#resetProg').addEventListener('click',function(){if(confirm('Réinitialiser tout ton avancement ?')){prog={};save();updateProg();renderMats();renderRes()}});

/* contact */
var form=$('#contactForm'),msg=$('#formMsg'),EMAIL='gevorg.gbr@gmail.com';
function gmail(f){return 'https://mail.google.com/mail/?view=cm&fs=1&to='+EMAIL+'&su='+encodeURIComponent('[PharmaL3] '+f.subject.value+' — '+f.name.value.trim())+'&body='+encodeURIComponent(f.message.value.trim()+'\n\n— '+f.name.value.trim()+' ('+f.email.value.trim()+')')}
function say(t,c){msg.className='form-msg show '+c;msg.innerHTML=t}
function fieldErr(el,t){var e=el.parentNode.querySelector('.err');if(e)e.textContent=t||'';el.classList.toggle('invalid',!!t)}
function validate(){var ok=true,f=form.elements;
  fieldErr(f.name,f.name.value.trim().length<2?'Indique ton nom.':'');if(f.name.value.trim().length<2)ok=false;
  var em=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim());fieldErr(f.email,em?'':'Email invalide.');if(!em)ok=false;
  var ml=f.message.value.trim().length>=10;fieldErr(f.message,ml?'':'Écris au moins 10 caractères.');if(!ml)ok=false;return ok}
$$('input,textarea',form).forEach(function(i){i.addEventListener('input',function(){if(i.classList.contains('invalid'))validate()})});
function mailto(f){return 'mailto:'+EMAIL+'?subject='+encodeURIComponent('[PharmaL3] '+f.subject.value+' — '+f.name.value.trim())+'&body='+encodeURIComponent(f.message.value.trim()+'\n\n— '+f.name.value.trim()+' ('+f.email.value.trim()+')')}
form.addEventListener('submit',function(e){
  e.preventDefault();var f=form.elements;if(f._honey.value)return;if(!validate()){say('Merci de corriger les champs en rouge.','warn');return}
  if(location.protocol==='file:'){var w=window.open(gmail(f),'_blank');say('Gmail s’ouvre dans un nouvel onglet avec ton message déjà rédigé : clique sur <b>Envoyer</b> là-bas. Si rien ne s’ouvre, <a href="'+gmail(f)+'" target="_blank" rel="noopener">clique ici pour ouvrir Gmail</a>, ou écris à '+EMAIL+'. <br><small>Une fois le site en ligne, l’envoi sera automatique.</small>','ok');return}
  var btn=$('#sendBtn'),lab=$('span',btn),old=lab.textContent;btn.disabled=true;lab.textContent='Envoi…';
  var ctrl=window.AbortController?new AbortController():null,to=setTimeout(function(){ctrl&&ctrl.abort()},12000);
  fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({name:f.name.value.trim(),email:f.email.value.trim(),subject:f.subject.value,message:f.message.value.trim(),_subject:'[PharmaL3] '+f.subject.value+' — '+f.name.value.trim(),_replyto:f.email.value.trim(),_template:'table',_captcha:'false'}),signal:ctrl&&ctrl.signal})
  .then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok||j.success==='false'||j.success===false)throw new Error(j.message||'err');return j})})
  .then(function(){say('Merci '+f.name.value.trim().split(' ')[0]+', ton message est bien parti. Je te réponds dès que possible.','ok');form.reset()})
  .catch(function(){say('L’envoi automatique n’a pas abouti. <a href="'+gmail(f)+'" target="_blank" rel="noopener">Ouvre Gmail avec ton message prérempli</a> (ou <a href="'+mailto(f)+'">ta messagerie</a>), ou écris à '+EMAIL+'.','warn')})
  .then(function(){clearTimeout(to);btn.disabled=false;lab.textContent=old});
});

D.mats.sort(function(a,b){return (a.app?0:1)-(b.app?0:1)});renderMats();renderChips();renderRes();updateProg();
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0){navigator.serviceWorker.register('sw.js').catch(function(){})}
})();
