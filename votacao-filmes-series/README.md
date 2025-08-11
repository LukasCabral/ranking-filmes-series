# Votação de Filmes e Séries

## Estrutura
votacao-filmes-series/
├── backend/
│   ├── data.json
│   ├── server.js
│   ├── package.json
├── frontend/
│   ├── index.html
│   ├── cadastrar.html
│   ├── style.css
│   └── script.js
└── README.md

## Como rodar

1. Backend (Node.js + Express)
```bash
cd backend
npm install
npm start
```
O backend ficará disponível na porta 3001.

2. Frontend
Abra os arquivos `frontend/index.html` e `frontend/cadastrar.html` no navegador.
(ou sirva o diretório frontend com um servidor estático, ex: `npx http-server frontend`)

## Observações
- A persistência é feita no arquivo `backend/data.json`.
- Novos itens começam com votos zerados.
- Ao votar, os contadores são atualizados imediatamente.