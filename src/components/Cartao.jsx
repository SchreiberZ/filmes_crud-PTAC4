import React from 'react'
import { formatarAno } from '../utils/filmesUtils'

export function Cartao({ filme, onEditar, onExcluir }) {
  return (
    <article className="cartao-filme">
      <div className="cartao-poster">
        <span className="badge-genero">{filme.genero}</span>
      </div>

      <div className="cartao-corpo">
        <h3 className="cartao-titulo">{filme.titulo}</h3>
        <p className="cartao-ano">{formatarAno(filme.ano)}</p>
      </div>

      <div className="cartao-rodape">
        <button
          type="button"
          className="btn-acao btn-editar"
          onClick={() => onEditar(filme)}
        >
          Editar
        </button>
        <button
          type="button"
          className="btn-acao btn-excluir"
          onClick={() => onExcluir(filme.id)}
        >
          Excluir
        </button>
      </div>
    </article>
  )
}