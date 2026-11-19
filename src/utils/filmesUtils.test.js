import { describe, it, expect } from 'vitest'
import { filtrarFilmes, validarFilme, formatarAno } from './filmesUtils'

describe('Testes das Funções Puras (filmesUtils)', () => {
  const lista = [
    { id: 1, titulo: 'Matrix', genero: 'Ficção Científica', ano: 1999 },
    { id: 2, titulo: 'Pulp Fiction', genero: 'Crime', ano: 1994 },
    { id: 3, titulo: 'O Poderoso Chefão', genero: 'Drama', ano: 1972 }
  ]

  it('1. Deve filtrar por termo presente no título', () => {
    const resultado = filtrarFilmes(lista, 'matrix')
    expect(resultado).toHaveLength(1)
    expect(resultado[0].titulo).toBe('Matrix')
  })

  it('2. Deve retornar toda a lista caso a busca esteja em branco', () => {
    const resultado = filtrarFilmes(lista, '')
    expect(resultado).toHaveLength(3)
  })

  it('3. Deve validar os campos obrigatórios corretamente', () => {
    expect(validarFilme({ titulo: '', genero: 'Ação', ano: 2020 })).toBe('O título é obrigatório.')
    expect(validarFilme({ titulo: 'Avatar', genero: '', ano: 2020 })).toBe('O gênero é obrigatório.')
    expect(validarFilme({ titulo: 'Avatar', genero: 'Ficção Científica', ano: 2009 })).toBeNull()
  })

  it('4. Deve disparar erro (toThrow) se os parâmetros forem nulos ou inválidos', () => {
    expect(() => validarFilme(null)).toThrow('Dados do filme não foram fornecidos')
    expect(() => formatarAno('texto-invalido')).toThrow('Ano inválido para formatação')
  })
})