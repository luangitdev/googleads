/* Nutri Notes: consentimento de cookies (Google Consent Mode v2), evento de clique na oferta,
   repasse de sub1..sub5 e gclid para os botões da oferta e barra fixa. A página nunca redireciona sozinha. */
/* Microsoft Clarity: ID do projeto (Settings > Overview > Project ID). Vazio = Clarity desligado.
   Na UE o Clarity só é carregado depois que o visitante aceita os cookies no aviso.
   Sem aceite, nada do Clarity roda na página. */
var CLARITY_ID='zxpubryrqb';
function nnLoadClarity(){
  if(!CLARITY_ID||window.nnClarityOn)return;
  window.nnClarityOn=true;
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CLARITY_ID);
  window.clarity('consentv2',{ad_Storage:'granted',analytics_Storage:'granted'});
}
(function(){var v=null;try{v=localStorage.getItem('nn_consent')}catch(e){}if(v==='granted')nnLoadClarity();})();

/* Contador de visitas sem cookies: manda só "página aberta" e "toque na oferta", com o caminho da página
   e se a visita veio de anúncio (gclid ou sub1 na URL). Não manda IP, gclid, subs nem outro identificador.
   Vazio = contador desligado. Visitas de teste: abra a página com ?nn_teste=1 uma vez neste aparelho. */
var COUNTER_URL='https://script.google.com/macros/s/AKfycbxnJSVfNiCiQe4yz7d_zlalPV5JKryHcBOwKMPpJEGloZnvVHzFApoEnYZAsHaFo2GIsQ/exec';
(function(){
  if(!COUNTER_URL)return;
  var q=new URLSearchParams(location.search),test=false;
  try{if(q.get('nn_teste')==='1')localStorage.setItem('nn_teste','1');if(q.get('nn_teste')==='0')localStorage.removeItem('nn_teste');test=localStorage.getItem('nn_teste')==='1'}catch(e){}
  var ad=(q.get('gclid')||q.get('sub1'))?1:0;
  /* Envio sem cookies (credentials omit), para não depender das contas Google abertas no navegador de quem visita. */
  function send(ev){
    var body=JSON.stringify({e:ev,p:location.pathname,a:ad,t:test?1:0});
    try{if(window.fetch){fetch(COUNTER_URL,{method:'POST',body:body,mode:'no-cors',credentials:'omit',keepalive:true,cache:'no-store'})['catch'](function(){});return}}catch(e){}
    try{if(navigator.sendBeacon)navigator.sendBeacon(COUNTER_URL,body)}catch(e){}
  }
  send('v');
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[rel~="sponsored"]');if(a)send('c')},true);
})();

(function(){
  var lang=(document.documentElement.lang||'en').slice(0,2);
  var T={
    pl:{txt:'Używamy plików cookie Google Ads i Microsoft Clarity, aby mierzyć skuteczność reklam i sprawdzać, jak odwiedzający korzystają ze strony. Możesz je zaakceptować albo odrzucić. Szczegóły w ',link:'polityce prywatności',href:'/pl/polityka-prywatnosci/',yes:'Akceptuję',no:'Odrzucam'},
    en:{txt:'We use Google Ads and Microsoft Clarity cookies to measure our ads and see how visitors use the site. You can accept or reject them. Details in our ',link:'privacy policy',href:'/privacy/',yes:'Accept',no:'Reject'}
  }[lang]||null;
  if(!T)T={txt:'We use Google Ads and Microsoft Clarity cookies to measure our ads and see how visitors use the site. You can accept or reject them. Details in our ',link:'privacy policy',href:'/privacy/',yes:'Accept',no:'Reject'};
  var KEY='nn_consent';

  function apply(v){
    var s=v==='granted'?'granted':'denied';
    gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});
    if(s==='granted'){nnLoadClarity();}
    else if(window.clarity){
      try{window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});window.clarity('consent',false);}catch(e){}
    }
  }
  function close(b){if(b&&b.parentNode)b.parentNode.removeChild(b);document.body.classList.remove('consent-open')}
  function show(){
    if(document.getElementById('consent'))return;
    var b=document.createElement('div');b.className='consent';b.id='consent';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');
    var p=document.createElement('p');p.appendChild(document.createTextNode(T.txt));
    var a=document.createElement('a');a.href=T.href;a.textContent=T.link;p.appendChild(a);p.appendChild(document.createTextNode('.'));
    var r=document.createElement('div');r.className='row';
    var n=document.createElement('button');n.type='button';n.textContent=T.no;
    var y=document.createElement('button');y.type='button';y.className='primary';y.textContent=T.yes;
    n.onclick=function(){try{localStorage.setItem(KEY,'denied')}catch(e){}apply('denied');close(b)};
    y.onclick=function(){try{localStorage.setItem(KEY,'granted')}catch(e){}apply('granted');close(b)};
    r.appendChild(n);r.appendChild(y);b.appendChild(p);b.appendChild(r);document.body.appendChild(b);
    document.body.classList.add('consent-open');
  }
  window.nnCookieSettings=show;

  document.addEventListener('DOMContentLoaded',function(){
    var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
    if(!saved)show();

    /* sub1..sub5 e gclid da URL da página vão para os links da oferta */
    var q=new URLSearchParams(location.search),p=[];
    function nnSub(v){/* sub1..sub5 sem espaço nem acento (ex.: "mellow zen gdzie kupić" vira "mellow-zen-gdzie-kupic"); um valor só com letras, números, - e _ (como o gclid) passa idêntico */if(/^[A-Za-z0-9_-]+$/.test(v))return v;var m={'ł':'l','Ł':'L','ß':'ss','æ':'ae','Æ':'AE','œ':'oe','Œ':'OE','ø':'o','Ø':'O','đ':'d','Đ':'D','ı':'i','ñ':'n','Ñ':'N'};v=v.replace(/[łŁßæÆœŒøØđĐıñÑ]/g,function(c){return m[c]});if(v.normalize)v=v.normalize('NFD').replace(/[\u0300-\u036f]/g,'');return v.replace(/[^A-Za-z0-9_-]+/g,'-').replace(/-{2,}/g,'-').replace(/^-+|-+$/g,'').slice(0,100)}
    ['sub1','sub2','sub3','sub4','sub5','gclid'].forEach(function(k){var v=q.get(k);if(v&&k!=='gclid')v=nnSub(v);if(v)p.push([k,v])});
    if(p.length){
      document.querySelectorAll('a[rel~="sponsored"]').forEach(function(a){
        try{var u=new URL(a.href);p.forEach(function(kv){u.searchParams.set(kv[0],kv[1])});a.href=u.toString()}catch(e){}
      });
    }

    /* barra fixa: aparece depois do topo e some no CTA final */
    var st=document.getElementById('sticky'),hero=document.querySelector('.hero'),fin=document.querySelector('.final');
    if(st&&hero&&fin&&'IntersectionObserver' in window){
      var heroOut=false,finIn=false;
      var upd=function(){var on=heroOut&&!finIn;st.classList.toggle('on',on);st.setAttribute('aria-hidden',on?'false':'true');st.querySelector('a').tabIndex=on?0:-1};
      new IntersectionObserver(function(e){heroOut=!e[0].isIntersecting;upd()}).observe(hero);
      new IntersectionObserver(function(e){finIn=e[0].isIntersecting;upd()}).observe(fin);
    }
  });

  /* evento "clique_oferta" ao clicar num botão da oferta; não atrasa a navegação */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[rel~="sponsored"]');
    if(a){try{gtag('event','clique_oferta',{transport_type:'beacon',link_url:a.href.split('?')[0]})}catch(err){}}
  },true);
})();

/* Botão de tema: claro por padrão; guarda só a escolha (nn_theme) quando a pessoa toca no botão. */
(function(){
  var pl=(document.documentElement.lang||'').slice(0,2)==='pl';
  function dark(){return document.documentElement.getAttribute('data-theme')==='dark'}
  function paint(){
    var d=dark(),lab=pl?(d?'Włącz jasny motyw':'Włącz ciemny motyw'):(d?'Switch to light theme':'Switch to dark theme');
    document.querySelectorAll('[data-theme-btn]').forEach(function(b){b.setAttribute('aria-pressed',d?'true':'false');b.setAttribute('aria-label',lab);b.title=lab;var s=b.querySelector('span');if(s)s.textContent=d?'☀':'☾'});
  }
  function init(){
    paint();
    document.querySelectorAll('[data-theme-btn]').forEach(function(b){b.addEventListener('click',function(){
      var d=!dark();
      if(d)document.documentElement.setAttribute('data-theme','dark');else document.documentElement.removeAttribute('data-theme');
      try{localStorage.setItem('nn_theme',d?'dark':'light')}catch(e){}
      paint();
    })});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
