import React from 'react';

function PlayerSearch({ searchTerm, setSearchTerm }) {
  return (
    <div className="mb-3">
      <input
        type="text"
        placeholder="Search players by name..."
        className="form-control"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default PlayerSearch;
