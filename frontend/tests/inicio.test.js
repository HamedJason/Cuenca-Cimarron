import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { enableAutoUnmount, mount, shallowMount } from "@vue/test-utils";
import Home from "../src/views/Home.vue";
import WeatherAlert from "../src/components/WeatherAlert.vue";
import AlertaTijuanaApp from "../src/components/AlertaTijuanaApp.vue";
import CimAlertApp from "../src/components/CimAlertApp.vue";
import LessonModal from "../src/components/LessonModal.vue";
import { openLesson, closeLesson } from "../src/composables/useLesson";
import { borrarMunicipio, fijarMunicipio } from "../src/composables/useMunicipio";
import CuencaNivel from "../src/components/CuencaNivel.vue";
import { mezclar, juegosAlAzar } from "../src/juegosAlAzar";
import { games, weatherAlert } from "../src/data";
import { metaPara, metaAnterior } from "../src/components/cuencaMeta";
import { contornos, punto, MAPA_BC } from "../src/mapaBC";
import { municipios } from "../src/municipios";

enableAutoUnmount(afterEach);

describe("Juegos al azar", () => {
  it("salen todos, sin repetir", () => {
    expect(juegosAlAzar.map((g) => g.id).sort()).toEqual(games.map((g) => g.id).sort());
  });
  it("el orden depende del azar", () => {
    const fijo = (valor) => () => valor;
    expect(mezclar([1, 2, 3, 4], fijo(0.99))).toEqual([1, 2, 3, 4]);
    expect(mezclar([1, 2, 3, 4], fijo(0))).toEqual([2, 3, 4, 1]);
  });
});

describe("Cuenca de visitas", () => {
  it("la meta es la siguiente cifra redonda", () => {
    expect(metaPara(0)).toBe(500);
    expect(metaPara(500)).toBe(1000);
    expect(metaPara(3200)).toBe(5000);
    expect(metaAnterior(3200)).toBe(2500);
    expect(metaPara(1200000)).toBe(2000000);
  });
  it("usa la meta del servidor y se ve llena en los días de festejo", () => {
    const normal = mount(CuencaNivel, { props: { value: 1250, goal: 2500 } });
    expect(normal.attributes("aria-label")).toContain("50 por ciento de la meta de 2,500");
    const festejo = mount(CuencaNivel, { props: { value: 2510, goal: 2500, full: true } });
    expect(festejo.attributes("aria-label")).toContain("se llenó con la meta de 2,500");
    expect(festejo.find(".cn-water").attributes("y")).toBe("30");
  });
});

describe("Mapa de bienvenida", () => {
  it("tiene el contorno de los 7 municipios y sus cabeceras caen dentro del plano", () => {
    for (const m of municipios) {
      expect(contornos[m.id]).toMatch(/^M/);
      const [x, y] = punto(m.centro);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(MAPA_BC.ancho);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(MAPA_BC.alto);
    }
  });
});

describe("Aviso de lluvias en el inicio", () => {
  afterEach(() => vi.useRealTimers());
  const verEn = (fecha) => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(fecha);
    return mount(WeatherAlert).find(".weather-alert").exists();
  };
  it("el inicio lo trae puesto", () => {
    const home = shallowMount(Home, { global: { stubs: { RouterLink: true } } });
    expect(home.findComponent(WeatherAlert).exists()).toBe(true);
  });
  it("solo se ve entre sus fechas", () => {
    const from = new Date(weatherAlert.from).getTime();
    const until = new Date(weatherAlert.until).getTime();
    expect(verEn(from - 1000)).toBe(false);
    expect(verEn(from)).toBe(true);
    expect(verEn(until - 1000)).toBe(true);
    expect(verEn(until)).toBe(false);
  });
});

describe("Apps para descargar en el inicio", () => {
  afterEach(() => borrarMunicipio());
  const inicio = (id) => {
    fijarMunicipio(id);
    return shallowMount(Home, { global: { stubs: { RouterLink: true } } });
  };
  it("CimAlert sale en todos los municipios y Alerta Tijuana solo en Tijuana", () => {
    for (const m of municipios) {
      const home = inicio(m.id);
      expect(home.findComponent(CimAlertApp).exists()).toBe(true);
      expect(home.findComponent(AlertaTijuanaApp).exists()).toBe(m.id === "tijuana");
    }
  });
  it("CimAlert solo enlaza a Google Play, y el QR lleva al mismo lugar", () => {
    const app = shallowMount(CimAlertApp);
    const url = "https://play.google.com/store/apps/details?id=com.tecla.cimalert";
    expect(app.findAll("a").map((a) => a.attributes("href"))).toEqual([url]);
    expect(app.findComponent({ name: "QrCode" }).props("text")).toBe(url);
    expect(app.text()).toContain("Próximamente en");
  });
});

describe("Tema de El Niño por municipio", () => {
  afterEach(() => {
    closeLesson();
    borrarMunicipio();
  });
  const tema = async (id) => {
    fijarMunicipio(id);
    openLesson("conozca");
    const modal = mount(LessonModal, { global: { stubs: { RouterLink: true, PacificLab: true, AnimClip: true } } });
    await modal.vm.$nextTick();
    return modal.text();
  };
  it("en Tijuana trae el comunicado y su Protección Civil", async () => {
    const texto = await tema("tijuana");
    expect(texto).toContain("¿Qué significa para Tijuana?");
    expect(texto).toContain("Ver el comunicado");
    expect(texto).toContain("Protección Civil Tijuana");
  });
  it("en los demás habla de Baja California y no manda a Tijuana", async () => {
    const texto = await tema("mexicali");
    expect(texto).toContain("¿Qué significa para Baja California?");
    expect(texto).toContain("Pronóstico de Protección Civil BC");
    expect(texto).not.toContain("Tijuana");
  });
});

describe("Vista previa al compartir", () => {
  it("la imagen lleva la dirección completa: WhatsApp y Facebook no abren rutas relativas", () => {
    const html = readFileSync("index.html", "utf8");
    expect(html).toMatch(/property="og:image" content="https:\/\//);
  });
});
