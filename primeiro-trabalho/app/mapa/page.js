"use client";

// =====================================================================
// MAPA DE VAGAS  ->  endereço: /mapa
// O mapa só funciona no navegador, por isso é carregado com "dynamic".
// Para mexer nos pinos, veja data/vagas.js. Para mexer no mapa em si,
// veja components/MapaVagas.js.
// =====================================================================
import dynamic from "next/dynamic";

const MapaVagas = dynamic(() => import("@/components/MapaVagas"), {
  ssr: false,
  loading: () => <p className="mapa-carregando">Carregando mapa...</p>,
});

export default function PaginaMapa() {
  return (
    <section>
      <h1 className="titulo-pagina">Mapa de vagas</h1>
      <div className="mapa-moldura">
        <MapaVagas />
      </div>
    </section>
  );
}
