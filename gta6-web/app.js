const regions = {
  "vice-city": {name:"Vice City",type:"CIUDAD PRINCIPAL",icon:"⌁",number:"01 / 06",description:"La emblemática metrópolis costera vuelve como uno de los grandes escenarios de Leonida. Rockstar la describe como una ciudad que conserva su fama de sol y diversión.",category:"Ciudad"},
  "keys": {name:"Leonida Keys",type:"ISLAS TROPICALES",icon:"≈",number:"02 / 06",description:"Una región insular de Leonida. Su nombre y presencia forman parte de las localizaciones presentadas oficialmente.",category:"Archipiélago"},
  "grassrivers": {name:"Grassrivers",type:"HUMEDALES",icon:"♧",number:"03 / 06",description:"Una región de paisajes naturales y humedales que amplía el mundo más allá del entorno urbano de Vice City.",category:"Región natural"},
  "port-gellhorn": {name:"Port Gellhorn",type:"LOCALIDAD COSTERA",icon:"⌂",number:"04 / 06",description:"Una de las localidades nombradas por Rockstar dentro del estado ficticio de Leonida.",category:"Localidad"},
  "ambrosia": {name:"Ambrosia",type:"REGIÓN INDUSTRIAL",icon:"⚙",number:"05 / 06",description:"Una región identificada oficialmente en los materiales de presentación de Leonida. Esta guía evita atribuirle detalles no confirmados.",category:"Región"},
  "mount-kalaga": {name:"Mount Kalaga",type:"PAISAJE NATURAL",icon:"△",number:"06 / 06",description:"Una de las seis regiones anunciadas oficialmente. Su nombre alude a un entorno montañoso, sin que este esquema indique su ubicación real.",category:"Región natural"}
};
const detail = document.getElementById("regionDetail");
const mapRegions = [...document.querySelectorAll(".map-region")];
const cards = [...document.querySelectorAll(".region-card")];
function selectRegion(id){
  const item = regions[id];
  if(!item) return;
  mapRegions.forEach(el=>el.classList.toggle("active",el.dataset.region===id));
  cards.forEach(el=>el.classList.toggle("selected",el.dataset.region===id));
  detail.innerHTML = `<div class="detail-number">REGIÓN DESTACADA <span>${item.number}</span></div><div class="detail-icon">${item.icon}</div><div class="eyebrow">${item.type}</div><h3>${item.name}</h3><p>${item.description}</p><div class="detail-meta"><span>TIPO</span><b>${item.category}</b></div><div class="detail-meta"><span>ESTADO</span><b><i class="confirmed-dot"></i> Nombre confirmado oficialmente</b></div><a class="detail-source" href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer">Consultar fuente oficial ↗</a>`;
}
mapRegions.forEach(el=>{
  el.addEventListener("click",()=>selectRegion(el.dataset.region));
  el.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();selectRegion(el.dataset.region)}});
});
cards.forEach(el=>el.addEventListener("click",()=>{selectRegion(el.dataset.region);document.getElementById("mapa").scrollIntoView({behavior:"smooth",block:"center"})}));
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
const sections=[...document.querySelectorAll("main section[id]")];
const navLinks=[...nav.querySelectorAll("a")];
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
      }
    });
  },{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section=>observer.observe(section));
}
