// =====================================================================
// DADOS DAS VAGAS
// ---------------------------------------------------------------------
// Para adicionar, remover ou editar uma vaga, mexa SOMENTE neste arquivo.
// Ela aparece automaticamente em: Mapa, Match e Home (se destaque: true).
//
// email / telefone = contato da empresa, mostrado nos detalhes da vaga
//   (os dados atuais são EXEMPLOS: troque pelos contatos reais de cada vaga).
//
// mapaX / mapaY = posição do pino sobre a imagem do mapa, em porcentagem:
//   mapaX: 0 = bem à esquerda, 100 = bem à direita
//   mapaY: 0 = bem no topo,    100 = bem embaixo
// Mude esses números para mover o pino.
// =====================================================================

// Número mostrado no link "Ver todas as ... vagas" da home.
export const TOTAL_VAGAS_DISPONIVEIS = 42;

export const vagas = [
  {
    id: "web-designer-max-tech",
    titulo: "Estágio Web Designer",
    empresa: "Max Tech",
    endereco: "Lagoa Nova, 2995",
    remuneracao: "R$ 1.950,00",
    cargaHoraria: "30h semanais",
    modalidade: "Híbrido",
    requisitos: "HTML, CSS, JavaScript, Figma, Git, Github.",
    sobre: "Atuar no desenvolvimento de páginas web, com foco na parte de design.",
    beneficios: "Auxílio transporte, vale alimentação, planos Aluro e Claude.",
    email: "estagio@maxtech.example", // e-mail da empresa
    telefone: "(84) 90000-0001", // celular da empresa
    tags: ["HTML", "CSS", "Figma"],
    destaque: false, // true = aparece em "Vagas em destaque" na home
    mapaX: 44, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 66, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "frontend-inova-imd",
    titulo: "Estágio Desenvolvedor Frontend",
    empresa: "Inova IMD",
    endereco: "Natal/RN",
    remuneracao: "R$ 1.200,00",
    cargaHoraria: "30h semanais",
    modalidade: "Híbrido",
    requisitos: "React, TypeScript, Git.",
    sobre: "Construir interfaces web junto ao time de produto.",
    beneficios: "Auxílio transporte e vale alimentação.",
    email: "rh@inovaimd.example", // e-mail da empresa
    telefone: "(84) 90000-0002", // celular da empresa
    tags: ["React", "TypeScript", "Git"],
    destaque: true,
    mapaX: 24, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 36, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "ux-ui-natal-tech-lab",
    titulo: "Estágio em UX/UI Design",
    empresa: "Natal Tech Lab",
    endereco: "Remoto",
    remuneracao: "R$ 1.000,00",
    cargaHoraria: "20h semanais",
    modalidade: "Remoto",
    requisitos: "Figma, wireframes, prototipagem.",
    sobre: "Criar e testar protótipos de telas para aplicativos.",
    beneficios: "Auxílio internet e horário flexível.",
    email: "contato@natal-tech-lab.example", // e-mail da empresa
    telefone: "(84) 90000-0003", // celular da empresa
    tags: ["Figma", "Wireframes", "Prototipagem"],
    destaque: true,
    mapaX: 71, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 27, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "suporte-ti-smart-solutions",
    titulo: "Estágio em Suporte TI",
    empresa: "Smart Solutions",
    endereco: "Candelária",
    remuneracao: "R$ 1.100,00",
    cargaHoraria: "30h semanais",
    modalidade: "Presencial",
    requisitos: "Redes, hardware, Linux.",
    sobre: "Dar suporte a usuários e cuidar da manutenção dos computadores.",
    beneficios: "Auxílio transporte, vale alimentação.",
    email: "vagas@smartsolutions.example", // e-mail da empresa
    telefone: "(84) 90000-0004", // celular da empresa
    tags: ["Redes", "Hardware", "Linux"],
    destaque: true,
    mapaX: 72, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 70, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "dados-vertice",
    titulo: "Estágio em Análise de Dados",
    empresa: "Vértice Analytics",
    endereco: "Capim Macio",
    remuneracao: "R$ 1.400,00",
    cargaHoraria: "30h semanais",
    modalidade: "Híbrido",
    requisitos: "Python, SQL, noções de estatística.",
    sobre: "Montar painéis e relatórios para clientes.",
    beneficios: "Vale alimentação e plano de saúde.",
    email: "carreiras@vertice.example", // e-mail da empresa
    telefone: "(84) 90000-0005", // celular da empresa
    tags: ["Python", "SQL"],
    destaque: false,
    mapaX: 76, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 84, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "backend-pontanegra",
    titulo: "Estágio Desenvolvedor Backend",
    empresa: "Ponta Negra Software",
    endereco: "Ponta Negra",
    remuneracao: "R$ 1.600,00",
    cargaHoraria: "30h semanais",
    modalidade: "Presencial",
    requisitos: "Node.js, APIs REST, banco de dados.",
    sobre: "Desenvolver e manter APIs do sistema de gestão.",
    beneficios: "Auxílio transporte, vale alimentação.",
    email: "rh@pontanegrasoftware.example", // e-mail da empresa
    telefone: "(84) 90000-0006", // celular da empresa
    tags: ["Node.js", "API"],
    destaque: false,
    mapaX: 80, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 30, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "qa-tirol",
    titulo: "Estágio em Testes de Software",
    empresa: "Qualitas Tirol",
    endereco: "Tirol",
    remuneracao: "R$ 1.150,00",
    cargaHoraria: "25h semanais",
    modalidade: "Remoto",
    requisitos: "Lógica de programação, noções de testes.",
    sobre: "Escrever casos de teste e reportar bugs.",
    beneficios: "Auxílio internet.",
    email: "estagio@qualitas.example", // e-mail da empresa
    telefone: "(84) 90000-0007", // celular da empresa
    tags: ["Testes", "Lógica"],
    destaque: false,
    mapaX: 36, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 48, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
  {
    id: "social-midia-alecrim",
    titulo: "Estágio em Mídias Digitais",
    empresa: "Agência Alecrim",
    endereco: "Alecrim",
    remuneracao: "R$ 900,00",
    cargaHoraria: "20h semanais",
    modalidade: "Híbrido",
    requisitos: "Canva, redes sociais, boa escrita.",
    sobre: "Criar posts e acompanhar métricas das campanhas.",
    beneficios: "Vale transporte.",
    email: "contato@agenciaalecrim.example", // e-mail da empresa
    telefone: "(84) 90000-0008", // celular da empresa
    tags: ["Canva", "Redes sociais"],
    destaque: false,
    mapaX: 8, // posição do pino no mapa: % a partir da esquerda (0 a 100)
    mapaY: 26, // posição do pino no mapa: % a partir do topo (0 a 100)
  },
];