// =====================================================================
// LAYOUT GERAL DO SITE
// ---------------------------------------------------------------------
// Tudo aqui aparece em TODAS as telas: cabeçalho (topo) e rodapé.
// O conteúdo de cada tela entra no lugar de {children}.
// =====================================================================
import { Lexend } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Fonte do site (Lexend, do Google Fonts). Para trocar, mude o nome aqui.
const fonte = Lexend({ subsets: ["latin"], display: "swap" });

// Título e descrição que aparecem na aba do navegador e no Google.
export const metadata = {
  title: "Primeiro Trabalho | IMD - UFRN",
  description: "Portal de estágios do Instituto Metrópole Digital - IMD, UFRN.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={fonte.className}>
        <div className="app">
          <Header />
          <main className="conteudo">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
