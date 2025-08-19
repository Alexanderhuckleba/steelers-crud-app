import React, { useState, useEffect } from 'react';
import PlayerForm from './components/PlayerForm';
import PlayerList from './components/PlayerList';
import PlayerSearch from './components/PlayerSearch';

function App() {
  const [players, setPlayers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingPlayer, setEditingPlayer] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('players');
    if (stored) setPlayers(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('players', JSON.stringify(players));
  }, [players]);

  const addPlayer = (player) => {
    setPlayers([...players, player]);
  };

  const updatePlayer = (updatedPlayer) => {
    setPlayers(players.map(p => (p.id === updatedPlayer.id ? updatedPlayer : p)));
    setEditingPlayer(null);
  };

  const deletePlayer = (id) => {
    setPlayers(players.filter(p => p.id !== id));
  };

  const filteredPlayers = players.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">
        Steelers Player Manager <i className="fas fa-football-ball"></i>
      </h1>
      <PlayerSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <PlayerForm
        addPlayer={addPlayer}
        editingPlayer={editingPlayer}
        updatePlayer={updatePlayer}
        cancelEdit={() => setEditingPlayer(null)}
      />
      <PlayerList
        players={filteredPlayers}
        deletePlayer={deletePlayer}
        editPlayer={setEditingPlayer}
      />
    </div>
  );
}

export default App;
