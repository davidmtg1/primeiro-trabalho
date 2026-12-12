// =====================================================================
// MAPA DE VAGAS  ->  endereço: /mapa
// O mapa é uma imagem estática (só visual).
// Veja components/MapaEstatico.js para mexer nele.
// =====================================================================
import MapaEstatico from "@/components/MapaEstatico";

export default function PaginaMapa() {
  return (
    <section className="pagina">
      {/* Título + descrição: ficam no meio do espaço entre o topo e o quadro */}
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Mapa de vagas</h1>
        <p className="subtitulo-pagina">Encontre vagas perto de você</p>
      </div>

      {/* Quadro: fica no centro da tela */}
      <div className="pagina-corpo">
        <MapaEstatico />
      </div>
    </section>
  );
}