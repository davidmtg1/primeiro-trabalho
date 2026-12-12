// =====================================================================
// TABELA DE MISSÕES (somente ilustrativa)
// Não dá para marcar nem desmarcar: ela apenas mostra o que está em
// data/missoes.js. Para mudar o que aparece marcado, edite aquele arquivo.
// =====================================================================
import { Check } from "lucide-react";
import { missoes } from "@/data/missoes";

export default function ListaMissoes() {
  return (
    <div className="missoes-painel">
      <table className="missoes-tabela">
        <thead>
          <tr>
            <th>Status</th>
            <th>Missão</th>
            <th>Progresso</th>
          </tr>
        </thead>
        <tbody>
          {missoes.map((missao) => {
            const concluida = missao.atual >= missao.total;
            // Missões "sim/não" (total 1) mostram texto; as demais mostram 5/10, etc.
            const textoProgresso =
              missao.total === 1 ? (concluida ? "Concluído" : "Pendente") : `${missao.atual}/${missao.total}`;

            return (
              <tr key={missao.id}>
                <td className="coluna-status">
                  {/* <span> (e não botão): não é clicável */}
                  <span className={`caixa ${concluida ? "caixa-marcada" : ""}`}>
                    {concluida && <Check size={16} strokeWidth={3} />}
                  </span>
                </td>
                <td>{missao.titulo}</td>
                <td className={`coluna-progresso ${concluida ? "progresso-ok" : ""}`}>{textoProgresso}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}