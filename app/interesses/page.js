// =====================================================================
// VAGAS DE INTERESSE  ->  endereço: /interesses
// Mostra as vagas em que a pessoa marcou interesse no Match de vagas.
// A lista está em components/VagasInteresse.js
// =====================================================================
import VagasInteresse from "@/components/VagasInteresse";

export default function PaginaInteresses() {
  return (
    <section className="pagina">
      {/* Título + descrição: ficam no meio do espaço entre o topo e o quadro */}
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Vagas de interesse</h1>
        <p className="subtitulo-pagina">As vagas em que você marcou interesse no match</p>
      </div>

      {/* Quadro: fica no centro da tela */}
      <div className="pagina-corpo">
        <VagasInteresse />
      </div>
    </section>
  );
}