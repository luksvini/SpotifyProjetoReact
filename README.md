# Spotify Clone 🎵

### 🚀 [Acesse o projeto ao vivo aqui!](https://spotifyprojetoreact.onrender.com)

Este projeto é uma aplicação web que permite aos usuários explorar artistas e músicas, além de ouvir faixas diretamente na plataforma. A aplicação foi construída com React no front-end e Node.js com Express no back-end, utilizando MongoDB como banco de dados.

## Funcionalidades 🛠️

- 🎶 Listagem de músicas disponíveis.
- 🎤 Exibição de artistas.
- ▶️ Player de música com controles de reprodução e volume.
- 📱 Interface responsiva.

## Tecnologias Utilizadas ⚙️

- **Front-end**: React, React Router, Axios ⚛️
- **Back-end**: Node.js, Express 🚀
- **Banco de Dados**: MongoDB Atlas 🗄️
- **Outras bibliotecas**: FontAwesome (ícones), React Hooks 🎨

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


## Configuração do banco (MongoDB) 🔐

A string de conexão não fica mais no código. Defina a variável de ambiente `MONGODB_URI`:

- Localmente: em `back-end/`, copie `.env.example` para `.env` e preencha.
- No Render: em *Environment*, crie a variável `MONGODB_URI` com a string de conexão do seu cluster.
