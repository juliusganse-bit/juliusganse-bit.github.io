// ===== RÉGLAGES PUBLICITÉS : seul fichier à modifier =====
const PUBS={
  adsense:{actif:false,                 // passe à true quand AdSense a validé ton site
    client:'ca-pub-XXXXXXXXXXXXXXXX',   // ton identifiant éditeur
    slots:{milieu:'0000000000',bas:'0000000000'}}, // numéros des blocs d’annonces créés dans AdSense
  adsterra:{actif:false}                // passe à true après avoir collé ton code dans pubs/adsterra-300x250.html
};
document.addEventListener('DOMContentLoaded',()=>{
  if(PUBS.adsense.actif){
    const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
    s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+PUBS.adsense.client;
    document.head.appendChild(s);
    document.querySelectorAll('.ad[data-ad="adsense"]').forEach(d=>{
      d.innerHTML='<small>Publicité</small><ins class="adsbygoogle" style="display:block" data-ad-client="'+PUBS.adsense.client+'" data-ad-slot="'+PUBS.adsense.slots[d.dataset.slot]+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      (window.adsbygoogle=window.adsbygoogle||[]).push({});
    });
  }
  if(PUBS.adsterra.actif)document.querySelectorAll('.ad[data-ad="adsterra"]').forEach(d=>{
    d.innerHTML='<small>Publicité</small><iframe src="pubs/adsterra-300x250.html" width="300" height="250" style="border:0;max-width:100%" title="Publicité" loading="lazy"></iframe>';
  });
});
