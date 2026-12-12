// =====================================================================
// MATCH DE VAGAS  ->  endereço: /match
// A lógica toda está em components/MatchVagas.js
// =====================================================================
import MatchVagas from "@/components/MatchVagas";

export default function PaginaMatch() {
  return (
    <section>
      <h1 className="titulo-pagina">Match de vagas</h1>
      <p className="subtitulo-pagina">Deslize para a direita se tiver interesse ou para esquerda para descartar</p>
      <MatchVagas />
    </section>
  );
}
