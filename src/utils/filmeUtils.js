export const formatarAno = (ano) => {
  if (!ano) return 'Ano N/A'
  return `Ano: ${ano}`
}

export const validarFilme = (filme) => {
  if (!filme.titulo || !filme.titulo.trim()) {
    throw new Error('O título é obrigatório.')
  }
  if (!filme.genero || !filme.genero.trim()) {
    throw new Error('O gênero é obrigatório.')
  }
  if (!filme.ano || isNaN(filme.ano) || Number(filme.ano) < 1895) {
    throw new Error('Ano inválido.')
  }
  return true
}

export const filtrarFilmes = (lista = [], termo = '') => {
  if (!termo.trim()) return lista
  const busca = termo.toLowerCase().trim()
  return lista.filter(
    (item) =>
      item.titulo.toLowerCase().includes(busca) ||
      item.genero.toLowerCase().includes(busca)
  )
}
