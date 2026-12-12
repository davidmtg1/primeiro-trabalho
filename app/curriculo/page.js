// =====================================================================
// GERADOR DE CURRÍCULO  ->  endereço: /curriculo
// Mostra um currículo simples no formato tradicional (cabeçalho, coluna
// lateral com contatos/habilidades/idiomas e coluna principal com resumo,
// formação, experiência e cursos), nas cores do site.
//
// Os textos NÃO ficam aqui: edite o arquivo data/curriculo.js.
// Para mudar cores e tamanhos, veja a seção "9. CURRÍCULO" do globals.css.
// =====================================================================
import { Link2, Mail, MapPin, Phone } from "lucide-react";
import { curriculo } from "@/data/curriculo";

// Ícone de cada tipo de contato
const ICONES = { email: Mail, telefone: Phone, local: MapPin, link: Link2 };

// Bloco reutilizável: um título de seção + o que vier dentro
function Secao({ titulo, children }) {
  return (
    <section className="cv-secao">
      <h3 className="cv-secao-titulo">{titulo}</h3>
      {children}
    </section>
  );
}

// Lista de itens com título, local, período e detalhe (formação, experiência, cursos)
function ListaDeItens({ itens }) {
  return (
    <div className="cv-itens">
      {itens.map((item) => (
        <div key={item.titulo} className="cv-item">
          <div className="cv-item-topo">
            <strong>{item.titulo}</strong>
            <span className="cv-periodo">{item.periodo}</span>
          </div>
          <p className="cv-local">{item.local}</p>
          {item.detalhe && <p className="cv-texto">{item.detalhe}</p>}
        </div>
      ))}
    </div>
  );
}

export default function PaginaCurriculo() {
  const { nome, cargo, contatos, resumo, formacao, experiencias, cursos, habilidades, idiomas } = curriculo;

  return (
    <section className="pagina">
      <div className="pagina-cabeca">
        <h1 className="titulo-pagina">Gerador de currículo</h1>
        <p className="subtitulo-pagina">Monte seu currículo</p>
      </div>

      <div className="pagina-corpo">
        <article className="cv">
          {/* ---------- Cabeçalho: nome e cargo ---------- */}
          <header className="cv-topo">
            <h2 className="cv-nome">{nome}</h2>
            <p className="cv-cargo">{cargo}</p>
          </header>

          <div className="cv-corpo">
            {/* ---------- Coluna lateral ---------- */}
            <aside className="cv-lateral">
              <Secao titulo="Contato">
                <ul className="cv-contatos">
                  {contatos.map((contato) => {
                    const Icone = ICONES[contato.tipo] || Link2;
                    return (
                      <li key={contato.texto}>
                        <Icone size={16} />
                        <span>{contato.texto}</span>
                      </li>
                    );
                  })}
                </ul>
              </Secao>

              <Secao titulo="Habilidades">
                <ul className="cv-lista">
                  {habilidades.map((habilidade) => (
                    <li key={habilidade}>{habilidade}</li>
                  ))}
                </ul>
              </Secao>

              <Secao titulo="Idiomas">
                <ul className="cv-lista">
                  {idiomas.map((idioma) => (
                    <li key={idioma.nome}>
                      {idioma.nome} <span className="cv-periodo">- {idioma.nivel}</span>
                    </li>
                  ))}
                </ul>
              </Secao>
            </aside>

            {/* ---------- Coluna principal ---------- */}
            <div className="cv-principal">
              <Secao titulo="Resumo">
                <p className="cv-texto">{resumo}</p>
              </Secao>

              <Secao titulo="Formação acadêmica">
                <ListaDeItens itens={formacao} />
              </Secao>

              <Secao titulo="Experiência e projetos">
                <ListaDeItens itens={experiencias} />
              </Secao>

              <Secao titulo="Cursos">
                <ListaDeItens itens={cursos} />
              </Secao>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}