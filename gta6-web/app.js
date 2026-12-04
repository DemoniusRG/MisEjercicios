(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const DATA_URL = "https://raw.githubusercontent.com/rolux/gtadb.org/c47b7afd83b5578cfd4a8ecda4cb38684eeab658/map/data/6/landmarks.json";
  const TILE_URL = "https://raw.githubusercontent.com/rolux/gtadb.org/c47b7afd83b5578cfd4a8ecda4cb38684eeab658/maps/tiles/6/day/{z}/{z},{y},{x}.jpg";
  const SOURCE_COMMIT = "c47b7afd83b5578cfd4a8ecda4cb38684eeab658";
  const MAP_BOUNDS = [[-10240, -12032], [12032, 5120]];
  const regions = window.LEONIDA_REGIONS || [];
  const CATEGORY_TAGS = new Set([
    "enterable","residential","retail","transportation","natural","industrial","hotel","leisure",
    "government","events","utilities","landmark","public","restaurant","office","service",
    "bus","gas","food","clothes","supermarket","hair","train","bar","marina","airport","guns",
    "sculpture","metromover","fence","shoes","vendor","modshop","electronics","tennis","metro",
    "curiosity","safehouse","racetrack","police","tattoos","hospital","pay'n'spray","liquor",
    "jewels","stripclub","nightclub","fastfood","gym","agriculture","ice","bank","drinks","blimp",
    "carwash","airbase","ferriswheel","golf","bikeshop","clothing","volleyball","pharmacy",
    "church","garage","diamonds","recreation","point-of-interest"
  ]);
  const CATEGORY_PRIORITY = ["restaurant","hotel","retail","transportation","industrial","natural","leisure","government","utilities","landmark","public","office","service","residential","enterable"];
  const regionFilter = $("#regionFilter");
  const categoryFilter = $("#categoryFilter");
  const search = $("#placeSearch");
  const results = $("#placeResults");
  const selectedPanel = $("#mapSelected");
  const loading = $("#mapLoading");
  const mapElement = $("#leonidaMap");
  const foundKey = "leonida-atlas-found-v2";
  let found = new Set();
  try { found = new Set(JSON.parse(localStorage.getItem(foundKey) || "[]")); } catch (_) {}
  let map, cluster, allPlaces = [], visiblePlaces = [], markerById = new Map(), activeId = null;
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const slug = (value) => String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const regionFor = (name) => {
    const value = String(name || "").toLowerCase();
    if (/vice city|vice beach|ocean beach|washington beach|little cuba|downtown vice|vice-dale/.test(value)) return "vice-city";
    if (/key |keys|key,|southwind|corsair|goose key|pelican valley|watson bay|mile zero|capri|belpoint/.test(value)) return "keys";
    if (/grassriver|grassrivers|hamlet|lake leonida|everglade/.test(value)) return "grassrivers";
    if (/port gellhorn|draper island|buckskin swamp|emerald springs|manifest canyon|breakwater quarry|gellhorn raceway/.test(value)) return "port-gellhorn";
    if (/ambrosia|sugarloaf|refinery/.test(value)) return "ambrosia";
    if (/mount kalaga|kalaga|grayson|bonanza|millport|tallaloko|dawson dam|moreau|macalister/.test(value)) return "mount-kalaga";
    return "unknown";
  };
  const displayName = (name) => !name || name.trim() === "?" ? "Ubicación sin nombre publicado" : name;
  function initMap() {
    const GameCRS = L.extend({}, L.CRS.Simple, {
      transformation: new L.Transformation(1 / 32768, 0.5, -1 / 32768, 0.5),
      scale: (zoom) => 1024 * Math.pow(2, zoom),
      zoom: (scale) => Math.log(scale / 1024) / Math.LN2
    });
    map = L.map(mapElement, {
      crs: GameCRS, minZoom: 0, maxZoom: 6, zoom: 1.5, zoomSnap: 0.1, zoomDelta: 0.25,
      attributionControl: true, zoomControl: false, preferCanvas: true,
      maxBounds: MAP_BOUNDS, maxBoundsViscosity: 0.82, wheelPxPerZoomLevel: 90,
      inertia: true, inertiaDeceleration: 2600
    });
    L.tileLayer(TILE_URL, {
      tileSize: 256, minZoom: 0, maxZoom: 6, noWrap: true, bounds: MAP_BOUNDS,
      keepBuffer: 3, updateWhenIdle: true, updateWhenZooming: false,
      attribution: '<a href="https://map.gtadb.org" target="_blank" rel="noopener">GTA VI Map Tiles — GTADB.org</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>'
    }).addTo(map);
    cluster = L.markerClusterGroup({
      chunkedLoading: true, chunkInterval: 80, chunkDelay: 20,
      maxClusterRadius: 54, spiderfyOnMaxZoom: true, showCoverageOnHover: false,
      iconCreateFunction: group => L.divIcon({className:"poi-cluster",html:"<span>"+group.getChildCount()+"</span>",iconSize:[38,38]})
    });
    map.addLayer(cluster);
    map.fitBounds(MAP_BOUNDS, {padding:[18,18]});
    $("#zoomIn").addEventListener("click", () => map.zoomIn(0.7));
    $("#zoomOut").addEventListener("click", () => map.zoomOut(0.7));
    $("#zoomReset").addEventListener("click", () => map.fitBounds(MAP_BOUNDS, {padding:[18,18]}));
    $("#mapFullscreen").addEventListener("click", () => {
      const target = $(".map-workspace-live");
      if (!document.fullscreenElement && target.requestFullscreen) target.requestFullscreen();
      else if (document.exitFullscreen) document.exitFullscreen();
      setTimeout(() => map.invalidateSize(), 180);
    });
  }
  function normalizePlaces(raw) {
    return Object.entries(raw).map(([id, value]) => {
      if (!Array.isArray(value) || !Array.isArray(value[1])) return null;
      const name = String(value[0] || "");
      const x = Number(value[1][0]), y = Number(value[1][1]);
      if (!Number.isFinite(x) || !Number.isFinite(y)) return null;
      const rawTags = Array.isArray(value[6]) ? value[6].map(tag => String(tag).replace(/^#/,"")) : [];
      const tags = [...new Set(rawTags.filter(tag => CATEGORY_TAGS.has(tag)))];
      const area = name.split(",").slice(1).join(",").trim();
      const regionId = regionFor(name);
      const category = CATEGORY_PRIORITY.find(tag => tags.includes(tag)) || tags[0] || "other";
      return {id, name:displayName(name), rawName:name, x, y, tags, category, area, regionId, source:"GTADB"};
    }).filter(Boolean);
  }
  function makeMarker(place) {
    const tag = slug(place.category || "place");
    const icon = L.divIcon({className:"poi-marker-wrap",html:'<span class="poi-marker poi-'+safe(tag)+'"></span>',iconSize:[16,16],iconAnchor:[8,8]});
    const marker = L.marker([place.y, place.x], {icon, title:place.name, keyboard:true, riseOnHover:true});
    marker.bindPopup('<div class="poi-popup"><span class="poi-popup-tag">'+safe(place.category || "Ubicación")+'</span><b>'+safe(place.name)+'</b><small>'+safe(place.area || "Leonida")+' · ID '+safe(place.id)+'</small><button type="button" data-found-id="'+safe(place.id)+'" class="popup-found">'+(found.has(place.id)?"✓ Encontrado":"Marcar como encontrado")+'</button><a href="https://github.com/rolux/gtadb.org/blob/'+SOURCE_COMMIT+'/map/data/6/landmarks.json" target="_blank" rel="noopener noreferrer">Ver fuente de datos ↗</a></div>', {maxWidth:250});
    marker.on("click", () => selectPlace(place, false));
    markerById.set(place.id, marker);
    return marker;
  }
  function addFilterOptions() {
    regions.forEach(region => {
      const option=document.createElement("option");option.value=region.id;option.textContent=region.name;regionFilter.append(option);
    });
    const tags=[...new Set(allPlaces.flatMap(place=>place.tags))].sort((a,b)=>a.localeCompare(b,"es"));
    tags.forEach(tag=>{const option=document.createElement("option");option.value=tag;option.textContent=tag.replace(/[-_]/g," ");categoryFilter.append(option);});
  }
  function matchesFilters(place) {
    const query=search.value.trim().toLocaleLowerCase("es");
    const region=regionFilter.value, category=categoryFilter.value;
    const haystack=(place.name+" "+place.area+" "+place.id+" "+place.tags.join(" ")).toLocaleLowerCase("es");
    return (!query || haystack.includes(query)) &&
      (region==="all" || place.regionId===region) &&
      (category==="all" || place.tags.includes(category));
  }
  function renderResults() {
    visiblePlaces=allPlaces.filter(matchesFilters);
    $("#resultCount").textContent=visiblePlaces.length.toLocaleString("es");
    results.replaceChildren();
    const fragment=document.createDocumentFragment();
    visiblePlaces.slice(0,160).forEach(place=>{
      const button=document.createElement("button");
      button.type="button";button.className="place-item"+(activeId===place.id?" active":"");
      button.innerHTML='<span class="place-mark"></span><span class="place-item-copy"><b>'+safe(place.name)+'</b><small>'+safe(place.area || place.category || "Leonida")+'</small></span><span class="place-state">'+(found.has(place.id)?"✓":"")+'</span>';
      button.addEventListener("click",()=>selectPlace(place,true));
      fragment.append(button);
    });
    results.append(fragment);
    if(!visiblePlaces.length){const empty=document.createElement("p");empty.className="empty-results";empty.textContent="No hay ubicaciones con esos filtros.";results.append(empty);}
    else if(visiblePlaces.length>160){const note=document.createElement("p");note.className="results-note";note.textContent="Mostrando 160 de "+visiblePlaces.length.toLocaleString("es")+" resultados. Afina la búsqueda para ver más.";results.append(note);}
    cluster.clearLayers();
    const markerLayers=[];
    visiblePlaces.forEach(place=>{const marker=markerById.get(place.id);if(marker)markerLayers.push(marker);});
    cluster.addLayers(markerLayers);
    updateProgress();
  }
  function selectPlace(place, moveMap) {
    activeId=place.id;
    selectedPanel.innerHTML='<span class="eyebrow">UBICACIÓN · '+safe(place.id)+'</span><h4>'+safe(place.name)+'</h4><p>'+safe(place.area || "Leonida")+'</p><div class="detail-tags">'+place.tags.map(tag=>'<span>'+safe(tag)+'</span>').join("")+'</div><button type="button" class="detail-found" id="detailFound">'+(found.has(place.id)?"✓ Encontrado":"Marcar como encontrado")+'</button><small class="detail-source"><a href="https://map.gtadb.org" target="_blank" rel="noopener noreferrer">GTA VI Landmarks Data — GTADB.org</a> · CC BY 4.0</small>';
    $("#mapSideTitle").textContent=place.name;
    $("#mapSideIntro").textContent=(place.category || "Ubicación")+(place.area?" · "+place.area:"");
    results.querySelectorAll(".place-item").forEach((item,index)=>item.classList.toggle("active",visiblePlaces[index]?.id===place.id));
    $("#detailFound").addEventListener("click",()=>toggleFound(place.id));
    if(moveMap){map.setView([place.y,place.x],Math.max(map.getZoom(),4.7),{animate:true});const marker=markerById.get(place.id);if(marker)marker.openPopup();}
  }
  function toggleFound(id) {
    if(found.has(id))found.delete(id);else found.add(id);
    try{localStorage.setItem(foundKey,JSON.stringify([...found]));}catch(_){}
    const place=allPlaces.find(item=>item.id===id);
    if(place)selectPlace(place,false);
    updateProgress();
    const popupButton=document.querySelector('[data-found-id="'+CSS.escape(id)+'"]');
    if(popupButton)popupButton.textContent=found.has(id)?"✓ Encontrado":"Marcar como encontrado";
  }
  function updateProgress() {
    $("#progressCount").textContent=found.size.toLocaleString("es")+" / "+allPlaces.length.toLocaleString("es");
  }
  function renderRegionCards() {
    const target=$("#regionCards");
    if(!target)return;
    target.replaceChildren();
    regions.forEach((region,index)=>{
      const button=document.createElement("button");button.type="button";button.className="region-card";button.dataset.region=region.id;
      button.innerHTML='<span class="card-index">0'+(index+1)+' / '+safe(region.kind.toUpperCase())+'</span><span class="card-symbol">'+["▥","≈","♧","⌂","⚙","△"][index]+'</span><h3>'+safe(region.name)+'</h3><p>'+safe(region.description)+'</p><span class="card-more">EXPLORAR ↗</span>';
      button.addEventListener("click",()=>{regionFilter.value=region.id;renderResults();$("#mapa").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});});
      target.append(button);
    });
  }
  async function start() {
    if(!window.L){loading.innerHTML="<b>No se pudo cargar el motor del mapa.</b><small>Comprueba tu conexión e inténtalo de nuevo.</small>";return;}
    initMap();
    try {
      const response=await fetch(DATA_URL,{cache:"force-cache"});
      if(!response.ok)throw new Error("HTTP "+response.status);
      const raw=await response.json();
      allPlaces=normalizePlaces(raw);
      const totalNode=$("#placeTotal");if(totalNode)totalNode.textContent=allPlaces.length.toLocaleString("es");
      markerById=new Map();
      allPlaces.forEach(makeMarker);
      addFilterOptions();
      renderResults();
      renderRegionCards();
      $("#mapSideTitle").textContent="Leonida";
      $("#mapSideIntro").textContent=allPlaces.length.toLocaleString("es")+" ubicaciones comunitarias cargadas. Arrastra el mapa o busca un lugar.";
      loading.classList.add("is-hidden");
      map.invalidateSize();
      search.addEventListener("input",renderResults);
      regionFilter.addEventListener("change",renderResults);
      categoryFilter.addEventListener("change",renderResults);
      map.on("popupopen",event=>{
        const button=event.popup.getElement().querySelector("[data-found-id]");
        if(button)button.addEventListener("click",()=>toggleFound(button.dataset.foundId));
      });
      $("#zoomReset").click();
    } catch(error) {
      console.error("No se pudo cargar el catálogo de Leonida:",error);
      loading.innerHTML="<b>No se pudo cargar el catálogo.</b><small>Revisa la conexión o vuelve a intentarlo más tarde.</small>";
    }
  }
  const menuToggle=$("#menuToggle"),nav=$("#mainNav");
  if(menuToggle&&nav){
    menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");});
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
  }
  const sections=[...document.querySelectorAll("main section[id]")],navLinks=[...document.querySelectorAll("#mainNav a")];
  if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)navLinks.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(section=>observer.observe(section));}
  start();
})();