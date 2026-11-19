import '@testing-library/jest-dom'
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Cartao } from './Cartao'
import { Formulario } from './Formulario'

describe('Testes de Componentes com RTL', () => {
  it('1. Cartao exibe o título e gênero do filme na tela', () => {
    const filmeTeste = {
      id: 1,
      titulo: 'Interestelar',
      genero: 'Ficção Científica',
      ano: 2014
    }

    render(
      <Cartao
        filme={filmeTeste}
        onEditar={vi.fn()}
        onExcluir={vi.fn()}
      />
    )

    expect(screen.getByText('Interestelar')).toBeInTheDocument()
    expect(screen.getByText('Ficção Científica')).toBeInTheDocument()
  })

  it('2. Formulario exibe alerta de validação ao enviar campos vazios', () => {
    const salvarMock = vi.fn()

    render(
      <Formulario
        onSalvar={salvarMock}
        filmeEmEdicao={null}
        onCancelar={vi.fn()}
      />
    )

    const botao = screen.getByRole('button', { name: /cadastrar/i })
    fireEvent.click(botao)

    expect(screen.getByRole('alert')).toHaveTextContent('O título é obrigatório.')
    expect(salvarMock).not.toHaveBeenCalled()
  })
})