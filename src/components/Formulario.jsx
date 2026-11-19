import React, { useState, useEffect } from 'react'
import { validarFilme } from '../utils/filmesUtils'

export function Formulario({ onSalvar, filmeEmEdicao, onCancelar }) {
  const [titulo, setTitulo] = useState('')
  const [genero, setGenero] = useState('')
  const [ano, setAno] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (filmeEmEdicao) {
      setTitulo(filmeEmEdicao.titulo)
      setGenero(filmeEmEdicao.genero)
      setAno(filmeEmEdicao.ano)
      setErro('')
    } else {
      limpar()
    }
  }, [filmeEmEdicao])

  function limpar() {
    setTitulo('')
    setGenero('')
    setAno('')
    setErro('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    const dados = {
      titulo,
      genero,
      ano: Number(ano)
    }

    const mensagemErro = validarFilme(dados)
    if (mensagemErro) {
      setErro(mensagemErro)
      return
    }

    setErro('')
    onSalvar(dados, limpar)
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>{filmeEmEdicao ? 'Editar Filme' : 'Novo Cadastro'}</h2>

      {erro && <div className="alerta" role="alert">{erro}</div>}

      <div className="grupo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ex: Interestelar"
        />
      </div>

      <div className="grupo">
        <label htmlFor="genero">Gênero</label>
        <input
          id="genero"
          type="text"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          placeholder="Ex: Ficção Científica"
        />
      </div>

      <div className="grupo">
        <label htmlFor="ano">Ano de Lançamento</label>
        <input
          id="ano"
          type="number"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          placeholder="Ex: 2014"
        />
      </div>

      <div className="botoes">
        <button type="submit" className="btn-salvar">
          {filmeEmEdicao ? 'Atualizar' : 'Cadastrar'}
        </button>
        {filmeEmEdicao && (
          <button type="button" className="btn-cancelar" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}