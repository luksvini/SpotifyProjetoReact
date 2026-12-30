// Corrige os dados de artistas/músicas do banco (uma vez só).
//
// Contexto: três artistas foram cadastrados com nome/foto de outros artistas
// (placeholders), mas as músicas deles são de:
//   "Tupac"        -> Nattan
//   "Linkin Park"  -> Murilo Huff
//   "Neymar"       -> FutParódias (paródias de futebol)
//
// Uso (dentro de back-end/, com MONGODB_URI no .env):
//   node scripts/corrigir-artistas.js           # só mostra o que seria feito
//   node scripts/corrigir-artistas.js --apply   # aplica as mudanças
//
// É seguro rodar mais de uma vez: se já foi corrigido, não faz nada.
import { db } from "../api/connect.js"

const APPLY = process.argv.includes("--apply")

const RENAMES = [
  { de: "Tupac", para: "Nattan" },
  { de: "Linkin Park", para: "Murilo Huff" },
  { de: "Neymar", para: "FutParódias" },
]

const artists = db.collection("artists")
const songs = db.collection("songs")

for (const { de, para } of RENAMES) {
  const artist = await artists.findOne({ name: de })
  if (!artist) {
    console.log(`- "${de}": não encontrado (já corrigido?) — pulando`)
    continue
  }

  const firstSong = await songs.findOne({ artist: de, image: { $type: "string" } })
  // Foto e banner passam a ser a capa da primeira música (a foto antiga era de outra pessoa)
  const image = firstSong?.image ?? artist.image
  const total = await songs.countDocuments({ artist: de })

  console.log(`- "${de}" -> "${para}": ${total} músicas; nova imagem: ${image}`)

  if (APPLY) {
    await artists.updateOne({ _id: artist._id }, { $set: { name: para, image, banner: image } })
    await songs.updateMany({ artist: de }, { $set: { artist: para } })
  }
}

// Uma capa de música do FutParódias estava quebrada: usa a de outra música do mesmo artista
const quebrada = await songs.findOne({ name: "DESCE PRO PLAY = MESSI COM NEY (PA PA PA)" })
const reserva = await songs.findOne({ name: "RAP DO NEYMAR" })
if (quebrada && reserva && quebrada.image !== reserva.image) {
  console.log(`- capa quebrada de "${quebrada.name}" -> capa de "${reserva.name}"`)
  if (APPLY) await songs.updateOne({ _id: quebrada._id }, { $set: { image: reserva.image } })
}

console.log(APPLY ? "\nPronto: mudanças aplicadas." : "\nNada foi alterado. Rode com --apply para aplicar.")
process.exit(0)
