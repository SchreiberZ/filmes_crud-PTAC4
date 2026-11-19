import React, { useState, useEffect } from 'react'
import { apiGet, apiPost, apiPut, apiDelete } from './api'
import { filtrarFilmes } from './utils/filmesUtils'
import { Cabecalho } from './components/Cabecalho'
import { Busca } from './components/Busca'
import { Formulario } from './components/Formulario'
import { Lista } from './components/Lista'
import { Coracao } from './components/Coracao'
import './App.css'

const CHAVE_STORAGE = 'ptac4_filmes_catalogo'

const FILMES_PADRAO = [
  { id: 1, titulo: 'Interestelar', genero: 'Ficção Científica', ano: 2014 },
  { id: 2, titulo: 'O Poderoso Chefão', genero: 'Drama', ano: 1972 },
  { id: 3, titulo: 'Matrix', genero: 'Ficção Científica', ano: 1999 },
  { id: 4, titulo: 'Pulp Fiction', genero: 'Crime', ano: 1994 },
  { id: 5, titulo: 'Gladiador', genero: 'Ação', ano: 2000 },
  { id: 6, titulo: 'Cidade de Deus', genero: 'Drama', ano: 2002 }
]

export default function App() {
  const [filmes, setFilmes] = useState(() => {
    try {
      const salvo = localStorage.getItem(CHAVE_STORAGE)
      return salvo ? JSON.parse(salvo) : FILMES_PADRAO
    } catch {
      return FILMES_PADRAO
    }
  })

  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)
  const [busca, setBusca] = useState('')
  const [filmeEmEdicao, setFilmeEmEdicao] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify(filmes))
    } catch (e) {
      console.warn(e)
    }
  }, [filmes])

  useEffect(() => {
    const controller = new AbortController()

    async function sincronizar() {
      try {
        setCarregando(true)
        const dados = await apiGet(controller.signal)
        if (!localStorage.getItem(CHAVE_STORAGE) && dados && dados.length > 0) {
          setFilmes(dados)
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErro(err.message)
        }
      } finally {
        setCarregando(false)
      }
    }

    sincronizar()
    return () => controller.abort()
  }, [])

  function handleSalvar(dados, callbackLimpar) {
    if (filmeEmEdicao) {
      setFilmes((prev) =>
        prev.map((item) =>
          String(item.id) === String(filmeEmEdicao.id)
            ? { ...item, ...dados }
            : item
        )
      )
      apiPut(filmeEmEdicao.id, dados).catch(() => {})
      setFilmeEmEdicao(null)
    } else {
      const novoFilme = {
        ...dados,
        id: Date.now()
      }
      setFilmes((prev) => [novoFilme, ...prev])
      apiPost(dados).catch(() => {})
    }

    if (callbackLimpar) callbackLimpar()
  }

  function handleExcluir(id) {
    if (!window.confirm('Deseja realmente remover este filme?')) return

    setFilmes((prev) => prev.filter((item) => String(item.id) !== String(id)))
    apiDelete(id).catch(() => {})
  }

  function handleEditar(filme) {
    setFilmeEmEdicao(filme)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleCancelarEdicao() {
    setFilmeEmEdicao(null)
  }

  const filmesFiltrados = filtrarFilmes(filmes, busca)

  return (
    <div className="site-wrapper">
      <Cabecalho totalFilmes={filmes.length} />

      <main className="container-conteudo">
        <div className="painel-destaque">
          <div className="destaque-info">
            <h2>Gerenciador de Acervo</h2>
            <p>Controle e consulta de filmes em tempo real.</p>
          </div>
          <div className="destaque-metricas">
            <div className="caixa-metrica">
              <span className="numero-metrica">{filmes.length}</span>
              <span className="label-metrica">Total Cadastrado</span>
            </div>
            <div className="caixa-metrica">
              <span className="numero-metrica">{filmesFiltrados.length}</span>
              <span className="label-metrica">Exibidos</span>
            </div>
          </div>
        </div>

        <div className="grid-site">
          <section className="coluna-lateral">
            <Formulario
              onSalvar={handleSalvar}
              filmeEmEdicao={filmeEmEdicao}
              onCancelar={handleCancelarEdicao}
            />
          </section>

          <section className="coluna-principal">
            <div className="barra-controles">
              <div className="titulo-secao">
                <h3>Acervo de Títulos</h3>
                <span className="badge-contador">
                  {busca
                    ? `${filmesFiltrados.length} de ${filmes.length} itens`
                    : `${filmes.length} itens no total`}
                </span>
              </div>

              <Busca busca={busca} setBusca={setBusca} />
            </div>

            <Lista
              filmes={filmesFiltrados}
              carregando={carregando}
              erro={erro}
              onEditar={handleEditar}
              onExcluir={handleExcluir}
            />
          </section>
        </div>
      </main>

      <Coracao />
    </div>
  )
}