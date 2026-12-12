// =====================================================================
// MINHAS MISSÕES  ->  endereço: /missoes
// A tabela está em components/ListaMissoes.js e os dados em data/missoes.js
// =====================================================================
import ListaMissoes from "@/components/ListaMissoes";

export default function PaginaMissoes() {
  return (
    <section>
      <h1 className="titulo-pagina">Minhas missões</h1>
      <ListaMissoes />
    </section>
  );
}
