// Datos de cada municipio de Baja California para mostrar el sitio según dónde vive la persona.
// zona es el nombre que usan zonas.js y backend/config/zonas.php. sep es el nombre del municipio
// en el catálogo de escuelas de la SEP.
// Los números de los otros municipios son los publicados en sus sitios oficiales y en los de
// Cruz Roja, DIF y Educación BC (consulta del 27 de noviembre de 2026, cada uno con su fuente).
// No se llamó a ninguno. Muchos son de oficina y no de despacho: por eso cada número lleva su tipo
// y junto a él siempre se recuerda el 911. Los que faltan se quedan en null y no se inventan.
// Mientras falten, el sitio muestra el 911 con un aviso.
import { agencies, emergency, risks, VIOLET_SQUAD_PHONE } from "./data";

const agency = (id) => agencies.find((item) => item.id === id);
const phoneOf = (theme) => emergency.phones.find((item) => item.theme === theme);
const redCrossTijuana = emergency.redCrossStations.find((item) => item.id === "cruz-roja-tijuana");

// Fuentes que se repiten
const GUIA_EDUCACION =
  "https://www.educacionbc.edu.mx/wordpress/wp-content/uploads/2025/08/Guiarapidaactuacionsituacionesriesgoentornoescolar2025.pdf";
const DIF_PSICOLOGIA = "https://retys.bajacalifornia.gob.mx/Portal/TyS/319?temaId=18";
const GEOVISOR_MEXICALI = "https://www.mexicali.gob.mx/sitioimip/geovisor/geovisor/?geovisor_id=2";

// Teléfonos locales de un municipio. Cada uno es null si todavía no lo tenemos, o
// { numeros, tipo, tipos, detalle, nombre, fuente, porConfirmar }:
// tipo dice qué es el número ("Oficina", "Citas"...), tipos lo dice por número cuando cambia,
// nombre reemplaza el de la dependencia (por ejemplo cuando Protección Civil y Bomberos comparten oficina).
const telefonos = (datos) => ({
  proteccionCivil: null,
  bomberos: null,
  cruzRoja: null,
  policia: null,
  agua: null,
  violeta: null,
  psicologico: null,
  ...datos,
});

export const municipios = [
  {
    id: "tijuana",
    zona: "Tijuana",
    nombre: "Tijuana",
    sep: "Tijuana",
    centro: [32.5149, -117.0382],
    // Caja aproximada del municipio: oeste, norte, este, sur (para buscar direcciones)
    caja: [-117.13, 32.58, -116.6, 32.28],
    ayuntamiento: "https://www.tijuana.gob.mx/emergencias/",
    proteccionCivilUrl: "https://proteccioncivil.tijuana.gob.mx/",
    // El mapa de Tijuana se abre dentro del sitio (Home.vue, emergency.riskMapUrl)
    atlas: { url: emergency.riskMapUrl, label: "Atlas de Riesgos 2024 del IMPLAN" },
    telefonos: telefonos({
      proteccionCivil: { numeros: phoneOf("civil").numbers, tipo: "Oficina", fuente: phoneOf("civil").source },
      bomberos: { numeros: phoneOf("fire").numbers, tipo: "Oficina", fuente: phoneOf("fire").source },
      cruzRoja: { numeros: [redCrossTijuana.phones[1]], tipo: "Urgencias", fuente: emergency.redCrossUrl },
      policia: { numeros: agency("policia").phones, tipo: "Oficina central", fuente: agency("policia").source },
      agua: { numeros: agency("cespt").phones, tipo: "Reportes", nombre: "CESPT", whatsapp: "664 370 1531", fuente: null },
      violeta: { numeros: [VIOLET_SQUAD_PHONE], fuente: null },
    }),
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        destacado: false,
        tipo: "sismo",
        titulo: "Sismos",
        texto: "La tierra puede temblar en cualquier momento y sin aviso",
        zonas: "Todo el municipio. Se sienten más en los suelos de Centro, La Mesa y Otay-Centenario",
        icono: "hill",
        tono: "gold",
        clip: "sismo",
        fuente: "https://implan.tijuana.gob.mx/pdf/atlas/ATLASV2024.pdf",
      },
      {
        destacado: false,
        tipo: "santa-ana",
        titulo: "Vientos de Santa Ana",
        texto: "Viento caliente y seco que sopla fuerte y hace que el fuego crezca rápido",
        zonas: "Zona urbana",
        temporada: "Otoño e invierno",
        icono: "cloud",
        tono: "blue",
        clip: "viento",
        fuente: "https://implan.tijuana.gob.mx/pdf/atlas/ATLASV2024.pdf",
      },
      {
        destacado: false,
        tipo: "incendio",
        titulo: "Incendios forestales",
        texto: "El fuego puede quemar cerros y llegar a las casas que están cerca",
        zonas: "San Antonio de los Buenos, Playas de Tijuana y Presa Este",
        temporada: "Más de junio a agosto y otra vez de octubre a noviembre",
        icono: "flame",
        tono: "gold",
        clip: "incendio",
        fuente: "https://transparencia.tijuana.gob.mx/Archivos/Hipervinculos/317-20247159217836-120242129.pdf",
      },
    ],
    enlaces: [
      { label: "Directorio oficial del Ayuntamiento", href: "https://www.tijuana.gob.mx/emergencias/" },
      { label: "Seguridad Pública y denuncia anónima", href: "https://policia.tijuana.gob.mx/contacto.aspx" },
      { label: "Protección Civil Tijuana", href: "https://proteccioncivil.tijuana.gob.mx/" },
      { label: "Bomberos Tijuana", href: "https://bomberos.tijuana.gob.mx/" },
    ],
  },
  {
    id: "rosarito",
    zona: "Rosarito",
    nombre: "Rosarito",
    sep: "Playas de Rosarito",
    centro: [32.3615, -117.0554],
    caja: [-117.15, 32.45, -116.8, 32.05],
    ayuntamiento: "https://www.rosarito.gob.mx/",
    proteccionCivilUrl: null,
    atlas: {
      url: "https://implanplayasderosarito.gob.mx/atlas-de-riesgos-naturales-2015/",
      label: "Atlas de Riesgos Naturales del IMPLAN",
      nota: "Es de 2015",
    },
    // Los teléfonos de cada estación están en data.js (fireStations, policeStations, redCrossStations).
    telefonos: telefonos({
      proteccionCivil: {
        numeros: ["661 613 1145"],
        tipo: "Oficina",
        nombre: "Protección Civil y Bomberos",
        conjunto: true,
        fuente: "https://www.rosarito.gob.mx/directorio/",
      },
      bomberos: {
        numeros: ["661 613 1145"],
        tipo: "Oficina",
        nombre: "Protección Civil y Bomberos",
        conjunto: true,
        fuente: "https://www.rosarito.gob.mx/directorio/",
      },
      cruzRoja: {
        numeros: ["661 612 0414", "661 612 4068"],
        tipos: ["Administrativa", "Oficina"],
        detalle: "René Ortiz Campoy 100, Zona Centro",
        fuente: "https://www.cruzrojarosarito.org.mx/contacto/",
      },
      psicologico: {
        numeros: ["661 688 1308"],
        tipo: "Citas",
        nombre: "IMMUJER, apoyo psicológico gratis",
        whatsapp: "661 113 8016",
        fuente: "https://www.rosarito.gob.mx/mujer-sos/nota/433",
      },
      policia: {
        numeros: ["661 614 9600"],
        tipo: "Conmutador, ext. 4033",
        nombre: "Secretaría de Seguridad Ciudadana",
        fuente: "https://www.rosarito.gob.mx/mujer-sos/dependencia-Secretar%C3%ADa%2Bde%2BSeguridad%2BCiudadana",
      },
      agua: {
        numeros: ["073"],
        tipo: "Reportes",
        nombre: "CESPT",
        whatsapp: "664 370 1531",
        fuente: "https://www.cespt.gob.mx/noticiascespt/noticia.aspx?id=1526",
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "IMMUJER Rosarito",
        numeros: ["661 688 1308"],
        tipo: "Oficina",
        whatsapp: "661 113 8016",
        fuente: "https://www.rosarito.gob.mx/mujer-sos/nota/265",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026). No prueba que estén abiertos hoy.
    // Los que traen mapUrl salen del mapa de albergues de DIF BC (29/11/2026), con su punto.
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    // Primo Tapia: el listado dice "Cipriano Portugal 23612" y no se sabe si es número o código postal.
    refugios: [
      { name: "Unidad Deportiva Reforma", address: "Calle Plan de San Luis 157, Ampliación Reforma", lat: 32.383027, lng: -117.060293, aprox: true },
      { name: "Centro Comunitario Primo Tapia", address: "Cipriano Portugal, Primo Tapia", lat: 32.222503, lng: -116.912516, aprox: true },
      { name: "Centro Comunitario Tonantzin", address: "Calle 5001, Ampliación Constitución" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        tipo: "inundacion",
        titulo: "Inundaciones",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Huahuatay, Constitución, Lucio Blanco, Rancho Chula Vista y el arroyo Morales",
        temporada: "Lluvias de invierno",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://implanplayasderosarito.gob.mx/atlas-de-riesgos-naturales-2015/",
        antiguedad: "Atlas de 2015",
      },
      {
        tipo: "deslave",
        titulo: "Deslizamientos",
        texto: "Con lluvias fuertes la tierra de los cerros se puede caer",
        zonas: "Colonia Ramos y los cañones Morales y Cordero",
        temporada: "Con lluvias intensas",
        icono: "risk",
        tono: "gold",
        clip: "deslave",
        fuente: "https://implanplayasderosarito.gob.mx/atlas-de-riesgos-naturales-2015/",
        antiguedad: "Atlas de 2015",
      },
      {
        destacado: false,
        tipo: "santa-ana",
        titulo: "Vientos de Santa Ana",
        texto: "Viento caliente y seco que sopla fuerte y hace que el fuego crezca rápido",
        zonas: "Costa, pasos y cañones",
        temporada: "De septiembre a diciembre",
        icono: "cloud",
        tono: "blue",
        clip: "viento",
        fuente: "https://implanplayasderosarito.gob.mx/atlas-de-riesgos-naturales-2015/",
        antiguedad: "Atlas de 2015",
      },
      {
        tipo: "tsunami",
        titulo: "Tsunami (zonas susceptibles)",
        texto: "Después de un sismo muy fuerte el mar puede subir con olas grandes en estas zonas de la costa",
        zonas: "Desembocaduras de La Misión, El Descanso, El Morro y Rosarito, y Punta La Paloma",
        icono: "wave",
        tono: "blue",
        clip: "tsunami",
        fuente: "https://implanplayasderosarito.gob.mx/atlas-de-riesgos-naturales-2015/",
        antiguedad: "Atlas de 2015",
      },
    ],
    enlaces: [{ label: "Ayuntamiento de Rosarito", href: "https://www.rosarito.gob.mx/" }],
  },
  {
    id: "tecate",
    zona: "Tecate",
    nombre: "Tecate",
    sep: "Tecate",
    centro: [32.5725, -116.6266],
    caja: [-116.8, 32.62, -116.05, 32.05],
    ayuntamiento: "https://tecate.gob.mx/",
    proteccionCivilUrl: null,
    // Su atlas de 2024 es un archivo de 421 MB que no sirve en un celular: no se enlaza.
    atlas: null,
    telefonos: telefonos({
      proteccionCivil: {
        numeros: ["665 521 1218"],
        tipo: "Oficina",
        nombre: "Protección Civil y Bomberos",
        conjunto: true,
        fuente: "https://tecate.gob.mx/ayuntamiento",
      },
      bomberos: { numeros: ["665 654 1711"], tipo: "Central de Bomberos", fuente: GUIA_EDUCACION },
      cruzRoja: {
        numeros: ["665 521 2447"],
        tipo: "Oficina",
        detalle: "Av. Benito Juárez 411, Pro-hogar",
        fuente: "https://facisalud.tij.uabc.mx/wp-content/uploads/2025/07/Directorio-Unidad-de-Proteccion-Civil.pdf",
      },
      psicologico: {
        numeros: ["665 654 1535"],
        tipo: "Información y registro",
        nombre: "DIF Tecate, psicología",
        fuente: "https://tecate.gob.mx/noticias/249",
      },
      policia: {
        numeros: ["665 654 4782"],
        tipo: "Oficina",
        nombre: "Seguridad Pública y Tránsito Municipal",
        fuente: "https://tecate.gob.mx/ayuntamiento",
      },
      agua: {
        numeros: ["073", "665 654 6032"],
        tipos: ["Desde teléfono fijo, 24 horas", "Desde celular, 24 horas"],
        nombre: "CESPTE",
        fuente: "https://cespte.gob.mx/telefono-emergencia-073-desde-telefono-fijo-de-celular-marca-6546032/",
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "IMMUJER Tecate",
        numeros: ["665 654 3390"],
        tipo: "Oficina",
        fuente: "https://tecate.gob.mx/ayuntamiento",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026, y boletín municipal del 11/10/2026).
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    // No prueba que estén abiertos hoy.
    refugios: [
      { name: "Centro Comunitario DIF Tecate", address: "Carretera Mexicali-Tijuana, col. Luis Echeverría" },
      { name: "Salón Ejidal DIF Tecate", address: "Carretera Tecate-Ensenada, Nueva Colonia Hindú", lat: 32.491785, lng: -116.578591, aprox: true },
      { name: "Centro Comunitario DIF Tecate, La Rumorosa", address: "Carretera Mexicali-Tijuana, poblado La Rumorosa", lat: 32.524557, lng: -116.056869, aprox: true },
      { name: "DIF Municipal Tecate", address: "Calle Profesor José Gutiérrez Durán, fracc. La Hacienda" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        destacado: false,
        tipo: "inundacion",
        titulo: "Inundaciones",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Jardines del Río, el borde del río entre La Coyotera y El Descanso, El Tepeyac, Obrera y Las Torres",
        temporada: "Temporada de lluvias",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://tecate.gob.mx/noticias/455",
      },
      {
        tipo: "deslave",
        titulo: "Deslizamientos y derrumbes",
        texto: "Con lluvias fuertes la tierra de los cerros se puede caer",
        zonas: "Ampliación Valle de las Palmas, Benito Juárez, Luis Donaldo Colosio, Lomas de Santa Anita, San Pablo y las carreteras Tecate-Ensenada y La Rumorosa",
        temporada: "Con lluvias intensas",
        icono: "risk",
        tono: "gold",
        clip: "deslave",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2024/02003_TECATE_2024.rar",
      },
      {
        tipo: "frio",
        titulo: "Frío extremo y heladas",
        texto: "Hace mucho frío, puede haber hielo y los caminos se ponen resbalosos",
        zonas: "La Rumorosa, Luis Echeverría, El Hongo, El Cóndor y la carretera libre Tecate-La Rumorosa",
        temporada: "Invierno, de diciembre a febrero",
        icono: "snow",
        tono: "blue",
        clip: "frio",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2024/02003_TECATE_2024.rar",
      },
      {
        tipo: "incendio",
        titulo: "Incendios forestales",
        texto: "El fuego puede quemar cerros y llegar a las casas que están cerca",
        zonas: "Rancherías, zonas urbanas y áreas cerca de caminos",
        temporada: "En el estado, de mayo a noviembre",
        icono: "flame",
        tono: "gold",
        clip: "incendio",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2024/02003_TECATE_2024.rar",
      },
    ],
    enlaces: [{ label: "Ayuntamiento de Tecate", href: "https://tecate.gob.mx/" }],
  },
  {
    id: "ensenada",
    zona: "Ensenada",
    nombre: "Ensenada",
    sep: "Ensenada",
    centro: [31.8667, -116.5964],
    caja: [-116.95, 32.2, -115.4, 30.7],
    ayuntamiento: "https://www.ensenada.gob.mx/",
    proteccionCivilUrl: "https://proteccioncivilensenada.com/",
    atlas: {
      url: "https://atlasderiesgos.imipens.org/",
      label: "Atlas de Riesgos del IMIP Ensenada",
      nota: "Mayo de 2026",
      pdf: "https://proteccioncivilensenada.com/formatos/Atlas.pdf",
    },
    telefonos: telefonos({
      proteccionCivil: {
        numeros: ["646 173 9710"],
        tipo: "Oficina",
        detalle: "Ramírez Méndez y Narciso Mendoza s/n",
        fuente: "https://proteccioncivilensenada.com/",
      },
      bomberos: { numeros: ["646 120 5435"], tipo: "Oficina", fuente: GUIA_EDUCACION },
      cruzRoja: {
        numeros: ["646 174 4585", "646 175 9090", "646 176 7584"],
        tipos: ["Unidad Moderna", "Unidad Moderna", "Unidad Valle Dorado"],
        fuente: "https://cruzrojaensenada.org/ubicacion/",
      },
      psicologico: {
        numeros: ["646 173 4643"],
        tipo: "Orientación y citas",
        nombre: "Instituto Municipal de la Mujer",
        fuente: "https://www.ensenada.gob.mx/?p=31985",
      },
      policia: {
        numeros: ["646 182 3000"],
        tipo: "Oficina",
        nombre: "Seguridad Pública Municipal",
        fuente: "https://www.ensenada.gob.mx/?p=22711",
      },
      agua: {
        numeros: ["073", "646 177 2631", "646 177 2652", "646 177 2654"],
        tipo: "Reportes, 24 horas",
        nombre: "CESPE",
        whatsapp: "646 199 9936",
        detalle: "WhatsApp todos los días de 7 a 21 h",
        // CESPE quitó el aviso de su sitio: se enlaza la copia archivada (revisada el 22 de diciembre de 2026)
        fuente: "https://web.archive.org/web/20251009165550/https://www.cespe.gob.mx/public/cuenta-cespe-con-nuevo-numero-de-whatsapp-para-atencion-de-reportes",
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "INMUJERE Ensenada",
        numeros: ["646 173 4643"],
        tipo: "Orientación y acompañamiento psicológico",
        fuente: "https://www.ensenada.gob.mx/?p=25011",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026). No prueba que estén abiertos hoy.
    // Los que traen mapUrl salen del mapa de albergues de DIF BC (29/11/2026), con su punto.
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    refugios: [
      { name: "CDC DIF Floresta", address: "Av. Floresta 330, col. Obrera", lat: 31.861532, lng: -116.61588, aprox: true },
      { name: "CDC DIF Maneadero", address: "El Maneadero Parte Baja, Rodolfo Sánchez Taboada, C.P. 22790", lat: 31.721094, lng: -116.570967, aprox: true },
      { name: "Gimnasio de la Colonia Hidalgo, CART Ensenada", address: "Av. Diamante 2004, col. Hidalgo", lat: 31.858396, lng: -116.586551, aprox: true },
      { name: "Salón Social del Comisariado Ejidal de Chapultepec", address: "Av. Gral. Lázaro Cárdenas 211, Chapultepec", lat: 31.7814595, lng: -116.5993406, mapUrl: "https://maps.app.goo.gl/1FZXu7ijW1gjEzYq9" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        tipo: "inundacion",
        titulo: "Inundaciones por lluvia y arroyos",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Arroyos Guadalupe, El Gallo, Valle Dorado y Maneadero, Las Flores, San Francisquito y la parte baja de Márquez de León",
        temporada: "Lluvias de noviembre a marzo",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://imipens.org/situ/",
      },
      {
        tipo: "incendio",
        titulo: "Incendios forestales",
        texto: "El fuego puede quemar cerros y llegar a las casas que están cerca",
        zonas: "Sierra de Juárez, Sierra de San Pedro Mártir, Ejido Carmen Serdán y carretera Ensenada-Ojos Negros",
        temporada: "Verano y otoño",
        icono: "flame",
        tono: "gold",
        clip: "incendio",
        fuente: "https://www.ensenada.gob.mx/?p=28398",
      },
      {
        destacado: false,
        tipo: "santa-ana",
        titulo: "Vientos de Santa Ana",
        texto: "Viento caliente y seco que sopla fuerte y hace que el fuego crezca rápido",
        zonas: "Zona urbana y valles",
        temporada: "Octubre y noviembre, y otra vez en marzo y abril",
        icono: "cloud",
        tono: "blue",
        clip: "viento",
        fuente: "https://www.ensenada.gob.mx/?p=22170",
      },
      {
        destacado: false,
        tipo: "sismo",
        titulo: "Sismos",
        texto: "La tierra puede temblar en cualquier momento y sin aviso",
        zonas: "Todo el municipio",
        temporada: "En cualquier momento",
        icono: "hill",
        tono: "gold",
        clip: "sismo",
        fuente: "https://www.ensenada.gob.mx/?p=22881",
      },
      {
        tipo: "tsunami",
        titulo: "Tsunami de origen lejano",
        texto: "Después de un sismo muy fuerte el mar puede subir con olas grandes en estas zonas de la costa",
        zonas: "Bahía de Todos Santos, La Salina, Baja Mar, San Diego, Punta Santo Tomás, Bocana de Santo Tomás y Puerto San Isidro",
        icono: "wave",
        tono: "blue",
        clip: "tsunami",
        fuente: "https://imipens.org/situ/",
      },
    ],
    enlaces: [
      { label: "Ayuntamiento de Ensenada", href: "https://www.ensenada.gob.mx/" },
      { label: "Protección Civil Ensenada", href: "https://proteccioncivilensenada.com/" },
    ],
  },
  {
    id: "mexicali",
    zona: "Mexicali",
    nombre: "Mexicali",
    sep: "Mexicali",
    centro: [32.6245, -115.4523],
    caja: [-116.05, 32.72, -114.7, 31.6],
    ayuntamiento: "https://www.mexicali.gob.mx/portalmexicali",
    proteccionCivilUrl: null,
    atlas: { url: GEOVISOR_MEXICALI, label: "Geovisor de riesgos del IMIP Mexicali" },
    telefonos: telefonos({
      proteccionCivil: {
        numeros: ["686 554 9211"],
        tipo: "Oficina",
        detalle: "Lunes a viernes de 8 a 15 h",
        fuente: "https://www.mexicali.gob.mx/webpub/tramites/Tramite/Formato/151",
      },
      bomberos: {
        numeros: ["686 561 8212"],
        tipo: "Dirección",
        detalle: "Blvd. Lázaro Cárdenas 1601",
        fuente: "https://mexicali.gob.mx/portalmexicali/dependencia/bomberos",
      },
      cruzRoja: {
        numeros: ["686 563 6901", "686 563 6900"],
        tipos: ["General", "Ambulancia"],
        fuente: "https://cruzrojamexicali.org/",
      },
      psicologico: {
        numeros: ["686 568 4742", "686 568 4723"],
        tipo: "Citas",
        detalle: "Lunes a viernes de 8 a 17 h",
        nombre: "DIF, atención psicológica",
        fuente: DIF_PSICOLOGIA,
      },
      policia: {
        numeros: ["686 558 1200"],
        tipo: "Oficina",
        nombre: "Seguridad Pública Municipal",
        fuente: "https://www.mexicali.gob.mx/portalmexicali/dependencia/dspm",
      },
      agua: {
        numeros: ["073", "686 564 6101"],
        tipos: ["Reportes, 24 horas", "Reportes, 24 horas"],
        nombre: "CESPM",
        whatsapp: "686 569 8020",
        fuente: "https://retys.bajacalifornia.gob.mx/Portal/TyS/537?perfilId=4",
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "Instituto Municipal de la Mujer (IMMM)",
        numeros: ["686 558 1600"],
        tipo: "Oficina, ext. 4015",
        fuente: "https://www.mexicali.gob.mx/inmujer/quienes.html",
      },
      {
        nombre: "Centro de Justicia para las Mujeres (CEJUM)",
        numeros: ["686 844 6183", "686 722 1386"],
        tipos: ["Oficina", "Móvil"],
        detalle: "Su página dice que atiende las 24 horas todos los días",
        fuente: "https://www.bajacalifornia.gob.mx/cejum/quienessomos/contactanos",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026). No prueba que estén abiertos hoy.
    // Los que traen mapUrl salen del mapa de albergues de DIF BC (29/11/2026), con su punto.
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    refugios: [
      { name: "Punto Eco DIF BC", address: "Parque Vicente Guerrero, Blvd. Adolfo López Mateos y Alfonso Esquer Sandez s/n, col. Industrial", lat: 32.654605, lng: -115.472372 },
      { name: "CDC Pilares Baja California DIF BC", address: "Av. Bahía de Todos los Santos y Av. San Luis Potosí 2000, col. Baja California", lat: 32.650815, lng: -115.508261, aprox: true },
      { name: "Albergue Peregrino", address: "Calzada de los Presidentes casi esquina con calle Ciudad Victoria", lat: 32.648458, lng: -115.481748, aprox: true },
      { name: "CDHI Delta-Oaxaca", address: "Av. Lázaro Cárdenas s/n, Estación Delta, Valle de Mexicali", lat: 32.353675, lng: -115.187105, aprox: true },
      { name: "CDHI Carranza", address: "Calle Hipólito Rentería entre General Gil Dardo Magaña y Av. Valentín Gómez, Valle de Mexicali", lat: 32.232222, lng: -115.167316, aprox: true },
      { name: "Salón Ejidal del Ejido Nayarit", address: "Blvd. Lázaro Cárdenas frente al parque del Ejido Nayarit, Valle de Mexicali", lat: 32.583326, lng: -115.44257, aprox: true },
      { name: "CDC Guadalupe Victoria (km 43)", address: "Calle de las Orquídeas y Vicente Guerrero s/n, Guadalupe Victoria", lat: 32.2875982, lng: -115.1027085, mapUrl: "https://maps.app.goo.gl/TeDJwmJN4iAvm2xS7" },
      { name: "CDC Melchor Ocampo", address: "Río Presidio, col. Lázaro Cárdenas", lat: 32.6212115, lng: -115.4231899, mapUrl: "https://maps.app.goo.gl/PJa6R6NTYkdaURmYA" },
      { name: "CDC Michoacán de Ocampo", address: "Carretera Estatal 2 s/n, Ejido Michoacán de Ocampo", lat: 32.4615139, lng: -115.3004415, mapUrl: "https://maps.app.goo.gl/zisvFhr69cjkGaeJ8" },
      { name: "CDC Santa Isabel", address: "Calle del Sol y Urano, col. Santa Isabel", lat: 32.6289873, lng: -115.5760305, mapUrl: "https://maps.app.goo.gl/gfV749PSs7EC6rhX8" },
      { name: "Unidad Deportiva y Sala de Usos Múltiples Bellavista", address: "Av. Celaya, col. Bellavista", lat: 32.653038, lng: -115.4812062, mapUrl: "https://maps.app.goo.gl/F59JxBK7EU6dM1ZX7" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        tipo: "calor",
        titulo: "Calor extremo",
        texto: "Hace tanto calor que puede hacer daño a la salud",
        zonas: "Ciudad y valle, sobre todo la periferia y las zonas nuevas",
        temporada: "Verano, sobre todo julio y agosto",
        icono: "sun",
        tono: "gold",
        clip: "calor",
        fuente: "https://www.mexicali.gob.mx/transparencia/administracion/atlas/pdf/2.pdf",
        antiguedad: "Atlas de 2011",
      },
      {
        tipo: "sismo",
        titulo: "Sismos",
        texto: "La tierra puede temblar en cualquier momento y sin aviso",
        zonas: "Ciudad y valle. Las localidades más vulnerables son Guadalupe Victoria, Oviedo Mota, Hermosillo, Delta, Ciudad Coahuila y Benito Juárez",
        icono: "hill",
        tono: "gold",
        clip: "sismo",
        fuente: "https://www.mexicali.gob.mx/transparencia/administracion/atlas/pdf/1.pdf",
        antiguedad: "Atlas de 2011",
      },
      {
        destacado: false,
        tipo: "inundacion",
        titulo: "Inundaciones",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Cerca de los ríos Nuevo, Colorado y Hardy y de los canales de riego, al sur y oriente del valle",
        temporada: "De julio a septiembre y de noviembre a abril",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://www.mexicali.gob.mx/transparencia/administracion/atlas/pdf/2.pdf",
        antiguedad: "Atlas de 2011",
      },
      {
        tipo: "tolvanera",
        titulo: "Vientos fuertes y tolvaneras",
        texto: "El viento fuerte levanta polvo y tierra, y cuesta ver y respirar",
        zonas: "Ciudad y valle",
        temporada: "Sobre todo invierno y primavera, y en verano por tormentas",
        icono: "cloud",
        tono: "blue",
        clip: "tolvanera",
        fuente: "https://www.mexicali.gob.mx/transparencia/administracion/atlas/pdf/2.pdf",
        antiguedad: "Atlas de 2011",
      },
    ],
    enlaces: [{ label: "Ayuntamiento de Mexicali", href: "https://www.mexicali.gob.mx/portalmexicali" }],
  },
  {
    id: "san-quintin",
    zona: "San Quintín",
    nombre: "San Quintín",
    sep: "San Quintín",
    centro: [30.5603, -115.9386],
    caja: [-116.3, 31.0, -112.7, 28.0],
    ayuntamiento: "https://www.sanquintin.gob.mx/",
    proteccionCivilUrl: null,
    atlas: null,
    // Protección Civil y Bomberos no tienen un número confirmado. El 616 166 1000 es el conmutador
    // del C5 estatal y el 616 598 0027 es de Sindicatura: ninguno se usa aquí.
    telefonos: telefonos({
      cruzRoja: {
        numeros: ["616 165 3637"],
        tipo: "Oficina",
        porConfirmar: true,
        fuente: "https://s3.amazonaws.com/assets.cruzrojamexicana.org.mx/froala/archivo_TueApr2800cr35cr02UTC2020_1.pdf",
      },
      psicologico: {
        numeros: ["616 166 5560", "616 166 5761"],
        tipo: "Citas",
        detalle: "Lunes a viernes de 8 a 17 h",
        nombre: "DIF, atención psicológica",
        fuente: DIF_PSICOLOGIA,
      },
      agua: {
        numeros: ["073", "646 177 2631", "646 177 2652", "646 177 2654", "616 166 2395"],
        tipo: "Reportes, 24 horas",
        nombre: "CESPE",
        whatsapp: "646 199 9936",
        detalle: "WhatsApp todos los días de 7 a 21 h. Sucursal de lunes a viernes de 8 a 17 h y sábado de 9 a 13 h",
        fuente: "https://retys.bajacalifornia.gob.mx/Portal/TyS/843?temaId=10",
        tipos: ["Reportes, 24 horas", "Reportes, 24 horas", "Reportes, 24 horas", "Reportes, 24 horas", "Sucursal Vicente Guerrero, oficina"],
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "Centro de Justicia para las Mujeres (CEJUM)",
        numeros: ["616 596 3960", "616 119 6463"],
        tipos: ["Oficina", "Móvil"],
        detalle: "Su página dice que atiende las 24 horas todos los días",
        fuente: "https://www.bajacalifornia.gob.mx/cejum/quienessomos/contactanos",
      },
      {
        nombre: "Secretaría de las Mujeres",
        numeros: ["616 165 1899"],
        tipo: "Sede San Quintín",
        fuente: "https://bajacalifornia.gob.mx/mujeres/Conocenos/Ubicaciones",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026). No prueba que estén abiertos hoy.
    // Los que traen mapUrl salen del mapa de albergues de DIF BC (29/11/2026), con su punto.
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    refugios: [
      { name: "Delegación Camalú, Escuela Secundaria 105", address: "Av. Emiliano Zapata, Camalú", lat: 30.840079, lng: -116.064194 },
      { name: "Iglesia Monte Horeb", address: "Av. Paralelo 28 núm. 27" },
      { name: "Delegación Vicente Guerrero, Iglesia La Misión", address: "Calle Vicente Guerrero, Vicente Guerrero", lat: 30.730048, lng: -115.988224, aprox: true },
      { name: "Delegación San Quintín, Iglesia Corazón Ferviente (antes Metodista)", address: "Poblado El Papalote", lat: 30.470764, lng: -115.917998, aprox: true },
      { name: "Delegación El Rosario, Salón DIF", address: "El Rosario de Abajo, col. Los Duarte", lat: 30.05877, lng: -115.724921, aprox: true },
      { name: "Asociación Pesquera Regasa Núm. 2 SPR de RL", address: "El Rosario de Abajo, col. Los Duarte", lat: 30.05877, lng: -115.724921, aprox: true },
      { name: "CEMSAD del Rosario", address: "El Rosario de Arriba, col. Misión", lat: 30.059378, lng: -115.726678 },
      { name: "Gimnasio de Usos Múltiples", address: "El Rosario de Arriba, col. Misión", lat: 30.05877, lng: -115.724921, aprox: true },
      { name: "Delegación Punta Prieta, Telesecundaria Valentín Gómez Farías 30", address: "Santa Rosalita", lat: 28.667984, lng: -114.235468 },
      { name: "Escuela Primaria Miguel Hidalgo y Costilla", address: "Santa Rosalita", lat: 28.667984, lng: -114.235468 },
      { name: "Escuela Primaria Xicoténcatl Leyva Alemán", address: "", lat: 28.634653, lng: -114.016194 },
      { name: "Escuela Primaria General Lázaro Cárdenas", address: "Punta Prieta", lat: 28.929792, lng: -114.154916 },
      { name: "Delegación Villa Jesús María, Escuela Secundaria 91", address: "Villa Jesús María", lat: 28.281353, lng: -114.00071, aprox: true },
      { name: "Escuela Primaria Ignacio Zaragoza", address: "Villa Jesús María", lat: 28.281986, lng: -114.001649 },
      { name: "Clínica de la Mancha", address: "El Barril, Villa Jesús María" },
      { name: "Delegación Bahía de los Ángeles", address: "Poblado Bahía de los Ángeles", lat: 28.949451, lng: -113.561039, aprox: true },
      { name: "Primaria Benito Juárez", address: "Poblado Bahía de los Ángeles", lat: 28.947209, lng: -113.560397 },
      { name: "Salón Ejidal Tierra y Libertad", address: "Poblado Bahía de los Ángeles", lat: 28.949451, lng: -113.561039, aprox: true },
      { name: "Delegación El Mármol, Escuela Primaria Revolución", address: "Cataviña", lat: 29.733315, lng: -114.719171 },
      { name: "Los Olivos", address: "Camino hacia Molino Viejo, El Rosario", lat: 30.0383618, lng: -115.7441247, mapUrl: "https://maps.app.goo.gl/39UPj3cm5UYnMjLeA" },
      { name: "Primaria Maestro José Vasconcelos", address: "Ejido Nuevo Uruapan, El Rosario", lat: 30.0707046, lng: -115.7182705, mapUrl: "https://maps.app.goo.gl/mFhuWs5GyrYsHjv18" },
      // Sin punto: DIF dice El Rosario de Abajo pero su punto cae en Bahía de los Ángeles
      { name: "Primaria Padre Salvatierra", address: "El Rosario de Abajo" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        destacado: false,
        tipo: "inundacion",
        titulo: "Inundaciones",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Costa de San Quintín y Bahía de los Ángeles, y los arroyos Santo Domingo y San Simón",
        temporada: "Invierno por tormentas, también con ciclones",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2011/02001_ENSENADA_2011.PDF",
        antiguedad: "Dato histórico de 2012",
      },
      {
        tipo: "sequia",
        titulo: "Sequía",
        texto: "Pasa mucho tiempo sin llover y falta agua para el campo",
        zonas: "Zonas agrícolas de Camalú, Vicente Guerrero y San Quintín",
        icono: "leaf",
        tono: "gold",
        clip: "sequia",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2011/02001_ENSENADA_2011.PDF",
        antiguedad: "Dato histórico de 2012",
      },
      {
        tipo: "sismo",
        titulo: "Sismos",
        texto: "La tierra puede temblar en cualquier momento y sin aviso",
        zonas: "Alrededores de Bahía de los Ángeles",
        icono: "hill",
        tono: "gold",
        clip: "sismo",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2011/02001_ENSENADA_2011.PDF",
        antiguedad: "Dato histórico de 2012",
      },
      {
        tipo: "tsunami",
        titulo: "Tsunami",
        texto: "Después de un sismo muy fuerte el mar puede subir con olas grandes en estas zonas de la costa",
        zonas: "Costa de Vicente Guerrero a San Quintín y Bahía de los Ángeles",
        icono: "wave",
        tono: "blue",
        clip: "tsunami",
        fuente: "https://rmgir.proyectomesoamerica.org/AtlasMunPDF/2011/02001_ENSENADA_2011.PDF",
        antiguedad: "Dato histórico de 2012",
      },
    ],
    enlaces: [{ label: "Ayuntamiento de San Quintín", href: "https://www.sanquintin.gob.mx/" }],
  },
  {
    id: "san-felipe",
    zona: "San Felipe",
    nombre: "San Felipe",
    sep: "San Felipe",
    centro: [31.0256, -114.837],
    caja: [-115.4, 31.7, -114.1, 29.5],
    ayuntamiento: "https://sanfelipe.gob.mx/",
    proteccionCivilUrl: null,
    atlas: { url: GEOVISOR_MEXICALI, label: "Geovisor de riesgos del IMIP Mexicali", nota: "San Felipe usa el atlas de Mexicali" },
    telefonos: telefonos({
      proteccionCivil: {
        numeros: ["686 577 1182"],
        tipo: "Oficina",
        nombre: "Protección Civil y Bomberos",
        conjunto: true,
        detalle: "Av. Mar Blanco 759, Zona Centro",
        fuente: "https://dl.sanfelipe.gob.mx/transparencia/Pagina/Directorio%20General.pdf",
      },
      bomberos: {
        numeros: ["686 577 1182"],
        tipo: "Oficina",
        nombre: "Protección Civil y Bomberos",
        conjunto: true,
        detalle: "Av. Mar Blanco 759, Zona Centro",
        fuente: "https://dl.sanfelipe.gob.mx/transparencia/Pagina/Directorio%20General.pdf",
      },
      cruzRoja: { numeros: ["686 577 1544"], tipo: "Oficina", fuente: "https://recuperacion-transparencia.sanfelipe.gob.mx/" },
      psicologico: {
        numeros: ["686 577 0895"],
        tipo: "Citas",
        detalle: "Lunes a viernes de 8 a 17 h",
        nombre: "DIF, atención psicológica",
        fuente: DIF_PSICOLOGIA,
      },
      policia: {
        numeros: ["686 577 1134"],
        tipo: "Oficina",
        nombre: "Seguridad Pública Municipal",
        fuente: "https://dl.sanfelipe.gob.mx/transparencia/Pagina/Directorio%20General.pdf",
      },
      agua: {
        numeros: ["073", "686 564 6101", "686 564 2610"],
        tipos: ["Reportes, 24 horas", "Reportes, 24 horas", "Centro de Atención San Felipe, oficina"],
        nombre: "CESPM",
        whatsapp: "686 569 8020",
        fuente: "https://cespm.gob.mx/centros-atencion",
        detalle: "Centro de Atención en carretera al Aeropuerto s/n, de lunes a viernes de 8 a 15 h y sábado de 9 a 12 h",
      },
    }),
    // Atención a mujeres en situación de violencia (oficinas y centros, no líneas de emergencia)
    mujeres: [
      {
        nombre: "Atención Integral a la Mujer",
        numeros: ["686 598 8588"],
        tipo: "Secretaría de las Mujeres, sede San Felipe",
        fuente: "https://bajacalifornia.gob.mx/mujeres/Conocenos/Ubicaciones",
      },
    ],
    // Se usaron como refugio en octubre de 2026 (ZETA, 29/10/2026). No prueba que estén abiertos hoy.
    // Los que traen mapUrl salen del mapa de albergues de DIF BC (29/11/2026), con su punto.
    // Coordenadas: docs/refugios-coordenadas.md (aprox: true es el poblado o la calle, no el edificio)
    refugios: [
      { name: "Salón Social Ejidal Plan Nacional Agrario", address: "Calle Independencia M. 25", lat: 31.081313, lng: -114.888239, aprox: true },
      { name: "COBACH Plantel San Felipe", address: "Calle de los Pinos 601" },
      { name: "Escuela Primaria Jaime Nuño", address: "Calle Acapulco 69", lat: 31.026102, lng: -114.835333 },
      { name: "Casa de la Cultura (DIDAC)", address: "Calzada Chetumal s/n, col. Los Arcos", lat: 31.028363, lng: -114.8506991, mapUrl: "https://maps.app.goo.gl/ViDhwMs4AZW9DLpd8" },
      { name: "DIF Municipal San Felipe", address: "Calle Naranjos esq. Isla de Mindanao s/n", lat: 31.0330237, lng: -114.8522078, mapUrl: "https://maps.app.goo.gl/4S8TaHEoAxQtWAaP7" },
      { name: "Escuela Primaria Jesús Reyes Heroles", address: "Ejido Delicias", lat: 30.8073514, lng: -114.7408705, mapUrl: "https://maps.app.goo.gl/ZPxXor7A8CtHxDe97" },
      { name: "Salón Social Ejido Matomi", address: "Ejido Matomi", lat: 30.4572881, lng: -115.0831037, mapUrl: "https://maps.app.goo.gl/HxCg3fmfHfWqsA318" },
    ],
    // Riesgos naturales (consulta del 27/11/2026). Sin temporada cuando la fuente no la da.
    riesgos: [
      {
        tipo: "calor",
        titulo: "Calor extremo",
        texto: "Hace tanto calor que puede hacer daño a la salud",
        zonas: "Puerto y costa del Golfo de California",
        temporada: "Verano, julio es el mes más caliente",
        icono: "sun",
        tono: "gold",
        clip: "calor",
        fuente: "https://transparencia.sanfelipe.gob.mx/wp-content/uploads/2022/09/Atlas-de-riesgo.pdf",
        antiguedad: "Atlas de Mexicali de 2011",
      },
      {
        tipo: "sismo",
        titulo: "Sismos",
        texto: "La tierra puede temblar en cualquier momento y sin aviso",
        zonas: "Área urbana del puerto, con viviendas más vulnerables al noreste",
        icono: "hill",
        tono: "gold",
        clip: "sismo",
        fuente: "https://transparencia.sanfelipe.gob.mx/wp-content/uploads/2022/09/Atlas-de-riesgo.pdf",
        antiguedad: "Atlas de Mexicali de 2011",
      },
      {
        tipo: "tsunami",
        titulo: "Tsunami (escenario de peligro)",
        texto: "Después de un sismo muy fuerte el mar puede subir con olas grandes en estas zonas de la costa",
        zonas: "Campo Jalisco, Cantú Cove, colonia Francisco Villa, Punta Estrella, Villas de Cortez y La Ponderosa",
        icono: "wave",
        tono: "blue",
        clip: "tsunami",
        fuente: "https://transparencia.sanfelipe.gob.mx/wp-content/uploads/2022/09/Atlas-de-riesgo.pdf",
        antiguedad: "Atlas de Mexicali de 2011",
      },
      {
        destacado: false,
        tipo: "inundacion",
        titulo: "Inundaciones por crecida de arroyos",
        texto: "El agua de la lluvia y de los arroyos puede llenar calles y casas muy rápido",
        zonas: "Arroyos del puerto",
        temporada: "En tormentas",
        icono: "wave",
        tono: "green",
        clip: "inundacion",
        fuente: "https://transparencia.sanfelipe.gob.mx/wp-content/uploads/2022/09/Atlas-de-riesgo.pdf",
        antiguedad: "Atlas de Mexicali de 2011",
      },
    ],
    enlaces: [{ label: "Ayuntamiento de San Felipe", href: "https://sanfelipe.gob.mx/" }],
  },
];

export const DEFAULT_MUNICIPIO = "tijuana";

const plano = (text) =>
  String(text ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .trim();

// Acepta el id ("san-quintin"), el nombre de zonas.js ("San Quintín") o el de la SEP ("Playas de Rosarito").
export function buscarMunicipio(valor) {
  const key = plano(valor);
  if (!key) return null;
  return municipios.find((m) => m.id === key || plano(m.zona) === key || plano(m.sep) === key) ?? null;
}

export const municipioPorDefecto = () => buscarMunicipio(DEFAULT_MUNICIPIO);
export const esTijuana = (m) => m?.id === "tijuana";

// Teléfono local con respaldo: si el municipio no lo tiene, se da el 911 y un aviso.
// Nunca se cae al número de Tijuana.
export function telefono(m, clave) {
  const dato = m?.telefonos?.[clave];
  if (dato?.numeros?.length) return { ...dato, falta: false, aviso: "" };
  return {
    numeros: ["911"],
    fuente: null,
    falta: true,
    aviso: `Aún no tenemos este número para ${m?.nombre ?? "tu municipio"}, en emergencia llama al 911`,
  };
}

// Números con su tipo, para mostrarlos como "686 563 6900 · Ambulancia"
export function llamadas(dato) {
  if (!dato || dato.falta) return [];
  return dato.numeros.map((numero, i) => ({
    numero,
    tipo: [dato.tipos?.[i] ?? dato.tipo, dato.porConfirmar ? "por confirmar" : ""].filter(Boolean).join(", "),
  }));
}

// Riesgos naturales del municipio. Tijuana conserva sus tres tarjetas de siempre (data.js, risks)
// con sus zonas del atlas 2024, y suma las de su lista. La temporada solo sale si la fuente la da.
const ATLAS_TIJUANA = "https://implan.tijuana.gob.mx/pdf/atlas/ATLASV2024.pdf";
const TIJUANA_BASE = {
  lluvia: {},
  deslave: {
    zonas: "Sobre todo las delegaciones San Antonio de los Buenos y Sánchez Taboada",
    temporada: "Con las lluvias",
    fuente: ATLAS_TIJUANA,
  },
  inundacion: {
    zonas: "Cuencas Los Laureles, México Lindo, Nido de las Águilas, Las Torres y el tributario Alamar",
    temporada: "Temporada de lluvias, con vigilancia de noviembre a marzo",
    fuente: "https://proteccioncivil.tijuana.gob.mx/pdf/progespecificos/PMC-RiesgosHidrometeorologicos_11-2026.pdf",
  },
};
// Los 3 riesgos más significativos de cada municipio, en este orden. Los demás se quedan en la
// lista con destacado: false por si se usan después.
export const RIESGOS_DESTACADOS = {
  tijuana: ["lluvia", "deslave", "inundacion"],
  rosarito: ["deslave", "inundacion", "tsunami"],
  tecate: ["frio", "incendio", "deslave"],
  ensenada: ["inundacion", "incendio", "tsunami"],
  mexicali: ["calor", "sismo", "tolvanera"],
  "san-quintin": ["sequia", "sismo", "tsunami"],
  "san-felipe": ["calor", "sismo", "tsunami"],
};
export function riesgosDe(m) {
  const orden = RIESGOS_DESTACADOS[m?.id] ?? [];
  return todosLosRiesgos(m)
    .filter((r) => r.destacado !== false)
    .sort((a, b) => orden.indexOf(a.tipo) - orden.indexOf(b.tipo));
}
export function todosLosRiesgos(m) {
  const propios = m?.riesgos ?? [];
  if (!esTijuana(m)) return propios;
  const base = risks.map((item) => ({
    tipo: item.clip,
    titulo: item.title,
    texto: item.text,
    icono: item.icon,
    tono: item.tone,
    clip: item.clip,
    ...TIJUANA_BASE[item.clip],
  }));
  return [...base, ...propios];
}

// Estaciones de data.js del municipio. Las que no traen city son de Tijuana.
export const estacionesDe = (m, lista) => lista.filter((item) => (item.city ?? "Tijuana") === m.zona);

// Textos generales con el nombre del municipio
export function textos(m) {
  const nombre = m?.nombre ?? "Tijuana";
  return {
    titulo: `${nombre} se prepara para El Niño`,
    lugar: `${nombre}, Baja California`,
    elNino: `El Niño en ${nombre}`,
    riesgos: `Qué puede pasar en ${nombre}`,
    compartir: `Prepárate para las lluvias de El Niño en ${nombre}`,
    familias: `familias de ${nombre}`,
  };
}

// Lista de datos que faltan por municipio (para el equipo)
export function faltantes() {
  return municipios.map((m) => ({
    id: m.id,
    faltan: [
      ...Object.entries(m.telefonos)
        // El Escuadrón Violeta solo existe en Tijuana, y Tijuana ya tiene el 075 y las líneas de apoyo
        .filter(([clave, dato]) => !dato?.numeros?.length && clave !== "violeta" && !(clave === "psicologico" && m.id === "tijuana"))
        .map(([clave]) => clave),
      ...(m.ayuntamiento ? [] : ["ayuntamiento"]),
      ...(m.atlas ? [] : ["atlas"]),
    ],
  }));
}
