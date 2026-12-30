# Spotify Clone 🎵

### 🚀 [Acesse o projeto ao vivo aqui!](https://spotifyprojetoreact.onrender.com)

Este projeto é uma aplicação web que permite aos usuários explorar artistas e músicas, além de ouvir faixas diretamente na plataforma. A aplicação foi construída com React no front-end e Node.js com Express no back-end, utilizando MongoDB como banco de dados.

## Funcionalidades 🛠️

- 🎶 Listagem de músicas disponíveis.
- 🎤 Exibição de artistas.
- ▶️ Player de música com controles de reprodução e volume.
- 📱 Interface responsiva.
- ⏳ Estados de carregando e erro (com botão "Tentar de novo") e páginas de "não encontrado".

## Tecnologias Utilizadas ⚙️

- **Front-end**: React, React Router, Axios ⚛️
- **Back-end**: Node.js, Express 🚀
- **Banco de Dados**: MongoDB Atlas 🗄️
- **Outras bibliotecas**: FontAwesome (ícones), React Hooks 🎨

> ⏱️ O site roda no plano gratuito do Render: se ficou um tempo sem acessos, o **primeiro carregamento pode levar até 1 minuto**.

## Capturas de Tela 📸

### Tela Inicial
![Tela Inicial](https://github.com/user-attachments/assets/16c7cd84-fd14-43f2-b49e-6abfc5d8c362)

### Lista de Músicas
![Lista de Músicas](https://github.com/user-attachments/assets/5a845d57-695a-47c0-9c28-7dde15364319)

### Player de Música
![Player de Música](https://github.com/user-attachments/assets/ca9a8a19-f16d-49f6-908b-f34620e2b5b6)

### Lista de Artistas
![Lista de Artistas](https://github.com/user-attachments/assets/e73fdc53-7e98-4c64-a1d5-7f025528d5f7)

## Endpoints da API 🌐

### **Obter Artistas**
- **Rota:** `GET /api/artists`
- **Resposta:** Lista de artistas cadastrados no banco de dados.

### **Obter Músicas**
- **Rota:** `GET /api/songs`
- **Resposta:** Lista de músicas cadastradas no banco de dados.


## Como executar localmente ▶️

Pré-requisitos: Node.js 18+ e um cluster MongoDB (coleções `artists` e `songs` no banco `spotifyAula`).

```bash
# 1) Back-end (porta 3000)
cd back-end
cp .env.example .env      # preencha MONGODB_URI
npm install
npm start

# 2) Front-end (em outro terminal; o Vite repassa /api para a porta 3000)
cd front-end
npm install
npm run dev
```

Para gerar o build servido pelo back-end: `npm run build` na raiz do projeto (a pasta `front-end/dist` é gerada no deploy e não é versionada).

## Variáveis de ambiente 🔐

| Variável | Onde | Para quê |
|---|---|---|
| `MONGODB_URI` | back-end (`.env` ou painel do Render) | String de conexão do MongoDB Atlas, no formato `mongodb+srv://USUARIO:SENHA@CLUSTER.mongodb.net/`. Nunca vai para o GitHub. |
| `PORT` | back-end (opcional) | Porta do servidor. O Render define sozinho; localmente usa 3000. |
| `VITE_API_URL` | front-end (opcional) | URL de outra API. Se não definida, usa `/api` no mesmo servidor. |
