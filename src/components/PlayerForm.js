import React, { useState, useEffect } from 'react';

function PlayerForm({ addPlayer, editingPlayer, updatePlayer, cancelEdit }) {
  const [player, setPlayer] = useState({
    id: '',
    name: '',
    position: '',
    jersey: '',
    college: ''
  });

  useEffect(() => {
    if (editingPlayer) {
      setPlayer(editingPlayer);
    } else {
      setPlayer({
        id: '',
        name: '',
        position: '',
        jersey: '',
        college: ''
      });
    }
  }, [editingPlayer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlayer(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!player.name || !player.position || !player.jersey || !player.college) {
      alert('Please fill out all fields.');
      return;
    }

    if (editingPlayer) {
      updatePlayer(player);
    } else {
      addPlayer({ ...player, id: Date.now().toString() });
      setPlayer({
        id: '',
        name: '',
        position: '',
        jersey: '',
        college: ''
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row g-2">
        <div className="col-md-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={player.name}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="text"
            name="position"
            placeholder="Position"
            value={player.position}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <input
            type="number"
            name="jersey"
            placeholder="Jersey Number"
            value={player.jersey}
            onChange={handleChange}
            className="form-control"
            min="0"
          />
        </div>
        <div className="col-md-3">
          <input
            type="text"
            name="college"
            placeholder="College"
            value={player.college}
            onChange={handleChange}
            className="form-control"
          />
        </div>
        <div className="col-md-2 d-flex">
          <button type="submit" className="btn btn-primary me-2">
            {editingPlayer ? 'Update' : 'Add'}
          </button>
          {editingPlayer && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

export default PlayerForm;
