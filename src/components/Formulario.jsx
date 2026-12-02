import { useState } from 'react'
import { validarFilme } from '../utils/filmeUtils.js'

export default function Formulario({ onSalvar }) {
  const [form, setForm] = useState({ titulo: '', genero: '', ano: '' })
  const [erro, setErro] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    try {
      setErro('')
      validarFilme(form)
      onSalvar(form)
      setForm({ titulo: '', genero: '', ano: '' })
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <h2>Novo Cadastro</h2>

      {erro && (
        <div role="alert" className="error-banner">
          {erro}
        </div>
      )}

      <div className="grupo">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          type="text"
          placeholder="Ex: Interestelar"
          value={form.titulo}
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
        />
      </div>

      <div className="grupo">
        <label htmlFor="genero">Gênero</label>
        <input
          id="genero"
          type="text"
          placeholder="Ex: Ficção Científica"
          value={form.genero}
          onChange={(e) => setForm({ ...form, genero: e.target.value })}
        />
      </div>

      <div className="grupo">
        <label htmlFor="ano">Ano de Lançamento</label>
        <input
          id="ano"
          type="number"
          placeholder="Ex: 2014"
          value={form.ano}
          onChange={(e) => setForm({ ...form, ano: e.target.value })}
        />
      </div>

      <div className="botoes">
        <button type="submit" className="btn-salvar">
          Cadastrar
        </button>
      </div>
    </form>
  )
}