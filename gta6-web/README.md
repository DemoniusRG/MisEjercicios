# Leonida Atlas — guía independiente de GTA VI

Atlas web en español con mapa interactivo de Leonida, catálogo comunitario, búsqueda, filtros y seguimiento local de ubicaciones.

## Ejecutar
Abre `index.html` desde un servidor estático (por ejemplo, Live Server). No necesita compilación ni backend.

## Mapa interactivo
- Motor Leaflet con un sistema de coordenadas local adaptado al mapa comunitario de GTA VI.
- Teselas cartográficas GTADB, conjunto `day`, fijadas al commit `c47b7afd83b5578cfd4a8ecda4cb38684eeab658`.
- Catálogo de ubicaciones GTADB cargado desde el mismo commit.
- Desplazamiento con ratón o táctil, zoom con rueda y controles, pantalla completa, agrupación de marcadores, buscador y filtros por categoría y región.
- Seguimiento de ubicaciones encontradas guardado localmente en el navegador.
- El listado limita la presentación a 160 resultados por página visual para mantener la interfaz ligera; los marcadores se agrupan por proximidad.

## Precisión
Las coordenadas y etiquetas proceden de una base comunitaria, no de una API oficial de Rockstar. Algunas posiciones pueden ser aproximadas, estar pendientes de verificación o cambiar entre revisiones. Se conserva el identificador original de cada registro y se enlaza a la fuente.
No se inventan límites administrativos ni se dibuja una silueta ficticia de Leonida.

## Vista 3D
La base actual proporciona teselas 2D y puntos de interés, pero no una capa completa de huellas verificadas de edificios. Por ello no se muestran edificios 3D falsos. La vista urbana 3D gris queda pendiente hasta disponer de geometría reutilizable con procedencia y licencia claras.

## Fuentes y licencias
- GTADB y colaboradores: mapa y datos comunitarios, CC BY 4.0. Fuente fijada y atribuida en la interfaz.
- Leaflet: BSD 2-Clause.
- Leaflet.markercluster: MIT.
- Rockstar Games: enlaces a páginas oficiales únicamente; no se alojan mapas, capturas, logos ni arte oficial.
- Proyecto independiente, no afiliado ni respaldado por Rockstar Games o Take-Two Interactive.

Consulta [ATTRIBUTIONS.md](ATTRIBUTIONS.md) y [ASSET_POLICY.md](ASSET_POLICY.md) antes de incorporar nuevos recursos.

## Publicar con GitHub Pages
El workflow `.github/workflows/deploy-gta6-pages.yml` publica la carpeta `gta6-web/` cuando cambian sus archivos o al ejecutarlo manualmente. En Settings → Pages, la fuente debe ser **GitHub Actions**.
