import { describe, it, expect } from 'vitest'
import { formatarAno, filtrarFilmes, validarFilme } from './filmesUtils'

describe('Funções Puras - filmesUtils', () => {
  it('deve formatar o ano corretamente', () => {
    expect(formatarAno(1999)).toBe('Ano de Lançamento: 1999')
  })

  it('deve lançar erro quando o ano for inválido (teste toThrow)', () => {
    expect(() => formatarAno(1800)).toThrow('Ano inválido para lançamento de filme.')
  })

  it('deve filtrar a lista de filmes pelo termo de busca', () => {
    const lista = [
      { titulo: 'Matrix', genero: 'Sci-Fi' },
      { titulo: 'Gladiador', genero: 'Ação' }
    ]
    const resultado = filtrarFilmes(lista, 'matrix')
    expect(resultado).toHaveLength(1)
    expect(resultado.titulo).toBe('Matrix')
  })

  it('deve validar se os campos do filme estão preenchidos', () => {
    expect(validarFilme({ titulo: '', genero: 'Drama', ano: 2020 })).toBe('O título é obrigatório.')
    expect(validarFilme({ titulo: 'Duna', genero: 'Sci-Fi', ano: 2021 })).toBeNull()
  })
})