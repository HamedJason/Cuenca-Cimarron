import { describe, expect, it } from "vitest";
import { mezclar, juegosAlAzar } from "../src/juegosAlAzar";
import { games } from "../src/data";
import { metaPara, metaAnterior } from "../src/components/cuencaMeta";
import { contornos, punto, MAPA_BC } from "../src/mapaBC";
import { municipios } from "../src/municipios";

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
