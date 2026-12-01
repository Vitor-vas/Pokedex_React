# 🎮 Pokédex React + Vite

Pokédex interativa feita com **React + Vite** para a Atividade 03 (Pair Programming).
O visual segue o estilo clássico de Pokédex: moldura vermelha, painéis em tons de azul-turquesa e fonte pixelada.

## ✨ Funcionalidades

- 🐾 Lista com os 151 Pokémon (ID, nome, tipos, HP, Atk, Def, Sp.Atk, Sp.Def e Speed em cada card)
- 🔎 Pesquisa por **nome** ou **ID** em tempo real
- 🧬 Filtro por tipo (tipos carregados da API)
- 📄 Painel de detalhes com barras de atributos animadas, total e treinadores que possuem o Pokémon
- ➕ Cadastro, ✏️ edição e 🗑️ exclusão de Pokémon pela API
- 🧑‍🚀 Tela de **Treinadores** (nome, insígnias e time; clicar em um Pokémon abre ele na Pokédex)
- ⚠️ Tratamento de "nenhum Pokémon encontrado"
- ⭐ Favoritos (salvos no `localStorage`)
- ⚔️ Comparação entre dois Pokémon
- 📊 Ordenação por HP, Attack, Defense, Special Attack, Special Defense, Speed, Nome e ID
- 🎲 Pokémon aleatório
- 🌙 Dark mode (salvo no `localStorage`)
- 📱 Layout responsivo (desktop, tablet e smartphone)

## ▶️ Como executar

O backend Spring Boot precisa estar rodando em `http://localhost:8080`.

```bash
npm install
npm run dev
```

Abra no navegador: **http://localhost:5173**

> Requer Node.js 20.19+ ou 22.12+. Para usar outra URL de API, defina `VITE_API_URL`.

## 📦 Dependências adicionais

- [`motion`](https://motion.dev) — animações (`import { motion } from "motion/react"`)

## 📁 Dados

Os dados são carregados da API Spring Boot em `http://localhost:8080` (ou da URL definida em `VITE_API_URL`). O antigo `src/data/pokedex-data.json` não é mais utilizado pela aplicação.

## 🖼️ Imagens (fonte externa)

As imagens dos Pokémon vêm do repositório público de sprites da **PokéAPI**:
`https://github.com/PokeAPI/sprites`

- Cards: `sprites/pokemon/{id}.png`
- Detalhes e comparação: `sprites/pokemon/other/official-artwork/{id}.png`

Os dados da aplicação vêm da API Spring Boot. Sem internet, as imagens não carregam.

## 🧩 Organização do projeto

```text
src/
├── assets/image/          # imagens locais (opcional)
├── components/
│   ├── Header.jsx         # título, abas, contadores e tema
│   ├── SearchBar.jsx      # campo de pesquisa
│   ├── Filters.jsx        # tipo, ordenação, favoritos e aleatório
│   ├── PokemonForm.jsx    # formulário de cadastro e edição
│   ├── PokemonList.jsx    # grade de cards (+ estado vazio)
│   ├── PokemonCard.jsx    # card de um Pokémon
│   ├── PokemonDetails.jsx # painel de detalhes
│   ├── StatBar.jsx        # barra de atributo
│   ├── TypeBadge.jsx      # etiqueta de tipo
│   ├── TrainersView.jsx   # tela de treinadores
│   ├── CompareTray.jsx    # barra de seleção para comparar
│   ├── CompareModal.jsx   # modal de comparação
│   └── EmptyState.jsx     # mensagem de "nada encontrado"
├── data/pokedex-data.json
├── hooks/useLocalStorage.js
├── services/api.js         # chamadas à API Spring Boot
├── style/                 # um CSS por componente + index.css (tema) e App.css (layout)
├── utils/                 # typeColors.js e pokemon.js (funções auxiliares)
├── App.jsx                # estados, filtros e composição dos componentes
└── main.jsx
```
