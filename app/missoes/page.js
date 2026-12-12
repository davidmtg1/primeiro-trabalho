// =====================================================================
// MINHAS MISSÕES  ->  endereço: /missoes
// A tabela está em components/ListaMissoes.js e os dados em data/missoes.js
// =====================================================================
import ListaMissoes from "@/components/ListaMissoes";

export default function PaginaMissoes() {
  return (
    <section className="pagina">
      {/* Título: fica no meio do espaço entre o topo e o quadro */}
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Minhas missões</h1>
      </div>

      {/* Quadro: fica no centro da tela */}
      <div className="pagina-corpo">
        <ListaMissoes />
      </div>
    </section>
  );
}