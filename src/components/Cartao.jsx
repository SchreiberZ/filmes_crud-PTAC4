import React from 'react'
import { formatarAno } from '../utils/filmesUtils'

export default function Cartao({ filme, onEditar, onExcluir }) {
  if (!filme) return null

  // Pega a primeira letra do título para o poster (ex: "M" para Matrix)
  const inicial = filme.titulo ? filme.titulo.charAt(0).toUpperCase() : '🎬'

  return (
    <div className="card" data-testid="card-filme">
      {/* Badge/Tag no canto superior com o gênero */}
      <p className="tag">{filme.genero}</p>

      <div className="wrapper">
        {/* Capa animada com a inicial do filme */}
        <div className="card-image">{inicial}</div>

        <div className="content">
          <p className="title">{filme.titulo}</p>
          <p className="ano">{formatarAno(filme.ano)}</p>
        </div>

        {/* Botões de Ação */}
        <div className="card-actions">
          {onEditar && (
            <button onClick={() => onEditar(filme)} className="card-btn btn-edit">
              EDITAR
            </button>
          )}
          {onExcluir && (
            <button onClick={() => onExcluir(filme.id)} className="card-btn btn-delete">
              EXCLUIR
            </button>
          )}
        </div>
      </div>
    </div>
  )
}