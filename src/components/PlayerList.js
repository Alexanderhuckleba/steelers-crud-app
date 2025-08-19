import React from 'react';
import PlayerItem from './PlayerItem';

function PlayerList({ players, deletePlayer, editPlayer }) {
  if (players.length === 0) {
    return <p className="text-center">No players found.</p>;
  }

  return (
    <div className="list-group">
      {players.map(player => (
        <PlayerItem
          key={player.id}
          player={player}
          deletePlayer={deletePlayer}
          editPlayer={editPlayer}
        />
      ))}
    </div>
  );
}

export default PlayerList;
