// =====================================================================
// DADOS DO CURRÍCULO
// ---------------------------------------------------------------------
// Tudo o que aparece na tela /curriculo vem deste arquivo.
// Troque os textos de exemplo pelos seus dados. Para adicionar um item
// numa lista (formação, projetos...), copie um bloco { ... } e cole logo
// abaixo, separando com vírgula. Para remover, apague o bloco.
// =====================================================================

export const curriculo = {
  nome: "Seu Nome Completo",
  cargo: "Estudante de Tecnologia da Informação",

  // tipo pode ser: "email", "telefone", "local" ou "link" (define o ícone)
  contatos: [
    { tipo: "email", texto: "seu.email@exemplo.com" },
    { tipo: "telefone", texto: "(84) 90000-0000" },
    { tipo: "local", texto: "Natal, RN" },
    { tipo: "link", texto: "linkedin.com/in/seu-perfil" },
  ],

  resumo:
    "Estudante em busca do primeiro estágio na área de tecnologia. Gosto de aprender rápido, trabalhar em equipe e transformar ideias em páginas e sistemas que funcionam.",

  formacao: [
    {
      titulo: "Bacharelado em Tecnologia da Informação",
      local: "Instituto Metrópole Digital - IMD, UFRN",
      periodo: "2024 - em andamento",
      detalhe: "Previsão de conclusão: 2028.",
    },
    {
      titulo: "Ensino Médio",
      local: "Nome da sua escola",
      periodo: "2020 - 2022",
      detalhe: "",
    },
  ],

  // Experiência profissional ou projetos (use o que tiver)
  experiencias: [
    {
      titulo: "Projeto Primeiro Trabalho",
      local: "Projeto acadêmico",
      periodo: "2026",
      detalhe: "Criação de um portal de estágios com mapa de vagas, match e checklist de missões.",
    },
    {
      titulo: "Monitoria de Lógica de Programação",
      local: "UFRN",
      periodo: "2025",
      detalhe: "Apoio a colegas em exercícios de programação.",
    },
  ],

  cursos: [
    { titulo: "Curso de Git e GitHub", local: "Plataforma online", periodo: "2025" },
    { titulo: "Introdução ao Figma", local: "Plataforma online", periodo: "2025" },
  ],

  habilidades: ["HTML e CSS", "JavaScript", "Python", "Git e GitHub", "Figma", "Trabalho em equipe"],

  idiomas: [
    { nome: "Português", nivel: "Nativo" },
    { nome: "Inglês", nivel: "Intermediário" },
  ],
};