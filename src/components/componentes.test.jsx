import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Cartao from './Cartao'
import Formulario from './Formulario'

describe('Testes de Componentes (RTL)', () => {
  it('deve renderizar os detalhes do filme no componente Cartao', () => {
    const filme = { id: '1', titulo: 'Interstellar', genero: 'Sci-Fi', ano: 2014 }
    render(<Cartao filme={filme} />)

    expect(screen.getByText('Interstellar')).toBeInTheDocument()
    expect(screen.getByText('Sci-Fi')).toBeInTheDocument()
    expect(screen.getByText('Ano: 2014')).toBeInTheDocument()
  })

  it('deve exibir mensagem de erro ao submeter o Formulário vazio', () => {
    render(<Formulario onSalvar={() => {}} />)

    const btnSalvar = screen.getByRole('button', { name: /salvar/i })
    fireEvent.click(btnSalvar)

    expect(screen.getByRole('alert')).toHaveTextContent('O título é obrigatório.')
  })
})