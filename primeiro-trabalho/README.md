# Primeiro Trabalho — site (Next.js)

Telas: **Home** (`/`), **Mapa de vagas** (`/mapa`), **Match de vagas** (`/match`),
**Minhas missões** (`/missoes`) e **Gerador de currículo** (`/curriculo`, ainda em construção).
Todas são acessadas pela home.

## Rodar no seu computador
```bash
npm install
npm run dev
```
Abra http://localhost:3000

## Colocar na Vercel
1. Suba esta pasta para um repositório no GitHub.
2. Em vercel.com → **Add New → Project** → escolha o repositório → **Deploy**.
   (Não precisa configurar nada: a Vercel reconhece o Next.js sozinha.)

## Onde mexer
| Quero mudar…                         | Arquivo                          |
|--------------------------------------|----------------------------------|
| Cores do site inteiro                | `app/globals.css` (bloco `:root`)|
| Vagas (texto, valores, pino no mapa) | `data/vagas.js`                  |
| Lista de missões                     | `data/missoes.js`                |
| Itens do menu da home, % do perfil   | `app/page.js`                    |
| Topo (título, botões)                | `components/Header.js`           |
| Rodapé e links das redes sociais     | `components/Footer.js`           |
| Mapa (centro, zoom, visual)          | `components/MapaVagas.js`        |
| Funcionamento do match               | `components/MatchVagas.js`       |
| Tabela de missões                    | `components/ListaMissoes.js`     |
| Tela do currículo                    | `app/curriculo/page.js`          |
