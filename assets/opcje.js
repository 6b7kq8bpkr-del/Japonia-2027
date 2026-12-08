/* Katalog opcji: wybór zapisuje się tylko na tym urządzeniu (localStorage). */
(function(){
  var cards=[].slice.call(document.querySelectorAll('.opt[data-id]')); if(!cards.length) return;
  var KEY='jp2027.opcje.v2', state={};
  try{ state=JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){}
  var LABEL={tak:'Bierzemy',moze:'Do rozważenia',nie:'Odpada'};
  function val(c){ return state[c.dataset.id]||c.dataset.def||'moze'; }
  function fmt(n){ return Math.round(n).toLocaleString('pl-PL'); }
  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(state)); }catch(e){} }
  function paint(){
    var sum=0,unknown=0,n={tak:0,moze:0,nie:0},slots={},now=[],later=[],ask=[];
    cards.forEach(function(c){
      var v=val(c); n[v]++; c.dataset.state=v;
      [].forEach.call(c.querySelectorAll('input[type=radio]'),function(r){ r.checked=(r.value===v); });
      if(v!=='tak') return;
      var cost=Number(c.dataset.cost||0); if(cost) sum+=cost; else if(c.dataset.cost==='') unknown++;
      if(c.dataset.slot){ (slots[c.dataset.slot]=slots[c.dataset.slot]||[]).push(c.dataset.name); }
      var item='<li><a href="#o-'+c.dataset.id+'">'+c.dataset.name+'</a><span>'+c.dataset.when+'</span></li>';
      if(c.dataset.book==='teraz') now.push(item); else if(c.dataset.book==='zapytanie') ask.push(item); else if(c.dataset.book==='okno') later.push(item);
    });
    var rate=Number(document.getElementById('optsum').dataset.rate);
    document.getElementById('opt-n').textContent=n.tak;
    document.getElementById('opt-m').textContent=n.moze;
    document.getElementById('opt-jpy').textContent=fmt(sum)+' JPY';
    document.getElementById('opt-pln').textContent='około '+fmt(Math.round(sum*rate/10)*10)+' zł'+(unknown?' + '+unknown+' bez znanej ceny':'');
    var conf=Object.keys(slots).filter(function(k){return slots[k].length>1;}).map(function(k){return '<li>'+slots[k].join(' i ')+' wypadają w tym samym czasie. Zostawcie jedno.</li>';});
    var box=document.getElementById('opt-conf'); box.hidden=!conf.length; box.querySelector('ul').innerHTML=conf.join('');
    function fill(id,arr){ var el=document.getElementById(id); el.hidden=!arr.length; el.querySelector('ul').innerHTML=arr.join(''); }
    fill('opt-now',now); fill('opt-ask',ask); fill('opt-later',later);
    document.getElementById('opt-empty').hidden=!!(now.length||ask.length||later.length);
  }
  document.addEventListener('change',function(e){
    var r=e.target; if(!r.matches||!r.matches('.opt input[type=radio]')) return;
    var c=r.closest('.opt'); state[c.dataset.id]=r.value; save(); paint();
  });
  var filt=document.getElementById('opt-filter');
  if(filt) filt.addEventListener('click',function(e){
    var b=e.target.closest('button[data-f]'); if(!b) return;
    [].forEach.call(filt.querySelectorAll('button'),function(x){ x.setAttribute('aria-pressed',x===b?'true':'false'); });
    var f=b.dataset.f;
    cards.forEach(function(c){ c.hidden=!(f==='all'||(f==='tak'||f==='moze'||f==='nie'?val(c)===f:c.dataset.kind===f)); });
    [].forEach.call(document.querySelectorAll('.optday'),function(s){ s.hidden=![].some.call(s.querySelectorAll('.opt'),function(c){return !c.hidden;}); });
  });
  var copy=document.getElementById('opt-copy');
  if(copy) copy.addEventListener('click',function(){
    var lines=['Japonia 2027: nasz wybór opcji',''];
    ['tak','moze','nie'].forEach(function(k){
      var l=cards.filter(function(c){return val(c)===k;}).map(function(c){return '- '+c.dataset.day+' '+c.dataset.name;});
      if(l.length){ lines.push(LABEL[k]+':'); lines=lines.concat(l); lines.push(''); }
    });
    var txt=lines.join('\n'), done=function(){ copy.textContent='Skopiowano'; setTimeout(function(){copy.textContent='Kopiuj wybór';},1800); };
    if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done,function(){ window.prompt('Skopiuj tekst:',txt); });
    else window.prompt('Skopiuj tekst:',txt);
  });
  var reset=document.getElementById('opt-reset');
  if(reset) reset.addEventListener('click',function(){ state={}; save(); paint(); });
  paint();
})();
