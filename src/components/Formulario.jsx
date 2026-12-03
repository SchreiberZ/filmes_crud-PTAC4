import React, { useState, useEffect } from 'react'
import { validarFilme } from '../utils/filmesUtils'

export default function Formulario({ onSalvar, filmeEditando, onCancelar }) {
  const [titulo, setTitulo] = useState('')
  const [genero, setGenero] = useState('')
  const [ano, setAno] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (filmeEditando) {
      setTitulo(filmeEditando.titulo || '')
      setGenero(filmeEditando.genero || '')
      setAno(filmeEditando.ano || '')
    } else {
      setTitulo('')
      setGenero('')
      setAno('')
    }
    setErro('')
  }, [filmeEditando])

  const handleSubmit = (e) => {
    e.preventDefault()
    const erroValidacao = validarFilme({ titulo, genero, ano })
    if (erroValidacao) {
      setErro(erroValidacao)
      return
    }

    onSalvar({ titulo: titulo.trim(), genero: genero.trim(), ano: Number(ano) })
    setTitulo('')
    setGenero('')
    setAno('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} className="formulario-filme">
      <h2>{filmeEditando ? 'Editar Filme' : 'Adicionar Filme'}</h2>
      {erro && <p role="alert" className="msg-erro">{erro}</p>}

      <div className="campo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ex: Matrix"
        />
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero</label>
        <input
          id="genero"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          placeholder="Ex: Sci-Fi"
        />
      </div>

      <div className="campo">
        <label htmlFor="ano">Ano</label>
        <input
          id="ano"
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          placeholder="Ex: 1999"
        />
      </div>

      <div className="acoes">
        <button type="submit" className="btn-primary">
          {filmeEditando ? 'Atualizar' : 'Salvar'}
        </button>
        {filmeEditando && (
          <button type="button" onClick={onCancelar} className="btn-secondary">
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}