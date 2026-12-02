import React from 'react'
import { formatarAno } from '../utils/filmesUtils'

export default function Cartao({ filme, onEditar, onExcluir }) {
  if (!filme) return null

  return (
    <div className="filme-card">
      <div className="card-header">
        <h3 className="card-title">{filme.titulo}</h3>
        <span className="badge-genero">{filme.genero}</span>
      </div>
      <p className="card-meta">{formatarAno(filme.ano)}</p>
      {(onEditar || onExcluir) && (
        <div className="card-actions">
          {onEditar && (
            <button onClick={() => onEditar(filme)} className="btn-secondary btn-sm">
              Editar
            </button>
          )}
          {onExcluir && (
            <button onClick={() => onExcluir(filme.id)} className="btn-primary btn-sm">
              Excluir
            </button>
          )}
        </div>
      )}
    </div>
  )
}
