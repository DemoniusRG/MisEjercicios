# Investigación y fuentes del atlas

Última revisión de la implementación cartográfica: 4 de diciembre de 2026.

## Referencia funcional
GTABase presenta un mapa interactivo con búsqueda, filtros por categorías, marcadores y seguimiento de progreso. Se toma como referencia de funciones, no se copia su código, su diseño, sus teselas ni su catálogo.
Página de referencia: https://www.gtabase.com/es/gta-6/mapa/

## Base cartográfica elegida
GTADB publica un repositorio comunitario con código MIT y declara sus datos y teselas bajo CC BY 4.0, con atribución a GTADB.org y todos sus colaboradores:
https://github.com/rolux/gtadb.org

Snapshot utilizado: `c47b7afd83b5578cfd4a8ecda4cb38684eeab658`.
- Teselas: `maps/tiles/6/day`.
- Ubicaciones: `map/data/6/landmarks.json`.
- No se consulta el servicio de mapas en vivo de GTADB; la web carga los archivos del commit fijado en GitHub.
- Las coordenadas se mantienen en el sistema local de la cartografía comunitaria.

## Clasificación editorial
- Confirmado por Rockstar: aparece en una fuente oficial.
- Verificado en el juego: observado directamente; registrar versión/contexto si procede.
- Comunitario / pendiente de verificar: aportado por jugadores o fuentes secundarias.
- Hipótesis: interpretación claramente etiquetada.

Las coordenadas del catálogo comunitario no deben presentarse como coordenadas oficiales de Rockstar. No se inventan ubicaciones ni límites de regiones.

## 3D urbano
MapLibre/Three.js pueden representar geometría 3D, pero para edificios grises colocados correctamente se necesitan huellas o modelos urbanos con coordenadas verificables y licencia compatible. El snapshot GTADB utilizado aquí contiene teselas 2D y puntos de interés, no una capa completa de huellas de edificios. Por eso el modo de edificios 3D no se simula con cubos inventados. Se deja como fase posterior de investigación.

## Propiedad intelectual
La licencia CC BY 4.0 de GTADB se aplica a los recursos identificados en el repositorio y no otorga derechos sobre materiales de Rockstar que pudieran aparecer en otros recursos. No se copian las teselas de GTABase ni se alojan imágenes oficiales.
