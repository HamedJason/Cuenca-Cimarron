<script setup>
// Pantalla de bienvenida.
// La primera vez (sin municipio guardado) pregunta de dónde nos visitas: se toca el municipio
// en el mapa del estado o se detecta con la ubicación, y el sitio se muestra para ese lugar.
// La ubicación se convierte aquí en municipio (zonas.js). Al servidor solo va { municipio, zona, fecha }.
// Con municipio ya guardado es la entrada corta de siempre (sello, nombre y logos, 5 s),
// una vez por visita (sessionStorage). Siempre deja a la mano el 911.
import { ref, onMounted, onBeforeUnmount } from "vue";
import Icon from "./Icon.vue";
import MapaMunicipios from "./MapaMunicipios.vue";
import { aliados as partners } from "../data";
import { municipios, buscarMunicipio } from "../municipios";
import { zonaDe, OUTSIDE, ZONE_KEY } from "../zonas";
import { fijarMunicipio, municipio } from "../composables/useMunicipio";

const KEY = "cuenca.splash";
// Tiempo en pantalla de la entrada corta antes de desvanecerse (la salida dura 0.8 s más)
const DURATION = 4200;

function read(storage, key) {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}
function write(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch {
    /* sin almacenamiento: vuelve a salir en la siguiente carga */
  }
}

// En la administración, la configuración y la demo no se pregunta nada
const quiet = typeof window !== "undefined" && /^\/(admin|configurar|testeo_20nov|docente\/acceso|invitacion)/.test(window.location.pathname);
// Se pregunta si nadie ha elegido municipio ni contestado antes (también "Ahora no")
const ask = !quiet && !municipio.value && !read(localStorage, ZONE_KEY);
const open = ref(ask || (!quiet && read(sessionStorage, KEY) !== "1"));
const mode = ref(ask ? "elegir" : "entrada");
const chosen = ref(null);
const locating = ref(false);
const note = ref("");
let timer;

function close() {
  if (!open.value) return;
  open.value = false;
  document.documentElement.classList.remove("splash-open");
  write(sessionStorage, KEY, "1");
}

async function sendZone(result) {
  try {
    await fetch("/api/visitas/zona", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...result, fecha: new Date().toISOString().slice(0, 10) }),
      keepalive: true,
    });
  } catch {
    // Si falla no pasa nada: el sitio sigue igual.
  }
}

// Ya con municipio: se marca en el mapa un momento y se entra al sitio de ese lugar
function enter(id) {
  const found = fijarMunicipio(id);
  if (!found) return;
  chosen.value = found.id;
  write(localStorage, ZONE_KEY, "listo");
  clearTimeout(timer);
  timer = setTimeout(close, 900);
}

function choose(id) {
  const found = buscarMunicipio(id);
  if (!found) return;
  // En Tijuana se cuenta por delegación y eso solo sale con la ubicación, así que a mano solo se cuentan los demás
  if (found.id !== "tijuana") sendZone({ municipio: found.zona, zona: found.zona });
  enter(found.id);
}

function detect() {
  note.value = "";
  if (!("geolocation" in navigator)) {
    note.value = "Este navegador no puede dar tu ubicación. Toca tu municipio en el mapa";
    return;
  }
  locating.value = true;
  navigator.geolocation.getCurrentPosition(
    (position) => {
      locating.value = false;
      const result = zonaDe(position.coords.latitude, position.coords.longitude);
      sendZone(result);
      if (result.municipio === OUTSIDE) {
        note.value = "Estás fuera de Baja California. Elige el municipio que quieres ver";
        return;
      }
      enter(result.municipio);
    },
    (error) => {
      locating.value = false;
      note.value =
        error?.code === 1
          ? "No diste permiso para usar tu ubicación. Toca tu municipio en el mapa"
          : "No pudimos saber dónde estás. Toca tu municipio en el mapa";
    },
    { enableHighAccuracy: false, timeout: 15000, maximumAge: 3600000 },
  );
}

// "Ahora no": se ve el sitio de Tijuana y se puede cambiar en la barra de arriba
function later() {
  write(localStorage, ZONE_KEY, "no");
  close();
}

onMounted(() => {
  if (!open.value) return;
  document.documentElement.classList.add("splash-open");
  if (mode.value === "entrada") timer = setTimeout(close, DURATION);
});
onBeforeUnmount(() => {
  clearTimeout(timer);
  document.documentElement.classList.remove("splash-open");
});
</script>
<template>
  <Transition name="splash">
    <div
      v-if="open"
      :class="['splash', { 'is-choose': mode === 'elegir' }]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="splash-title"
    >
      <div v-if="mode === 'elegir'" class="splash-card welcome-card">
        <div class="welcome-head">
          <img class="welcome-seal" src="/brand/cuenca/sello-480.webp" alt="" width="96" height="96" />
          <div>
            <p class="wordmark welcome-name">Cuenca Cimarrona</p>
            <h2 id="splash-title" class="welcome-title">¿De dónde nos visitas?</h2>
            <p class="welcome-lead">Toca tu municipio y te mostramos los teléfonos, refugios y riesgos de tu lugar</p>
          </div>
        </div>
        <div class="welcome-body">
          <div class="welcome-map">
            <MapaMunicipios :selected="chosen" @choose="choose" />
          </div>
          <div class="welcome-side">
            <button class="button primary welcome-locate cta" type="button" :disabled="locating" @click="detect">
              <Icon name="pin" :size="22" /> {{ locating ? "Buscando dónde estás…" : "Usar mi ubicación" }}
            </button>
            <p class="welcome-privacy">Solo usamos tu municipio, nunca guardamos tu ubicación exacta</p>
            <p v-if="note" class="welcome-note" role="status">{{ note }}</p>
            <p class="welcome-or">o elige de la lista</p>
            <ul class="welcome-list">
              <li v-for="m in municipios" :key="m.id">
                <button type="button" :class="['welcome-option', { on: chosen === m.id }]" :aria-pressed="chosen === m.id" @click="choose(m.id)">
                  <Icon v-if="chosen === m.id" name="check" :size="18" />{{ m.nombre }}
                </button>
              </li>
            </ul>
            <button class="text-link welcome-later" type="button" @click="later">Ahora no</button>
          </div>
        </div>
        <div class="welcome-partners">
          <p class="splash-lead">Una colaboración entre</p>
          <ul class="splash-partners is-small">
            <li
              v-for="(partner, i) in partners"
              :key="partner.name"
              :class="{ 'is-wide': partner.wide, 'is-gov': partner.gov }"
              :style="{ '--i': i }"
            >
              <img :src="partner.src" :alt="partner.name" :title="partner.name" :width="partner.w" :height="partner.h" decoding="async" />
            </li>
          </ul>
        </div>
      </div>
      <div v-else class="splash-card">
        <img
          class="splash-seal"
          src="/brand/cuenca/sello-480.webp"
          alt=""
          width="180"
          height="180"
        />
        <h2 id="splash-title" class="wordmark splash-name">Cuenca Cimarrona</h2>
        <span class="splash-line" aria-hidden="true"></span>
        <p class="splash-lead">es una colaboración entre</p>
        <ul class="splash-partners">
          <li
            v-for="(partner, i) in partners"
            :key="partner.name"
            :class="{ 'is-wide': partner.wide, 'is-gov': partner.gov }"
            :style="{ '--i': i }"
          >
            <img
              :src="partner.src"
              :alt="partner.name"
              :title="partner.name"
              :width="partner.w"
              :height="partner.h"
              decoding="async"
            />
          </li>
        </ul>
      </div>
      <a class="splash-911" href="tel:911"
        ><Icon name="phone" :size="18" /> ¿Emergencia? Llama al 911</a
      >
    </div>
  </Transition>
</template>
