import React from "react";
import { useData } from "../data/DataContext";

// Mostra "carregando" ou erro; renderiza os filhos quando os dados estão prontos.
const DataStatus = ({ children }) => {
  const { loading, error, reload } = useData();

  if (loading) return <p className="data-status">Carregando…</p>;

  if (error) {
    return (
      <div className="data-status">
        <p>{error}</p>
        <button onClick={reload}>Tentar de novo</button>
      </div>
    );
  }

  return children;
};

export default DataStatus;
