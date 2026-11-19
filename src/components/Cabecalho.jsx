import React from 'react'

export function Cabecalho({ totalFilmes }) {
  return (
    <header className="navbar-site">
      <div className="navbar-container">
        <div className="logo-area">
          <h1 className="logo-texto">CineAcervo</h1>
        </div>
        <div className="navbar-status">
          <span className="ponto-online"></span>
          <span>Catálogo Ativo ({totalFilmes || 0})</span>
        </div>
      </div>
    </header>
  )
}