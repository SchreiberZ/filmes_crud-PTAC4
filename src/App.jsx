import { useState, useEffect } from 'react'
import { api } from './api'
import './App.css'

export default function App() {
  const [filmes, setFilmes] = useState([])
  const [busca, setBusca] = useState('')
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState({ titulo: '', genero: '', ano: '' })

  const carregarFilmes = async (termo = '') => {
    try {
      setLoading(true)
      setErro('')
      const res = await api.listar(termo)
      setFilmes(res.data || [])
    } catch (err) {
      setErro(err.message || 'Erro ao carregar o catálogo.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    carregarFilmes()
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    carregarFilmes(busca)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.titulo || !form.genero || !form.ano) {
      setErro('Por favor, preencha todos os campos.')
      return
    }

    try {
      setErro('')
      const payload = {
        titulo: form.titulo.trim(),
        genero: form.genero.trim(),
        ano: Number(form.ano)
      }

      if (editandoId) {
        await api.atualizar(editandoId, payload)
      } else {
        await api.criar(payload)
      }

      setForm({ titulo: '', genero: '', ano: '' })
      setEditandoId(null)
      carregarFilmes(busca)
    } catch (err) {
      setErro(err.message)
    }
  }

  const handleEditar = (filme) => {
    setEditandoId(filme.id)
    setForm({ titulo: filme.titulo, genero: filme.genero, ano: filme.ano })
  }

  const handleCancelarEdicao = () => {
    setEditandoId(null)
    setForm({ titulo: '', genero: '', ano: '' })
  }

  const handleExcluir = async (id) => {
    if (!confirm('Deseja realmente remover este filme?')) return
    try {
      await api.remover(id)
      carregarFilmes(busca)
    } catch (err) {
      setErro(err.message)
    }
  }

  return (
    <div className="app-container">
      <header className="header-section">
        <div>
          <h1 className="header-title">🎬 CineCatalog</h1>
          <p className="header-stats">Gestão de Acervo e Filmes</p>
        </div>
        <span className="badge-genero">{filmes.length} filme(s) listado(s)</span>
      </header>

      {erro && <div className="error-banner">{erro}</div>}

      <section className="form-card">
        <h2 className="form-title">
          {editandoId ? '✏️ Editando Filme' : '➕ Novo Filme'}
        </h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="input-group">
            <label>Título</label>
            <input
              type="text"
              className="input-control"
              placeholder="Ex: Interestelar"
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Gênero</label>
            <input
              type="text"
              className="input-control"
              placeholder="Ex: Ficção Científica"
              value={form.genero}
              onChange={(e) => setForm({ ...form, genero: e.target.value })}
            />
          </div>

          <div className="input-group">
            <label>Ano</label>
            <input
              type="number"
              className="input-control"
              placeholder="2014"
              value={form.ano}
              onChange={(e) => setForm({ ...form, ano: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn-primary">
              {editandoId ? 'Salvar' : 'Cadastrar'}
            </button>
            {editandoId && (
              <button type="button" onClick={handleCancelarEdicao} className="btn-secondary">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <form onSubmit={handleSearch} className="search-bar" style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            className="input-control"
            style={{ flex: 1 }}
            placeholder="Buscar filme por título ou gênero..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
          <button type="submit" className="btn-secondary">Buscar</button>
        </form>

        {loading ? (
          <p style={{ color: 'var(--text-muted)' }}>Carregando catálogo...</p>
        ) : filmes.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>Nenhum filme encontrado.</p>
        ) : (
          <div className="cards-grid">
            {filmes.map((filme) => (
              <article key={filme.id} className="filme-card">
                <div>
                  <div className="card-header">
                    <h3 className="card-title">{filme.titulo}</h3>
                    <span className="badge-genero">{filme.genero}</span>
                  </div>
                  <p className="card-meta">Ano: {filme.ano}</p>
                </div>

                <div className="card-actions">
                  <button onClick={() => handleEditar(filme)} className="btn-secondary btn-sm">
                    Editar
                  </button>
                  <button onClick={() => handleExcluir(filme.id)} className="btn-primary btn-sm">
                    Excluir
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}