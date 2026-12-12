// =====================================================================
// DADOS DAS MISSÕES (tela "Minhas Missões")
// ---------------------------------------------------------------------
// id     -> nome único (não repita; é usado para salvar o progresso)
// titulo -> texto que aparece na tabela
// atual  -> quanto já foi feito quando o site abre pela primeira vez
// total  -> quanto precisa para concluir (use 1 para missões "sim/não")
// =====================================================================
export const missoes = [
  { id: "enviar-curriculo", titulo: "Mandar currículo para 10 empresas", atual: 10, total: 10 },
  { id: "analisar-vagas", titulo: "Analisar 5 vagas de estágio", atual: 5, total: 5 },
  { id: "atualizar-dados", titulo: "Atualizar dados do currículo", atual: 1, total: 1 },
  { id: "ajustar-resumo", titulo: "Ajustar resumo de habilidades no currículo", atual: 0, total: 1 },
  { id: "projetos-portfolio", titulo: "Adicionar projetos acadêmicos no portfólio", atual: 1, total: 3 },
  { id: "simulacao-entrevista", titulo: "Realizar simulação de entrevista", atual: 0, total: 1 },
];
