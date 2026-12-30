import React from "react";
import Player from "../components/Player";
import { Link, useParams } from "react-router-dom";
import { useData } from "../data/DataContext";
import DataStatus from "../components/DataStatus";
import NotFound from "../components/NotFound";

const pickRandomId = (list) => list[Math.floor(Math.random() * list.length)]._id;

const SongContent = () => {
  const { id } = useParams();
  const { songsArray, artistArray } = useData();

  const song = songsArray.find((currentSongObj) => currentSongObj._id === id);

  if (!song) return <NotFound text="Música não encontrada." />;

  const { image, name, duration, artist, audio } = song;

  const artistObj = artistArray.find((currentArtistObj) => currentArtistObj.name === artist);

  const songsArrayFromArtist = songsArray.filter(
    (currentSongObj) => currentSongObj.artist === artist
  );

  // Próxima faixa do mesmo artista (volta para a primeira depois da última)
  const currentIndex = songsArrayFromArtist.findIndex(
    (currentSongObj) => currentSongObj._id === id
  );
  const nextSongId =
    songsArrayFromArtist[(currentIndex + 1) % songsArrayFromArtist.length]._id;

  const randomIdFromArtist = pickRandomId(songsArrayFromArtist);
  const randomId2FromArtist = pickRandomId(songsArrayFromArtist);

  return(

  <div className="song">
    <div className="song__container">
    <div className="song__image-container">
    <img src={image} 
    alt={`"Imagem da música ${name} "`}> 
      </img>
        </div>
    </div>
    
    <div className="song__bar">
      
      <Link  to={artistObj ? `/artist/${artistObj._id}` : "/artists"} className="song__artist-image">
        <img
        width={75}
        height={75}
        src={image}
        alt={`Imagem do Artista ${artist} `}
        />
        </Link>
      
        

      <Player
      key={id}
      duration={duration}
      randomIdFromArtist ={randomIdFromArtist}
      randomId2FromArtist ={randomId2FromArtist}
      audio ={audio}
      nextSongId={nextSongId}
     
        
      />
       <div >
       <p className="song__name">{name}</p>
       <p>
         {artistObj ? (
           <Link to={`/artist/${artistObj._id}`} className="song__artist-link">
             {artist}
           </Link>
         ) : (
           artist
         )}
       </p>
      </div>
    </div>
    </div>

  );
  } 



const Song = () => (
  <DataStatus>
    <SongContent />
  </DataStatus>
);

export default Song;
