import React, { useState, useEffect } from 'react'
import './App.css'
import { api } from './api'
import Cartao from './components/Cartao'
import Formulario from './components/Formulario'
import { filtrarFilmes } from './utils/filmesUtils'

export default function App() {
  const [filmes, setFilmes] = useState([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [filmeEditando, setFilmeEditando] = useState(null)

  const carregarFilmes = async (controllerSignal) => {
    setCarregando(true)
    setErro('')
    try {
      const lista = await api.listar('', controllerSignal)
      setFilmes(lista)
    } catch (err) {
      if (err.name !== 'AbortError') {
        setErro('Falha ao carregar a lista de filmes.')
      }
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    carregarFilmes(controller.signal)
    return () => controller.abort()
  }, [])

  const handleSalvar = async (dadosFilme) => {
    try {
      if (filmeEditando) {
        const atualizado = await api.atualizar(filmeEditando.id, dadosFilme)
        setFilmes((prev) => prev.map((f) => (f.id === filmeEditando.id ? atualizado : f)))
        setFilmeEditando(null)
      } else {
        const novo = await api.criar(dadosFilme)
        setFilmes((prev) => [novo, ...prev])
      }
    } catch (err) {
      setErro('Falha ao salvar o filme.')
    }
  }

  const handleExcluir = async (id) => {
    try {
      await api.excluir(id)
      setFilmes((prev) => prev.filter((f) => f.id !== id))
    } catch (err) {
      setErro('Falha ao excluir o filme.')
    }
  }

  const filmesFiltrados = filtrarFilmes(filmes, busca)

  return (
    <div className="container">
      <header className="header">
        <h1> CineCom - PTAC4</h1>
        <input
          type="text"
          placeholder="Buscar filme por título ou gênero..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="input-busca"
        />
      </header>

      {erro && <div className="alerta-global">{erro}</div>}

      <div className="layout-grid">
        <aside className="sidebar">
          <Formulario
            onSalvar={handleSalvar}
            filmeEditando={filmeEditando}
            onCancelar={() => setFilmeEditando(null)}
          />
        </aside>

        <main className="main-content">
          {carregando ? (
            <p>Carregando filmes...</p>
          ) : filmesFiltrados.length === 0 ? (
            <p>Nenhum filme encontrado.</p>
          ) : (
            <div className="grid-cards">
              {filmesFiltrados.map((filme) => (
                <Cartao
                  key={filme.id}
                  filme={filme}
                  onEditar={setFilmeEditando}
                  onExcluir={handleExcluir}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}