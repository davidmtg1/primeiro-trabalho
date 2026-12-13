"use client"; // lê do navegador as vagas que a pessoa marcou

// =====================================================================
// LISTA DE VAGAS DE INTERESSE
// Mostra as vagas em que a pessoa marcou "interesse" no Match de vagas.
// - "Ver detalhes" (ou clicar na vaga): abre o quadro completo da vaga,
//   igual ao do Match, com e-mail e celular da empresa
// - "Remover": tira a vaga da lista
// As escolhas vêm de lib/decisoes.js e os dados das vagas de data/vagas.js
//
// Este arquivo tem 2 partes:
//   1) DetalhesVaga  -> a janela com a vaga completa (logo abaixo)
//   2) VagasInteresse -> a lista de vagas (mais abaixo)
// =====================================================================
import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { vagas } from "@/data/vagas";
import { lerDecisoes, salvarDecisoes } from "@/lib/decisoes";

// =====================================================================
// PARTE 1: JANELA DE DETALHES DA VAGA
// Aparece por cima da tela. Fecha com o botão X, a tecla Esc ou
// clicando fora do quadro.
// =====================================================================
function DetalhesVaga({ vaga, aoFechar }) {
  // Fecha com a tecla Esc e impede a página de trás de rolar enquanto aberta.
  useEffect(() => {
    function aoApertarTecla(e) {
      if (e.key === "Escape") aoFechar();
    }
    document.addEventListener("keydown", aoApertarTecla);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Limpeza: desfaz tudo quando a janela fecha
    return () => {
      document.removeEventListener("keydown", aoApertarTecla);
      document.body.style.overflow = overflowAnterior;
    };
  }, [aoFechar]);

  return (
    // Fundo escuro: clicar nele (fora do quadro) fecha a janela
    <div
      className="modal-fundo"
      role="dialog"
      aria-modal="true"
      aria-label={`Detalhes da vaga: ${vaga.titulo}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
    >
      {/* Quadro da vaga (mesmo visual do cartão do Match) */}
      <article className="vaga-cartao modal-cartao">
        <button className="modal-fechar" onClick={aoFechar} aria-label="Fechar detalhes">
          <X size={24} />
        </button>

        <span className="vaga-etiqueta">Vaga de estágio</span>
        <h2 className="vaga-titulo">{vaga.titulo}</h2>
        <p className="vaga-empresa">
          {vaga.empresa} - {vaga.endereco}
        </p>

        {/* Três "caixinhas" com os dados principais */}
        <div className="vaga-chips">
          <div className="chip">
            <span>Remuneração</span>
            <strong>{vaga.remuneracao}</strong>
          </div>
          <div className="chip">
            <span>Carga horária</span>
            <strong>{vaga.cargaHoraria}</strong>
          </div>
          <div className="chip">
            <span>Modalidade</span>
            <strong>{vaga.modalidade}</strong>
          </div>
        </div>

        <h3 className="vaga-rotulo">Requisitos</h3>
        <p className="vaga-texto">{vaga.requisitos}</p>
        <h3 className="vaga-rotulo">Sobre a vaga</h3>
        <p className="vaga-texto">{vaga.sobre}</p>
        <h3 className="vaga-rotulo">Benefícios/Auxílios</h3>
        <p className="vaga-texto">{vaga.beneficios}</p>

        {/* Contato da empresa contratante (só informação, sem botões) */}
        <h3 className="vaga-rotulo">Contato da empresa</h3>
        <p className="vaga-texto">E-mail: {vaga.email}</p>
        <p className="vaga-texto">Celular: {vaga.telefone}</p>
      </article>
    </div>
  );
}

// =====================================================================
// PARTE 2: LISTA DE VAGAS DE INTERESSE
// =====================================================================
export default function VagasInteresse() {
  // null = ainda lendo do navegador (evita piscar a mensagem "vazio")
  const [decisoes, setDecisoes] = useState(null);
  // vaga que está com a janela de detalhes aberta (null = nenhuma)
  const [vagaAberta, setVagaAberta] = useState(null);

  useEffect(() => {
    setDecisoes(lerDecisoes());
  }, []);

  if (decisoes === null) return null;

  // Só as vagas marcadas como "interesse"
  const interesses = vagas.filter((vaga) => decisoes[vaga.id] === "interesse");

  // Tira uma vaga da lista de interesse
  function remover(id) {
    const novasDecisoes = { ...decisoes };
    delete novasDecisoes[id];
    setDecisoes(novasDecisoes);
    salvarDecisoes(novasDecisoes);
  }

  // ---- Quando ainda não há nenhuma vaga marcada ----
  if (interesses.length === 0) {
    return (
      <div className="painel aviso-breve">
        <p>Você ainda não marcou interesse em nenhuma vaga.</p>
        <Link href="/match" className="botao-amarelo">
          Ir para o match de vagas
        </Link>
      </div>
    );
  }

  return (
    // style: largura máxima desta lista (mude o 760 se quiser mais larga/estreita)
    <div className="painel" style={{ width: "100%", maxWidth: 760 }}>
      <h2 className="painel-titulo">
        {interesses.length} {interesses.length === 1 ? "vaga de interesse" : "vagas de interesse"}
      </h2>

      <div className="destaque-lista">
        {interesses.map((vaga) => (
          // Clicar em qualquer parte da vaga abre os detalhes
          <article
            key={vaga.id}
            className="destaque-card destaque-card-clicavel"
            onClick={() => setVagaAberta(vaga)}
          >
            <div>
              <h3>
                {vaga.titulo} • {vaga.empresa}
              </h3>
              <p className="destaque-info">
                {vaga.remuneracao} | {vaga.cargaHoraria.replace(" semanais", "/semana")} | {vaga.modalidade} •{" "}
                {vaga.endereco}
              </p>
              <div className="destaque-tags">
                {vaga.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            {/* "Ver detalhes" em cima, "Remover" embaixo */}
            <div className="destaque-acoes">
              <button
                className="botao-contorno"
                onClick={(e) => {
                  e.stopPropagation(); // evita abrir duas vezes
                  setVagaAberta(vaga);
                }}
              >
                Ver detalhes
              </button>
              <button
                className="botao-remover"
                onClick={(e) => {
                  e.stopPropagation(); // "Remover" não deve abrir os detalhes
                  remover(vaga.id);
                }}
              >
                Remover
              </button>
            </div>
          </article>
        ))}
      </div>

      <Link href="/match" className="destaque-todas">
        Ver mais vagas no match →
      </Link>

      {/* Janela com os detalhes completos (só aparece quando há uma vaga aberta) */}
      {vagaAberta && <DetalhesVaga vaga={vagaAberta} aoFechar={() => setVagaAberta(null)} />}
    </div>
  );
}