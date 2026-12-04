/* Leonida Atlas — catálogo editorial propio.
   Los nombres geográficos se contrastan con el póster oficial de Rockstar.
   Las asociaciones regionales son orientativas cuando Rockstar no publica límites.
*/
window.LEONIDA_DATA = {
  regions: [
    {id:"vice-city",name:"Vice City",kind:"Ciudad",county:"Vice-Dale",x:78,y:66,description:"La gran ciudad costera de Leonida. El material oficial destaca su vida nocturna, sus playas, sus barrios y su actividad urbana.",official:"https://www.rockstargames.com/VI/only-in-leonida/vice-city"},
    {id:"keys",name:"Leonida Keys",kind:"Archipiélago",county:"Mariana",x:67,y:88,description:"Cadena de cayos e islas al sur del estado. Jason vive y trabaja en los Keys, según su biografía oficial.",official:"https://www.rockstargames.com/VI/only-in-leonida/leonida-keys"},
    {id:"grassrivers",name:"Grassrivers",kind:"Humedales",county:"Mariana",x:55,y:72,description:"Zona de humedales mostrada en los materiales oficiales de Leonida. La forma y extensión exactas no se delimitan aquí.",official:"https://www.rockstargames.com/VI/only-in-leonida/grassrivers"},
    {id:"port-gellhorn",name:"Port Gellhorn",kind:"Localidad",county:"Kelly",x:27,y:45,description:"Localidad del litoral occidental que Rockstar presenta entre los destinos de Leonida.",official:"https://www.rockstargames.com/VI/only-in-leonida/port-gellhorn"},
    {id:"ambrosia",name:"Ambrosia",kind:"Localidad / zona industrial",county:"Kelly",x:48,y:54,description:"Localidad identificada en el material oficial. La guía no atribuye límites administrativos que no estén publicados.",official:"https://www.rockstargames.com/VI/only-in-leonida/ambrosia"},
    {id:"mount-kalaga",name:"Mount Kalaga National Park",kind:"Parque nacional",county:"Lummox",x:57,y:20,description:"Parque nacional del norte de Leonida, presentado por Rockstar como uno de los destinos del estado.",official:"https://www.rockstargames.com/VI/only-in-leonida/kalaga"}
  ],
  counties:["Lummox","Kelly","Leonard","Vice-Dale","Mariana"],
  places:[
    ["Vice City","vice-city","Ciudad"],["Vice Beach","vice-city","Zona costera"],["Ocean Beach","vice-city","Barrio / playa"],["Washington Beach","vice-city","Barrio / playa"],["Downtown Vice City","vice-city","Barrio"],["Little Cuba","vice-city","Barrio"],["Crosstown","vice-city","Barrio"],["Bayside","vice-city","Barrio"],["Stockyard","vice-city","Barrio"],["Southside","vice-city","Barrio"],["Tequesta","vice-city","Barrio"],["La Perle","vice-city","Barrio"],["Rockridge","vice-city","Barrio"],["Port Vice City","vice-city","Puerto"],["Vice City International Airport (VCIA)","vice-city","Aeropuerto"],
    ["Leonida Keys","keys","Archipiélago"],["Key Lento","keys","Cayo"],["Southwind","keys","Localidad / zona"],["Watson Bay","keys","Bahía"],["Pelican Valley","keys","Humedal"],["Capri","keys","Localidad"],["Belpoint","keys","Localidad"],["Corsair Key","keys","Cayo"],["Goose Key","keys","Cayo"],["Mile Zero Air Station","keys","Aeródromo"],
    ["Grassrivers","grassrivers","Humedal"],["Hamlet","grassrivers","Localidad"],["Lake Leonida","grassrivers","Lago"],
    ["Port Gellhorn","port-gellhorn","Localidad"],["Draper Island","port-gellhorn","Isla"],["Buckskin Swamp","port-gellhorn","Pantano"],["Emerald Springs","port-gellhorn","Zona natural"],["Manifest Canyon","port-gellhorn","Cañón"],["Breakwater Quarry","port-gellhorn","Cantera"],["Gellhorn Raceway","port-gellhorn","Circuito"],
    ["Ambrosia","ambrosia","Localidad"],["Allied Crystal Sugar Refinery","ambrosia","Industria"],
    ["Mount Kalaga National Park","mount-kalaga","Parque nacional"],["Grayson","mount-kalaga","Localidad"],["Bonanza","mount-kalaga","Localidad"],["Millport","mount-kalaga","Localidad"],["Lake Tallaloko","mount-kalaga","Lago"],["Dawson Dam","mount-kalaga","Presa"],["Moreau","mount-kalaga","Localidad"],["MacAlister Gold Mine","mount-kalaga","Mina"]
  ]
};