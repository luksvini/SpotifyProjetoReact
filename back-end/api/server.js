import express from 'express'
import cors from "cors";
import path from "path";
import {db} from "./connect.js"

const __dirname = path.resolve()

const app = express();
// O Render define a porta em process.env.PORT
const PORT = process.env.PORT || 3000

app.use(cors());

// Envolve as rotas async para devolver 500 em vez de derrubar a requisição
const handle = (fn) => async (request, response) => {
    try {
        await fn(request, response)
    } catch (error) {
        console.error(error)
        response.status(500).json({ error: "Erro ao acessar o banco de dados" })
    }
}

app.get('/api/', (request, response) =>{
    response.send("Só vamos trabalhar com os endpoints '/api/artists' e '/api/songs'")
})

app.get('/api/artists', handle(async (request, response) =>{
    response.json(await db.collection('artists').find({}).toArray());
}))

app.get('/api/songs', handle(async (request, response) =>{
    response.json(await db.collection('songs').find({}).toArray());
}))

app.use(express.static(path.join(__dirname,"../front-end/dist")))

app.get('*', (request, response) =>{
    response.sendFile(path.join(__dirname,"../front-end/dist/index.html"));
})

app.listen(PORT, () => {
    console.log("Servidor está escutando na porta " + PORT)
})
