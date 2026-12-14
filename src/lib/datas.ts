import { SITE } from "./site";

export function dataCurta(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: SITE.fuso, day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
  }).format(new Date(iso)).replace(".", "");
}

export function dataLonga(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: SITE.fuso, weekday: "long", day: "numeric", month: "long", year: "numeric",
  }).format(new Date(iso));
}

export function dataHoraCompleta(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: SITE.fuso, day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(new Date(iso)).replace(",", " às");
}
