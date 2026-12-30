import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { fetchArtists, fetchSongs } from "../../api/api";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [artistArray, setArtistArray] = useState([]);
  const [songsArray, setSongsArray] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [artists, songs] = await Promise.all([fetchArtists(), fetchSongs()]);
      setArtistArray(artists);
      setSongsArray(songs);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar os dados. Se o servidor estava parado, aguarde cerca de 1 minuto e tente de novo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <DataContext.Provider value={{ artistArray, songsArray, loading, error, reload: load }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
