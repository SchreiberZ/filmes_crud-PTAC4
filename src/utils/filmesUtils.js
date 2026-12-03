export function formatarAno(ano) {
  if (!ano || typeof ano !== 'number' || ano < 1888) {
    throw new Error('Ano inválido para lançamento de filme.')
  }
  return `Ano de Lançamento: ${ano}`
}

export function filtrarFilmes(filmes, termo) {
  if (!Array.isArray(filmes)) return []
  if (!termo || !termo.trim()) return filmes

  const termoLower = termo.toLowerCase().trim()
  return filmes.filter(
    (f) =>
      f.titulo.toLowerCase().includes(termoLower) ||
      f.genero.toLowerCase().includes(termoLower)
  )
}

export function validarFilme({ titulo, genero, ano }) {
  if (!titulo || !titulo.trim()) return 'O título é obrigatório.'
  if (!genero || !genero.trim()) return 'O gênero é obrigatório.'
  if (!ano || isNaN(Number(ano))) return 'O ano deve ser um número válido.'
  return null
}