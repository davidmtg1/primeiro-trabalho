// =====================================================================
// GERADOR DE CURRÍCULO  ->  endereço: /curriculo
// Esta tela ainda não tinha design, então é só um aviso "em breve".
// Troque o conteúdo abaixo quando for criar a tela de verdade.
// =====================================================================
import Link from "next/link";

export default function PaginaCurriculo() {
  return (
    <section className="pagina">
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Gerador de currículo</h1>
      </div>

      <div className="pagina-corpo">
        <div className="painel aviso-breve">
          <p>Esta tela está em construção.</p>
          <Link href="/" className="botao-amarelo">
            Voltar para a home
          </Link>
        </div>
      </div>
    </section>
  );
}