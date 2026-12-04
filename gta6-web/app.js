(() => {
  "use strict";
  const data = window.LEONIDA_DATA;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const markerLayer = $("#regionMarkers");
  const results = $("#placeResults");
  const search = $("#placeSearch");
  const filter = $("#regionFilter");
  const selectedPanel = $("#mapSelected");
  const regionById = new Map(data.regions.map(region => [region.id, region]));
  let activeRegion = "vice-city";
  let activePlace = "";
  let mapZoom = 1;
  const mapSvg = $("#leonidaMap");
  function setZoom(next){mapZoom=Math.max(1,Math.min(2.4,next));const width=900/mapZoom,height=690/mapZoom;mapSvg.setAttribute("viewBox",((900-width)/2)+" "+((690-height)/2)+" "+width+" "+height);}
  $("#zoomIn").addEventListener("click",()=>setZoom(mapZoom*1.2));
  $("#zoomOut").addEventListener("click",()=>setZoom(mapZoom/1.2));
  $("#zoomReset").addEventListener("click",()=>setZoom(1));

  const safe = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  data.regions.forEach(region => {
    const option = document.createElement("option");
    option.value = region.id;
    option.textContent = region.name;
    filter.append(option);
    const group = document.createElementNS("http://www.w3.org/2000/svg","g");
    group.setAttribute("class","region-pin");
    group.setAttribute("data-region",region.id);
    group.setAttribute("tabindex","0");
    group.setAttribute("role","button");
    group.setAttribute("aria-label","Seleccionar "+region.name);
    const x = region.x * 9, y = region.y * 6.9;
    group.innerHTML = '<circle class="pin-halo" cx="'+x+'" cy="'+y+'" r="20"></circle><circle class="pin-core" cx="'+x+'" cy="'+y+'" r="8"></circle><text x="'+(x+14)+'" y="'+(y-12)+'">'+safe(region.name)+'</text>';
    group.addEventListener("click", () => { filter.value=region.id; selectRegion(region.id); });
    group.addEventListener("keydown", event => { if(event.key==="Enter" || event.key===" "){event.preventDefault();filter.value=region.id;selectRegion(region.id);} });
    markerLayer.append(group);
  });

  function selectRegion(id) {
    const region = regionById.get(id);
    if (!region) return;
    activeRegion = id;
    activePlace = "";
    markerLayer.querySelectorAll(".region-pin").forEach(pin => pin.classList.toggle("active",pin.dataset.region===id));
    $("#mapSideTitle").textContent = region.name;
    $("#mapSideIntro").textContent = region.description;
    renderPlaces();
    selectedPanel.innerHTML = '<span class="eyebrow">REGIÓN SELECCIONADA</span><h4>'+safe(region.name)+'</h4><p>'+safe(region.description)+'</p><a href="'+safe(region.official)+'" target="_blank" rel="noopener noreferrer">Abrir ficha oficial de Rockstar ↗</a>';
    document.querySelectorAll(".region-card").forEach(card=>card.classList.toggle("selected",card.dataset.region===id));
  }
  function selectPlace(place) {
    activePlace = place[0];
    const region = regionById.get(place[1]);
    selectedPanel.innerHTML = '<span class="eyebrow">LUGAR DEL CATÁLOGO</span><h4>'+safe(place[0])+'</h4><p>'+safe(place[2])+' · Referencia nominal incluida en el póster o material público de Leonida. La ficha no presupone que sea una actividad o interior.</p><a href="https://www.rockstargames.com/VI/media/artwork-wallpapers" target="_blank" rel="noopener noreferrer">Consultar mapa oficial ↗</a>';
    results.querySelectorAll(".place-item").forEach(item=>item.classList.toggle("active",item.dataset.place===activePlace));
    if(region && activeRegion!==region.id) {
      activeRegion=region.id;
      markerLayer.querySelectorAll(".region-pin").forEach(pin=>pin.classList.toggle("active",pin.dataset.region===activeRegion));
      $("#mapSideTitle").textContent=region.name;
      $("#mapSideIntro").textContent=region.description;
      document.querySelectorAll(".region-card").forEach(card=>card.classList.toggle("selected",card.dataset.region===activeRegion));
    }
  }
  function renderPlaces() {
    const query = search.value.trim().toLocaleLowerCase("es");
    const chosen = filter.value;
    const matches = data.places.filter(place => (chosen==="all" || place[1]===chosen) && (!query || (place[0]+" "+place[2]).toLocaleLowerCase("es").includes(query)));
    results.replaceChildren();
    if(!matches.length) {
      const empty=document.createElement("p");empty.className="empty-results";empty.textContent="No hay coincidencias. Prueba otro término o región.";results.append(empty);return;
    }
    const fragment=document.createDocumentFragment();
    matches.forEach(place=>{
      const button=document.createElement("button");button.type="button";button.className="place-item"+(activePlace===place[0]?" active":"");button.dataset.place=place[0];
      button.innerHTML='<span class="place-mark"></span><span>'+safe(place[0])+'</span><small>'+safe(place[2])+'</small>';
      button.addEventListener("click",()=>selectPlace(place));
      fragment.append(button);
    });
    results.append(fragment);
  }
  function renderRegionCards() {
    const target=$("#regionCards");
    data.regions.forEach((region,index)=>{
      const button=document.createElement("button");button.type="button";button.className="region-card"+(index===0?" selected":"");button.dataset.region=region.id;
      button.innerHTML='<span class="card-index">0'+(index+1)+' / '+safe(region.kind.toUpperCase())+'</span><span class="card-symbol">'+["▥","≈","♧","⌂","⚙","△"][index]+'</span><h3>'+safe(region.name)+'</h3><p>'+safe(region.description)+'</p><span class="card-more">VER REGIÓN ↗</span>';
      button.addEventListener("click",()=>{filter.value=region.id;selectRegion(region.id);$("#mapa").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});});
      target.append(button);
    });
  }
  search.addEventListener("input",renderPlaces);
  filter.addEventListener("change",()=>{activeRegion=filter.value==="all"?"vice-city":filter.value;selectRegion(activeRegion);if(filter.value==="all"){$("#mapSideTitle").textContent="Todas las regiones";$("#mapSideIntro").textContent="Mostrando el catálogo completo de nombres y referencias de Leonida.";}});
  const menuToggle=$("#menuToggle"),nav=$("#mainNav");
  menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");});
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
  const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...nav.querySelectorAll("a")];
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section));}
  renderRegionCards();
  selectRegion("vice-city");
})();