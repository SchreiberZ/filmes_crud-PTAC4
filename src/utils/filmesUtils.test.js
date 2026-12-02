import { describe, it, expect } from 'vitest'
import { validarFilme, filtrarFilmes } from './filmeUtils.js'

describe('Utilidades de Filme (Vitest)', () => {
  it('deve validar um filme correto sem lançar erro', () => {
    const filmeValido = { titulo: 'Matrix', genero: 'Ação', ano: 1999 }
    expect(validarFilme(filmeValido)).toBe(true)
  })

  it('deve lançar erro ao validar filme sem título (teste com toThrow)', () => {
    const filmeInvalido = { titulo: '', genero: 'Ação', ano: 1999 }
    expect(() => validarFilme(filmeInvalido)).toThrow('O título é obrigatório.')
  })

  it('deve filtrar a lista por título ou gênero corretamente', () => {
    const lista = [
      { titulo: 'Matrix', genero: 'Ação' },
      { titulo: 'Alien', genero: 'Ficção' }
    ]
    const resultado = filtrarFilmes(lista, 'action')
    expect(resultado).toHaveLength(0)
    const buscaValida = filtrarFilmes(lista, 'matrix')
    expect(buscaValida).toHaveLength(1)
  })

  it('deve retornar todos os itens se a busca for vazia', () => {
    const lista = [{ titulo: 'Matrix', genero: 'Ação' }]
    expect(filtrarFilmes(lista, '')).toHaveLength(1)
  })
})