// Los juegos salen en otro orden cada vez que se carga la página, para que todos reciban visitas.
// El orden se decide una vez por carga: al ir del inicio a Juegos se ve el mismo.
import { games } from "./data";

export function mezclar(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const juegosAlAzar = mezclar(games);
