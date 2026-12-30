<script setup>
// Invita a descargar "CimAlert", la app de la UABC para reportar y consultar riesgos por el clima.
// Textos y logo salen del cartel oficial (diciembre de 2026).
// Es para todo el estado: sale en todos los municipios, no solo en Tijuana.
// En iPhone todavía no está: cuando salga, el aviso "Próximamente" se cambia por su enlace y su QR.
import QrCode from "./QrCode.vue";
import { storeIcons } from "../storeIcons";

const android = "https://play.google.com/store/apps/details?id=com.tecla.cimalert";
</script>
<template>
  <section class="band band-app band-cimalert" aria-labelledby="titulo-cimalert">
    <div class="wrap app-row">
      <div class="app-phone ca-phone" aria-hidden="true">
        <svg class="ca-screen" viewBox="0 0 108 196">
          <rect width="108" height="196" fill="#eef1ee" />
          <!-- Mapa: parques, calles y la línea de la frontera -->
          <path d="M60 58h30l8 26-30 10ZM0 120l26-8 10 24-36 12Z" fill="#dbe9dd" />
          <path
            d="M-4 62 112 46M-4 96l116-14M18 28l12 170M52 28l8 170M88 28l-6 170M-4 140l70-20 46 34M30 172l82-34"
            fill="none"
            stroke="#fff"
            stroke-width="5"
          />
          <path d="M-4 48 112 40" fill="none" stroke="#e3a5ae" stroke-width="2" />
          <path d="M-4 118 44 124 112 176" fill="none" stroke="#8fb0dc" stroke-width="2.5" />
          <!-- Buscador -->
          <rect width="108" height="32" fill="#fff" />
          <rect x="38" y="4" width="32" height="5" rx="2.5" fill="#00542c" />
          <circle cx="14" cy="20" r="7" fill="#0b6bf2" />
          <path d="M14 24.4s3.2-2.9 3.2-5.2a3.2 3.2 0 0 0-6.4 0c0 2.3 3.2 5.2 3.2 5.2Z" fill="#fff" />
          <rect x="27" y="17" width="56" height="6" rx="3" fill="#c9cfca" />
          <!-- Reportes en el mapa: luz, inundación y árbol caído -->
          <g class="ca-pin">
            <circle cx="38" cy="70" r="13" fill="#f5b400" stroke="#fff" stroke-width="2.5" />
            <path d="m40 61-8 10h5l-2 8 8-10h-5Z" fill="#fff" />
          </g>
          <g class="ca-pin">
            <circle cx="80" cy="92" r="13" fill="#0d8f86" stroke="#fff" stroke-width="2.5" />
            <path d="M80 83c-2 3.4-5.2 6.4-5.2 10a5.2 5.2 0 0 0 10.4 0c0-3.6-3.2-6.6-5.2-10Z" fill="#fff" />
          </g>
          <g class="ca-pin">
            <circle cx="46" cy="118" r="13" fill="#2b7a1f" stroke="#fff" stroke-width="2.5" />
            <path d="M44.6 126v-4.4a5 5 0 0 1-3.6-8.2 5.2 5.2 0 0 1 10 0 5 5 0 0 1-3.6 8.2v4.4Z" fill="#fff" />
          </g>
          <rect x="10" y="160" width="88" height="26" rx="13" fill="#d0021b" />
          <path
            d="m27 167 6.4 11.4H20.6Z"
            fill="none"
            stroke="#fff"
            stroke-width="2"
            stroke-linejoin="round"
          />
          <text x="40" y="177" fill="#fff" font-size="12" font-weight="700">Reportar</text>
        </svg>
      </div>

      <div class="app-text">
        <p class="app-label">App de la UABC</p>
        <h2 id="titulo-cimalert">
          <img
            class="ca-logo"
            src="/assets/images/apps/cimalert.webp"
            alt="CimAlert:"
            width="646"
            height="147"
            loading="lazy"
          />
          La tecnología que nos une para prevenir riesgos
        </h2>
        <p class="app-lead">
          Reporta y consulta en tiempo real inundaciones, árboles caídos,
          socavones, fallas de luz y otros riesgos por el clima
        </p>
        <div class="app-stores">
          <a
            class="app-store"
            :href="android"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Descargar CimAlert en Google Play (Android)"
            ><svg viewBox="0 0 24 24" aria-hidden="true" v-html="storeIcons.android" /><span
              ><small>Descárgala en</small><strong>Google Play</strong></span
            ></a
          >
          <p class="app-store is-soon">
            <svg viewBox="0 0 24 24" aria-hidden="true" v-html="storeIcons.ios" /><span
              ><small>Próximamente en</small><strong>App Store</strong></span
            >
          </p>
        </div>
      </div>

      <ul class="app-qrs" aria-label="Código QR para descargarla desde el celular">
        <li>
          <QrCode :text="android" :size="128" label="Código QR de CimAlert para Android" />
          <span>Android</span>
        </li>
      </ul>
    </div>

    <ul class="wrap ca-features" aria-label="Qué puedes hacer con CimAlert">
      <li>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M31 17V8a4 4 0 0 0-4-4H11a4 4 0 0 0-4 4v32a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4v-3M13 12h12M13 18h8" />
          <path d="M17 25h5l12-7v18l-12-6h-5a2.5 2.5 0 0 1 0-5ZM19 30l2 7h4l-2-6" fill="var(--app-bg)" />
          <path class="is-gold" d="m39 20 4-3M40 27h5M39 34l4 3" />
        </svg>
        <strong>Reporta incidentes</strong>
        <span>Comparte situaciones de riesgo</span>
      </li>
      <li>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path d="M15 14H9L4 40h40l-5-26h-6M17 24l-2 16M31 24l2 16M6 30l12-3 12 5 12-4" />
          <path
            class="is-gold-fill"
            fill-rule="evenodd"
            d="M24 26s9-8 9-15a9 9 0 0 0-18 0c0 7 9 15 9 15Zm0-11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
          />
        </svg>
        <strong>Consulta tu entorno</strong>
        <span>Conoce los reportes cercanos</span>
      </li>
      <li>
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <rect x="4" y="7" width="40" height="28" rx="4" />
          <path d="M24 35v7M16 42h16M12 27l8-9 8 5 8-9" />
          <path
            class="is-gold-fill"
            d="M12 30a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM20 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM28 26a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM36 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
          />
        </svg>
        <strong>Monitorea incidentes</strong>
        <span>Consulta su evolución en tiempo real</span>
      </li>
    </ul>
  </section>
</template>
