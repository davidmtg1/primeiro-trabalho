"use client"; // precisa ser "client" porque o botão de voltar usa o histórico do navegador

// =====================================================================
// CABEÇALHO (topo amarelo/cinza que aparece em todas as telas)
// Esquerda: voltar + home | Centro: nome do site | Direita: ajustes + ajuda
// =====================================================================
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home, Settings } from "lucide-react";

export default function Header() {
  const router = useRouter();

  return (
    <header className="cabecalho">
      <div className="cabecalho-lado">
        {/* Volta para a página anterior */}
        <button className="icone-botao" onClick={() => router.back()} aria-label="Voltar">
          <ArrowLeft size={26} />
        </button>
        {/* Vai para a home */}
        <Link className="icone-botao" href="/" aria-label="Ir para a página inicial">
          <Home size={24} />
        </Link>
      </div>

      {/* Clicar no título também leva à home */}
      <Link href="/" className="cabecalho-titulo">
        Primeiro Trabalho
      </Link>

      {/* Estes dois botões ainda não fazem nada: ligue a uma página quando quiser */}
      <div className="cabecalho-lado cabecalho-lado-direita">
        <button className="icone-botao" aria-label="Configurações">
          <Settings size={22} />
        </button>
        <button className="icone-botao icone-ajuda" aria-label="Ajuda">
          ?
        </button>
      </div>
    </header>
  );
}
