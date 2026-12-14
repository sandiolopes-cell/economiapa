"use client";
import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Belem", weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const sub = () => () => {};

export function DataHoje() {
  const txt = useSyncExternalStore(sub, () => fmt.format(new Date()), () => "");
  return <span>{txt ? `Belém, ${txt}` : "Belém, Pará"}</span>;
}
