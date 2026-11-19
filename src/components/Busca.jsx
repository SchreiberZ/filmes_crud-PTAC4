import React from 'react'

export function Busca({ busca, setBusca }) {
  return (
    <div className="busca-box">
      <input
        type="text"
        placeholder="Buscar por título ou gênero..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        aria-label="Buscar filmes"
      />
      {busca && (
        <button type="button" onClick={() => setBusca('')}>
          Limpar
        </button>
      )}
    </div>
  )
}