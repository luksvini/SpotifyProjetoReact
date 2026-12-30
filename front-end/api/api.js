import axios from "axios";

// Em produção o front-end é servido pelo próprio back-end, então "/api" basta.
// Para apontar para outra API, defina VITE_API_URL (veja .env.example).
const URL = import.meta.env.VITE_API_URL ?? "/api";

export const fetchArtists = async () => (await axios.get(`${URL}/artists`)).data;
export const fetchSongs = async () => (await axios.get(`${URL}/songs`)).data;
