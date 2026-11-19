# PTAC4 — Catálogo de Filmes

Aplicação desenvolvida em React + Vite para gerenciamento de um acervo pessoal de filmes, contendo listagem, cadastro, edição, remoção e filtragem local.

## Opção de API Utilizada
- **Opção B (Plano B):** Utilizou-se a API pública do **JSONPlaceholder** (recurso `/posts`), devido ao tempo hábil reduzido para finalização e sincronização da API própria do PTAS3.
- **Persistência:** Feita via simulação no estado local do React (`useState`), com chamadas HTTP reais (`GET`, `POST`, `PUT`, `DELETE`) centralizadas no arquivo `src/api.js`.

### Mapeamento dos Campos
| Campo no App | Campo no JSONPlaceholder | Descrição |
| :--- | :--- | :--- |
| `id` | `id` | Identificador do item |
| `titulo` | `title` | Título da obra |
| `genero` | `body` | Gênero do filme |
| `ano` | gerado localmente | Ano de lançamento |

---

## Como Rodar o Projeto

1. Instalar dependências:
   ```bash
   npm install