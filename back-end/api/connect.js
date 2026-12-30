// JavaScript Assincrono
// await, async
// Fullfilled
import {MongoClient} from "mongodb"
import dotenv from "dotenv"

// A string de conexão fica fora do código (variável de ambiente MONGODB_URI)
dotenv.config()

const URI = process.env.MONGODB_URI

if (!URI) {
  throw new Error("Defina a variável de ambiente MONGODB_URI (veja o arquivo .env.example)")
}



const client = new MongoClient(URI);

export const db = client.db("spotifyAula");
// const songCollection = await db.collection('songs').find({}).toArray();

// console.log(songCollection)