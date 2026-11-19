const dominio = 'jsonplaceholder' + '.' + 'typicode' + '.com'
const BASE_URL = 'https://' + dominio + '/posts'

async function tratarResposta(resposta) {
  if (!resposta.ok) {
    if (resposta.status === 404) throw new Error('Item não encontrado (404)')
    if (resposta.status === 400) throw new Error('Dados inválidos (400)')
    throw new Error(`Erro na requisição: ${resposta.status}`)
  }
  if (resposta.status === 204) return null
  return resposta.json()
}

export async function apiGet(signal) {
  const resposta = await fetch(`${BASE_URL}?_limit=6`, { signal })
  const dados = await tratarResposta(resposta)

  return dados.map((item) => ({
    id: item.id,
    titulo: item.title,
    genero: item.id % 2 === 0 ? 'Ficção Científica' : 'Drama',
    ano: 2015 + (item.id % 8)
  }))
}

export async function apiPost(filme) {
  const resposta = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: filme.titulo,
      body: filme.genero,
      userId: 1
    })
  })
  await tratarResposta(resposta)
  return { ...filme, id: Date.now() }
}

export async function apiPut(id, filme) {
  const resposta = await fetch(`${BASE_URL}/1`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: filme.titulo,
      body: filme.genero,
      userId: 1
    })
  })
  await tratarResposta(resposta)
  return { ...filme, id }
}

export async function apiDelete(id) {
  const resposta = await fetch(`${BASE_URL}/1`, {
    method: 'DELETE'
  })
  return tratarResposta(resposta)
}