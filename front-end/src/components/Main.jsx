import React from "react";
import ItemList from "./ItemList";
import { useData } from "../data/DataContext";
import DataStatus from "./DataStatus";

const Main = ({type}) => {
  const { artistArray, songsArray } = useData();

  return (
    <DataStatus>
    <div className="main">
      {/* Item List de Artistas */}
      {type ==='artists' || type === undefined ? (
      <ItemList
      title="Artistas"
      items={10}
      itemsArray={artistArray}
      path="/artists"
      idPath="/artist"
    />
    ) : (
    <></>
    )}
      

      {/* Item List de Músicas */}
      {type=== 'songs' || type === undefined ?(
        <ItemList
        title="Músicas"
        items={20}
        itemsArray={songsArray}
        path="/songs"
        idPath="/song"
        />
      ) : (
        <></>
      )}
        
      
    </div>
    </DataStatus>
  );
};

export default Main;
