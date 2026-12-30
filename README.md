# Spotify Clone 🎵

### 🚀 [Acesse o projeto ao vivo aqui!](https://spotifyprojetoreact.onrender.com)

Este projeto é uma aplicação web que permite aos usuários explorar artistas e músicas, além de ouvir faixas diretamente na plataforma. A aplicação foi construída com React no front-end e Node.js com Express no back-end, utilizando MongoDB como banco de dados.

## Funcionalidades 🛠️

- 🎶 Listagem de músicas e de artistas (resumo na tela inicial e lista completa em "Mostrar tudo").
- 🎤 Página do artista com as músicas mais populares ("Ver mais" para carregar outras).
- ▶️ Player com play/pause, barra de progresso clicável, volume, repetir faixa e faixa anterior/seguinte.
- ⏭️ Ao terminar uma música, toca automaticamente a próxima do mesmo artista.
- 🔗 O nome do artista no player leva direto ao perfil dele.
- 🖼️ Imagens padronizadas (mesmo tamanho e recorte).
- ⏳ Estados de carregando e erro (com botão "Tentar de novo") e páginas de "não encontrado".
- 📱 Interface responsiva.

## Tecnologias Utilizadas ⚙️

- **Front-end**: React, React Router, Axios ⚛️
- **Back-end**: Node.js, Express 🚀
- **Banco de Dados**: MongoDB Atlas 🗄️
- **Outras bibliotecas**: FontAwesome (ícones), React Hooks 🎨

> ⏱️ O site roda no plano gratuito do Render: se ficou um tempo sem acessos, o **primeiro carregamento pode levar até 1 minuto**.

## Capturas de Tela 📸

### Tela inicial (artistas e músicas populares)
![Tela inicial](docs/home.jpg)

### Página do artista
![Página do artista](docs/artista.jpg)

### Player de música
![Player de música](docs/player.jpg)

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

## Correção dos dados (script único) 🧹

Alguns artistas do banco foram cadastrados com nome e foto de outros (Tupac, Linkin Park e Neymar), mas as músicas são de Nattan, Murilo Huff e FutParódias. O script abaixo renomeia os artistas, atualiza as músicas e troca as fotos pela capa da primeira música. Rode dentro de `back-end/` com o `.env` preenchido:

```bash
node scripts/corrigir-artistas.js           # só mostra o que seria feito
node scripts/corrigir-artistas.js --apply   # aplica
```

É seguro rodar mais de uma vez.
