// =====================================================================
// DECISÕES DO MATCH (guardar e ler o que a pessoa marcou)
// ---------------------------------------------------------------------
// Quando alguém marca "interesse" ou "descarte" no Match de vagas, a
// escolha é salva no próprio navegador (localStorage). Assim a tela
// "Vagas de interesse" consegue mostrar as vagas que a pessoa curtiu,
// e nada some ao recarregar a página.
//
// Formato salvo:  { "id-da-vaga": "interesse" | "descarte", ... }
// (o id de cada vaga está em data/vagas.js)
// =====================================================================

// Nome com que as decisões são guardadas no navegador.
const CHAVE_SALVA = "primeiro-trabalho:decisoes";

// Lê as decisões salvas. Se não houver nada (ou der erro), devolve {}.
export function lerDecisoes() {
  try {
    const salvo = localStorage.getItem(CHAVE_SALVA);
    return salvo ? JSON.parse(salvo) : {};
  } catch {
    return {};
  }
}

// Salva as decisões no navegador.
export function salvarDecisoes(decisoes) {
  try {
    localStorage.setItem(CHAVE_SALVA, JSON.stringify(decisoes));
  } catch {
    /* sem localStorage: só não salva */
  }
}