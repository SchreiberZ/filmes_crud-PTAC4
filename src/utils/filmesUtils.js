// src/utils/filmesUtils.js

// RF05: Filtragem pura por título ou gênero
export function filtrarFilmes(filmes = [], busca = '') {
  if (!busca || !busca.trim()) {
    return filmes
  }
  const termo = busca.toLowerCase().trim()
  return filmes.filter((filme) =>
    filme.titulo.toLowerCase().includes(termo) ||
    filme.genero.toLowerCase().includes(termo)
  )
}

// RF06: Validação pura antes do envio
export function validarFilme(filme) {
  if (!filme) {
    throw new Error('Dados do filme não foram fornecidos')
  }
  if (!filme.titulo || !filme.titulo.trim()) {
    return 'O título é obrigatório.'
  }
  if (!filme.genero || !filme.genero.trim()) {
    return 'O gênero é obrigatório.'
  }
  if (!filme.ano) {
    return 'O ano é obrigatório.'
  }
  const anoNum = Number(filme.ano)
  if (isNaN(anoNum) || anoNum < 1895 || anoNum > 2030) {
    return 'Informe um ano válido entre 1895 e 2030.'
  }
  return null
}

export function formatarAno(ano) {
  const num = Number(ano)
  if (isNaN(num)) {
    throw new Error('Ano inválido para formatação')
  }
  return `Ano: ${num}`
}
