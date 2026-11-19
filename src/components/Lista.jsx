import React from 'react'
import { Cartao } from './Cartao'

export function Lista({ filmes, carregando, erro, onEditar, onExcluir }) {
  if (carregando) {
    return <p className="aviso">Carregando itens...</p>
  }

  if (erro) {
    return <p className="aviso erro">{erro}</p>
  }

  if (filmes.length === 0) {
    return <p className="aviso">Nenhum registro encontrado.</p>
  }

  return (
    <div className="grade">
      {filmes.map((filme) => (
        <Cartao
          key={filme.id}
          filme={filme}
          onEditar={onEditar}
          onExcluir={onExcluir}
        />
      ))}
    </div>
  )
}