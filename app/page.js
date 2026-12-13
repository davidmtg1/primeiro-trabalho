// =====================================================================
// HOME  ->  endereço: /
// É daqui que o usuário chega em todas as outras telas.
// Para mudar os itens do menu, edite a lista MENU logo abaixo.
// =====================================================================
import Link from "next/link";
import { FileText, Flame, Heart, ListChecks, MapPin } from "lucide-react";
import { TOTAL_VAGAS_DISPONIVEIS, vagas } from "@/data/vagas";

// Itens do "Menu principal". "href" é a tela que cada um abre.
// (O Match de vagas é aberto pelos botões "Ver vaga" das vagas em destaque.)
const MENU = [
  { titulo: "Mapa de vagas", sub: "Visualizar no mapa", href: "/mapa", Icone: MapPin },
  { titulo: "Vagas de interesse", sub: "As vagas que você curtiu", href: "/interesses", Icone: Heart },
  { titulo: "Checklist de missões", sub: "Sua preparação", href: "/missoes", Icone: ListChecks },
  { titulo: "Gerador de currículo", sub: "Monte seu CV", href: "/curriculo", Icone: FileText },
];

// Dados da barrinha "Seu perfil" (troque quando quiser).
const PERFIL = { porcentagem: 70, nivel: 2 };

export default function Home() {
  // Só as vagas marcadas com destaque: true em data/vagas.js
  const vagasEmDestaque = vagas.filter((v) => v.destaque);

  return (
    <section className="pagina">
      {/* Título: fica no meio do espaço entre o topo e os quadros */}
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Portal de estágios - IMD</h1>
        <p className="subtitulo-pagina">Conectando estudantes às últimas vagas e desafios profissionais</p>
      </div>

      {/* Quadros: ficam no centro da tela */}
      <div className="pagina-corpo">
      <div className="home-grade">
        {/* ---------- Coluna da esquerda: menu ---------- */}
        <aside className="painel">
          <h2 className="painel-titulo">Menu principal</h2>

          <nav className="menu-lista">
            {MENU.map(({ titulo, sub, href, Icone }) => (
              <Link key={href} href={href} className="menu-item">
                <Icone size={20} />
                <span>
                  <strong>{titulo}</strong>
                  <small>{sub}</small>
                </span>
              </Link>
            ))}
          </nav>

          <div className="perfil">
            <p className="perfil-rotulo">Seu perfil:</p>
            <p className="perfil-texto">
              {PERFIL.porcentagem}% completo • Nível {PERFIL.nivel}
            </p>
            <div className="barra">
              <div className="barra-preenchida" style={{ width: `${PERFIL.porcentagem}%` }} />
            </div>
          </div>
        </aside>

        {/* ---------- Coluna da direita: vagas em destaque ---------- */}
        <div className="painel">
          <h2 className="painel-titulo painel-titulo-grande">
            <Flame size={22} /> Vagas em destaque no IMD
          </h2>

          <div className="destaque-lista">
            {vagasEmDestaque.map((vaga) => (
              <article key={vaga.id} className="destaque-card">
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
                {/* Leva para o Match de vagas */}
                <Link href="/match" className="botao-contorno">
                  Ver vaga
                </Link>
              </article>
            ))}
          </div>

          {/* Leva para o Match, onde dá para ver as vagas uma a uma */}
          <Link href="/match" className="destaque-todas">
            Ver todas as {TOTAL_VAGAS_DISPONIVEIS} vagas disponíveis →
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
}