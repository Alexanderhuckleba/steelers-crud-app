import React from 'react';

function PlayerItem({ player, deletePlayer, editPlayer }) {
  return (
    <div className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <h5>{player.name}</h5>
        <p className="mb-1">
          <strong>Position:</strong> {player.position} |{' '}
          <strong>Jersey #:</strong> {player.jersey} |{' '}
          <strong>College:</strong> {player.college}
        </p>
      </div>
      <div>
        <button
          className="btn btn-sm btn-warning me-2"
          onClick={() => editPlayer(player)}
          title="Edit Player"
        >
          <i className="fas fa-edit"></i>
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => deletePlayer(player.id)}
          title="Delete Player"
        >
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>
  );
}

export default PlayerItem;
