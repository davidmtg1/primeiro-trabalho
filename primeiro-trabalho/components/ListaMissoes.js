"use client"; // guarda o progresso no navegador da pessoa

// =====================================================================
// TABELA DE MISSÕES
// Clique na caixinha para marcar/desmarcar uma missão.
// O progresso fica salvo no navegador (localStorage), então não some
// ao recarregar a página.
// =====================================================================
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { missoes } from "@/data/missoes";

// Nome com que o progresso é guardado no navegador.
const CHAVE_SALVA = "primeiro-trabalho:missoes";

export default function ListaMissoes() {
  // progresso = { idDaMissao: quantoJáFoi }, começando pelos valores de data/missoes.js
  const [progresso, setProgresso] = useState(() =>
    Object.fromEntries(missoes.map((m) => [m.id, m.atual]))
  );

  // Ao abrir a página, recupera o que foi salvo antes (se existir).
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_SALVA);
      if (salvo) setProgresso((antes) => ({ ...antes, ...JSON.parse(salvo) }));
    } catch {
      /* sem localStorage: segue com os valores iniciais */
    }
  }, []);

  // Se estava concluída, volta para 0; senão, completa.
  function alternar(missao) {
    const concluida = progresso[missao.id] >= missao.total;
    const novo = { ...progresso, [missao.id]: concluida ? 0 : missao.total };
    setProgresso(novo);
    try {
      localStorage.setItem(CHAVE_SALVA, JSON.stringify(novo));
    } catch {
      /* ignora */
    }
  }

  const totalConcluidas = missoes.filter((m) => progresso[m.id] >= m.total).length;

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
            const atual = progresso[missao.id];
            const concluida = atual >= missao.total;
            // Missões "sim/não" (total 1) mostram texto; as demais mostram 5/10, etc.
            const textoProgresso =
              missao.total === 1 ? (concluida ? "Concluído" : "Pendente") : `${atual}/${missao.total}`;

            return (
              <tr key={missao.id}>
                <td className="coluna-status">
                  <button
                    className={`caixa ${concluida ? "caixa-marcada" : ""}`}
                    onClick={() => alternar(missao)}
                    role="checkbox"
                    aria-checked={concluida}
                    aria-label={`Marcar missão: ${missao.titulo}`}
                  >
                    {concluida && <Check size={16} strokeWidth={3} />}
                  </button>
                </td>
                <td>{missao.titulo}</td>
                <td className={`coluna-progresso ${concluida ? "progresso-ok" : ""}`}>{textoProgresso}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="missoes-resumo">
        {totalConcluidas} de {missoes.length} missões concluídas
      </p>
    </div>
  );
}
