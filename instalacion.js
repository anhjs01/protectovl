(function(){
 "use strict";
 const overlay=document.getElementById("installOverlay");
 const openBtn=document.getElementById("installHelpBtn");
 if(!overlay||!openBtn)return;
 const closeBtn=document.getElementById("installClose");
 const laterBtn=document.getElementById("installLater");
 const doneBtn=document.getElementById("installDone");
 const ios=document.getElementById("installIOS");
 const android=document.getElementById("installAndroid");
 const intro=document.getElementById("installIntro");
 const tip=document.getElementById("installTip");
 const KEY="para_ti_guia_instalacion_v1";
 const ua=navigator.userAgent||"";
 const isIOS=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const isAndroid=/Android/i.test(ua);
 const standalone=window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
 function show(){
   overlay.classList.add("is-open");
   overlay.setAttribute("aria-hidden","false");
   document.body.style.overflow="hidden";
   closeBtn.focus({preventScroll:true});
 }
 function hide(){
   overlay.classList.remove("is-open");
   overlay.setAttribute("aria-hidden","true");
   document.body.style.overflow="";
   try{localStorage.setItem(KEY,"1")}catch(e){}
   openBtn.focus({preventScroll:true});
 }
 if(isIOS){ios.classList.add("is-recommended");android.classList.remove("is-recommended");intro.textContent="En iPhone, el acceso se crea desde Safari usando Compartir y «Agregar a pantalla de inicio».";tip.textContent="Importante: en iPhone debes abrir el enlace con Safari. Si lo abriste desde WhatsApp u otra aplicación, usa Compartir y elige Abrir en Safari."}
 else if(isAndroid){android.classList.add("is-recommended");ios.classList.remove("is-recommended");intro.textContent="En Android puedes instalar el calendario desde el menú de Chrome y abrirlo después desde el ícono morado.";tip.textContent="Si aparece «Instalar aplicación», usa esa opción. Si no, elige «Agregar a pantalla principal»."}
 else{intro.textContent="Puedes crear un acceso directo con su propio ícono morado. Elige las instrucciones de iPhone o Android según el teléfono donde abrirás este enlace.";tip.textContent="En iPhone usa Safari; en Android usa Chrome. La opción puede cambiar ligeramente según la versión del navegador."}
 openBtn.addEventListener("click",show);
 [closeBtn,laterBtn,doneBtn].forEach(b=>b.addEventListener("click",hide));
 overlay.addEventListener("click",e=>{if(e.target===overlay)hide()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&overlay.classList.contains("is-open"))hide()});
 let seen=false;try{seen=localStorage.getItem(KEY)==="1"}catch(e){}
 if(!seen&&!standalone){window.setTimeout(show,650)}
})();