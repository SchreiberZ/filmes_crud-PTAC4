import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Cartao from './Cartao.jsx'
import Formulario from './Formulario.jsx'

describe('Testes de Componentes com RTL', () => {
  it('1. Cartao exibe o título e gênero do filme na tela', () => {
    const filme = { titulo: 'Matrix', genero: 'Ação', ano: 1999 }
    render(<Cartao filme={filme} />)

    expect(screen.getByText('Matrix')).toBeInTheDocument()
    expect(screen.getByText('Ação')).toBeInTheDocument()
  })

  it('2. Formulario exibe alerta de validação ao enviar campos vazios', () => {
    const salvarMock = vi.fn()
    render(<Formulario onSalvar={salvarMock} />)

    const botao = screen.getByRole('button', { name: /cadastrar/i })
    fireEvent.click(botao)

    expect(screen.getByRole('alert')).toHaveTextContent('O título é obrigatório.')
    expect(salvarMock).not.toHaveBeenCalled()
  })
})