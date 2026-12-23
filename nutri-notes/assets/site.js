/* Nutri Notes: consentimento de cookies (Google Consent Mode v2), evento de clique na oferta,
   repasse de sub1..sub5 e gclid para os botões da oferta e barra fixa. A página nunca redireciona sozinha. */
/* Google Analytics 4: coloque aqui o ID de medição (G-XXXXXXXXXX). Vazio = GA4 desligado.
   Usa o mesmo gtag e o mesmo consentimento do Google Ads: sem cookies antes do aceite. */
var GA4_ID='';
if(GA4_ID&&typeof gtag==='function'){gtag('config',GA4_ID);}

(function(){
  var lang=(document.documentElement.lang||'en').slice(0,2);
  var T={
    pl:{txt:'Używamy plików cookie Google Ads i Google Analytics, aby mierzyć skuteczność reklam i liczyć odwiedziny. Możesz je zaakceptować albo odrzucić. Szczegóły w ',link:'polityce prywatności',href:'/pl/polityka-prywatnosci/',yes:'Akceptuję',no:'Odrzucam'},
    en:{txt:'We use Google Ads and Google Analytics cookies to measure our ads and count visits. You can accept or reject them. Details in our ',link:'privacy policy',href:'/privacy/',yes:'Accept',no:'Reject'}
  }[lang]||null;
  if(!T)T={txt:'We use Google Ads and Google Analytics cookies to measure our ads and count visits. You can accept or reject them. Details in our ',link:'privacy policy',href:'/privacy/',yes:'Accept',no:'Reject'};
  var KEY='nn_consent';

  function apply(v){
    var s=v==='granted'?'granted':'denied';
    gtag('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s});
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
    ['sub1','sub2','sub3','sub4','sub5','gclid'].forEach(function(k){var v=q.get(k);if(v)p.push([k,v])});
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
