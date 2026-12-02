const BASE_URL = 'http://localhost:3000/api/v1/filmes'

export const api = {
  async listar(busca = '') {
    const url = busca ? `${BASE_URL}?q=${encodeURIComponent(busca)}` : BASE_URL
    const res = await fetch(url)
    if (!res.ok) throw new Error('Falha ao carregar a lista de filmes.')
    return res.json()
  },

  async buscarPorId(id) {
    const res = await fetch(`${BASE_URL}/${id}`)
    if (!res.ok) throw new Error('Filme não encontrado.')
    return res.json()
  },

  async criar(payload) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.message || 'Erro ao cadastrar filme.')
    }
    return data
  },

  async atualizar(id, payload) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.message || 'Erro ao atualizar filme.')
    }
    return data
  },

  async remover(id) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Erro ao excluir filme.')
  }
}