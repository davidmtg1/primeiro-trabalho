"use client"; // usa teclado (Esc) e trava a rolagem da página

// =====================================================================
// DETALHES DA VAGA (janela que abre por cima da tela)
// Mostra a vaga completa, igual ao cartão do Match de vagas, incluindo
// o e-mail e o celular da empresa contratante (só como informação).
//
// Como fechar: botão X, tecla Esc ou clique fora do quadro.
// Props: vaga = a vaga a mostrar | aoFechar = função chamada ao fechar
// =====================================================================
import { useEffect } from "react";
import { X } from "lucide-react";

export default function DetalhesVaga({ vaga, aoFechar }) {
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