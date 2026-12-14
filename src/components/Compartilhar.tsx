"use client";
import { useState } from "react";

export function Compartilhar({ url, titulo, cardUrl }: { url: string; titulo: string; cardUrl: string }) {
  const [copiado, setCopiado] = useState(false);
  const t = encodeURIComponent(titulo);
  const u = encodeURIComponent(url);
  return (
    <div className="share">
      <span className="share-rot">Compartilhar</span>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noreferrer">X</a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopiado(true);
          setTimeout(() => setCopiado(false), 2000);
        }}
      >
        {copiado ? "Link copiado" : "Copiar link"}
      </button>
      <a href={cardUrl} download className="share-card">Baixar card do Instagram (1080×1350)</a>
    </div>
  );
}
