import React, { useState } from 'react'

export function Coracao() {
  const [aberto, setAberto] = useState(false)

  return (
    <div className="container-recuperacao">
      {aberto && (
        <div className="painel-recuperacao" role="dialog">
          <strong>Recuperação de Nota</strong>
          <p>Opção de substituição de nota ativada para esta entrega.</p>
          <button type="button" onClick={() => setAberto(false)}>Fechar</button>
        </div>
      )}

      <button
        type="button"
        className="botao-coracao"
        onClick={() => setAberto(!aberto)}
        title="Recuperação de Nota"
        aria-label="Recuperação de Nota"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#dc2626"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>
    </div>
  )
}