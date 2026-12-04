# Leonida Atlas — guía independiente de GTA VI

Atlas informativo en español sobre Leonida, sus regiones, lugares nombrados y personajes.

## Ejecutar
No necesita Node, compilación ni dependencias. Abre `index.html` o usa Live Server desde Visual Studio Code.

## Estructura
- `index.html`: estructura y contenido.
- `styles.css`: diseño responsive y estilos del atlas.
- `data.js`: catálogo estructurado de regiones, condados y lugares.
- `app.js`: buscador, filtros, selección de regiones y navegación.

## Mapa y rendimiento
- Mapa vectorial SVG propio, sin imágenes pesadas, librerías cartográficas ni teselas remotas.
- Se dibuja en el navegador con un número pequeño de elementos y se adapta a pantallas pequeñas.
- El catálogo se filtra en memoria; no realiza peticiones de red.
- El mapa no carga hasta que se visita una URL ni descarga mapas de terceros.
- Las posiciones de las regiones son orientativas. No son coordenadas del juego ni límites administrativos oficiales.
- En la página se enlaza el póster original de Rockstar para consultar el detalle cartográfico auténtico.

## Fuentes y metodología
- Rockstar Games — mapa oficial y póster: https://www.rockstargames.com/VI/media/artwork-wallpapers
- Rockstar Games — regiones, personajes y biografías: https://www.rockstargames.com/VI/only-in-leonida/vice-city
- Rockstar Newswire — anuncio de descarga del mapa oficial (3 noviembre 2026): https://www.rockstargames.com/newswire/article/k4ak9okk485712/grand-theft-auto-vi-pre-load-begins-on-november-10
- GTADB: https://github.com/rolux/gtadb.org
- Comunidad: https://www.reddit.com/r/GTA6/

La web distingue entre nombres publicados oficialmente y detalles que requieren comprobación dentro del juego. Los listados comunitarios sirven como apoyo de investigación, no como confirmación de misiones, interiores, accesos o actividades. Los límites de condados/regiones no se dibujan como fronteras oficiales porque el póster no los publica.

## Derechos de autor
Proyecto de fans independiente, sin afiliación ni respaldo de Rockstar Games o Take-Two Interactive.
- No se redistribuye ni se aloja el póster, mapa, capturas, música, logotipos o ilustraciones oficiales.
- El dibujo del mapa y la ilustración urbana son diseños propios y esquemáticos.
- Los nombres y marcas pertenecen a sus titulares.
- No se copian teselas, fotos ni mapas de la comunidad.
- Si en el futuro se incorporan datos de GTADB, se deberá mantener atribución y cumplir CC BY 4.0: https://creativecommons.org/licenses/by/4.0/

## Limitaciones conocidas
El atlas no sustituye al mapa oficial ni a una guía completa del juego. Las ubicaciones precisas, puntos de interés interactivos, actividades, coleccionables, rutas y coordenadas deben añadirse solo después de comprobarlos en el juego o en fuentes verificables.

## Publicar con GitHub Pages

Se incluye el workflow `.github/workflows/deploy-gta6-pages.yml` para publicar la carpeta `gta6-web/` como sitio estático.

**Paso manual pendiente:** en GitHub abre Settings → Pages → Build and deployment y selecciona **GitHub Actions** como Source. Después, ejecuta el workflow desde Actions (o realiza un nuevo cambio en `gta6-web/`). El despliegue no se puede activar desde esta integración porque no expone la configuración de Pages del repositorio.
