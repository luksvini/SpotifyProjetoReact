import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCirclePlay } from "@fortawesome/free-solid-svg-icons";
import { Link, useParams } from "react-router-dom";
import SongList from "../components/SongList";
import { useData } from "../data/DataContext";
import DataStatus from "../components/DataStatus";
import NotFound from "../components/NotFound";

const ArtistContent = () => {
  const { id } = useParams();
  const { artistArray, songsArray } = useData();

  const artist = artistArray.find((currentArtistObj) => currentArtistObj._id === id);

  if (!artist) return <NotFound text="Artista não encontrado." />;

  const { name, banner } = artist;

  const songsArrayFromArtist = songsArray.filter(
    (currentSongObj) => currentSongObj.artist === name
  );

  const randomIdFromArtist = songsArrayFromArtist.length
    ? songsArrayFromArtist[Math.floor(Math.random() * songsArrayFromArtist.length)]._id
    : null;

  return (
    <div className="artist">
      <div
        className="artist__header"
        style={{
          backgroundImage: `linear-gradient(to bottom, var(--_shade), var(--_shade)),url(${banner})`,
        }}
      >
        <h2 className="artist__title">{name}</h2>
      </div>

      <div className="artist__body">
        <h2>Populares</h2>

        <SongList songsArray={songsArrayFromArtist} />
      </div>

      {randomIdFromArtist && (
        <Link to={`/song/${randomIdFromArtist}`}>
          <FontAwesomeIcon
            className="single-item__icon single-item__icon--artist"
            icon={faCirclePlay}
          />
        </Link>
      )}
    </div>
  );
};

const Artist = () => (
  <DataStatus>
    <ArtistContent />
  </DataStatus>
);

export default Artist;