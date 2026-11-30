<script setup>
// Aviso de lluvias en el inicio: lo esencial a la vista y el detalle técnico al expandir.
// Va como franja en la página y no como ventana: así no tapa el 911 ni se suma a la
// bienvenida y a la pregunta de ubicación, y quien vuelve al inicio lo sigue viendo.
// Se oculta solo cuando pasa la fecha de `until`.
import { computed, ref } from "vue";
import Icon from "./Icon.vue";
import { weatherAlert as alert } from "../data";

const now = new Date();
const visible = now >= new Date(alert.from) && now < new Date(alert.until);
const open = ref(false);

// Fecha local en AAAA-MM-DD para marcar "Hoy" en la tira de días
const pad = (n) => String(n).padStart(2, "0");
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
const tomorrowDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
const tomorrow = `${tomorrowDate.getFullYear()}-${pad(tomorrowDate.getMonth() + 1)}-${pad(tomorrowDate.getDate())}`;
const dayTag = (date) => (date === today ? "Hoy" : date === tomorrow ? "Mañana" : "");

const whatsappHref = computed(
  () => `https://wa.me/52${alert.whatsapp.replace(/\D/g, "")}`,
);
</script>

<template>
  <section
    v-if="visible"
    class="weather-alert"
    aria-labelledby="titulo-aviso-lluvias"
  >
    <div class="wrap">
      <div class="wa-card" :class="{ 'is-open': open }">
        <div class="wa-main">
          <span class="wa-badge" aria-hidden="true"><Icon name="cloud" :size="34" /></span>
          <div class="wa-text">
            <p class="wa-kicker">
              <Icon name="bell" :size="16" /> Aviso de Protección Civil BC
            </p>
            <h2 id="titulo-aviso-lluvias">{{ alert.title }}</h2>
            <p class="wa-lead">{{ alert.lead }}</p>
          </div>
        </div>

        <ol class="wa-days" aria-label="Días con lluvia">
          <li
            v-for="day in alert.days"
            :key="day.date"
            :class="{ 'is-peak': day.peak, 'is-today': day.date === today }"
          >
            <span class="wa-day-name">{{ day.short }}</span>
            <span class="wa-day-label">{{ day.label }}</span>
            <span v-if="dayTag(day.date)" class="wa-day-tag">{{ dayTag(day.date) }}</span>
          </li>
        </ol>

        <div class="wa-actions">
          <button
            class="button wa-toggle"
            type="button"
            :aria-expanded="open"
            aria-controls="aviso-lluvias-detalle"
            @click="open = !open"
          >
            {{ open ? "Ocultar detalles" : "Pronóstico y qué hacer" }}
            <Icon name="chevron" :size="20" class="wa-chevron" />
          </button>
          <a
            class="button wa-shelter"
            :href="alert.sheltersUrl"
            target="_blank"
            rel="noopener"
            ><Icon name="pin" :size="20" /> Buscar refugio cercano</a
          >
        </div>

        <div id="aviso-lluvias-detalle" class="wa-detail" :inert="!open">
          <div class="wa-detail-inner">
            <h3 class="wa-subtitle">Pronóstico</h3>
            <ul class="wa-forecast">
              <li v-for="item in alert.forecast" :key="item.label">
                <span class="wa-f-icon" aria-hidden="true"><Icon :name="item.icon" :size="26" /></span>
                <span class="wa-f-text">
                  <strong>{{ item.value }}</strong>
                  <span>{{ item.label }}</span>
                </span>
              </li>
            </ul>

            <h3 class="wa-subtitle">Qué hacer</h3>
            <ul class="wa-todo">
              <li v-for="item in alert.actions" :key="item">
                <span class="wa-check" aria-hidden="true"><Icon name="check" :size="18" /></span>
                {{ item }}
              </li>
            </ul>

            <h3 class="wa-subtitle">Si necesitas dónde quedarte</h3>
            <div class="wa-help">
              <a :href="alert.sheltersUrl" target="_blank" rel="noopener" class="wa-help-link">
                <Icon name="map" :size="22" />
                <span><strong>Mapa de albergues y refugios</strong><small>DIF Baja California · los 7 municipios</small></span>
              </a>
              <a :href="whatsappHref" target="_blank" rel="noopener" class="wa-help-link">
                <Icon name="phone" :size="22" />
                <span><strong>WhatsApp {{ alert.whatsapp }}</strong><small>Pide información de refugios</small></span>
              </a>
              <a href="tel:911" class="wa-help-link is-911">
                <Icon name="phone" :size="22" />
                <span><strong>911</strong><small>Si alguien está en peligro</small></span>
              </a>
            </div>

            <p class="wa-source">Fuente: {{ alert.source }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
