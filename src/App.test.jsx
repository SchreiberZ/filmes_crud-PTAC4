import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App.jsx'

describe('Componentes do App (React Testing Library)', () => {
  it('deve renderizar o título do cabeçalho corretamente', () => {
    render(<App />)
    expect(screen.getByText(/CineCatalog/i)).toBeInTheDocument()
  })

  it('deve renderizar os campos do formulário de cadastro', () => {
    render(<App />)
    expect(screen.getByPlaceholderText(/Interestelar/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Ficção Científica/i)).toBeInTheDocument()
  })
})