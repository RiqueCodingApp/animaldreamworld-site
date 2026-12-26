(function(){
 // Au défilement : la barre prend un fin trait, et les cartes s'ouvrent en éventail.
 var haut=document.querySelector('.haut'),ev=document.querySelector('.eventail'),att=0,calme=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function borne(v,a,b){return v<a?a:v>b?b:v}
 function dessine(){att=0;haut.classList.toggle('colle',scrollY>8);
  if(!ev)return;if(calme){ev.style.setProperty('--k',1);return}
  var H=innerHeight,r=ev.getBoundingClientRect(),x=borne(1-(r.top-H*.12)/(H*.62),0,1);
  if(r.bottom>-80)ev.style.setProperty('--k',(x*x*(3-2*x)).toFixed(4));}
 function demande(){if(!att)att=requestAnimationFrame(dessine)}
 addEventListener('scroll',demande,{passive:true});addEventListener('resize',demande);dessine();
})();
