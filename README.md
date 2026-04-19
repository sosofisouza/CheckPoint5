# Checkpoint Project - Estrutura de Arquivos

```
checkpoint-project/
│
├── index.html
│
├── css/
│   ├── reset.css         → Reset e normalização
│   ├── global.css        → Variáveis CSS e estilos base
│   ├── navbar.css        → Sessão: menu fixo
│   ├── hero.css          → Sessão 1: Início / Hero
│   ├── integrantes.css   → Sessão 2: Integrantes
│   ├── pokemons.css      → Sessão 3: Pokémons + filtros
│   ├── modal.css         → Modal do Pokémon
│   ├── cartas.css        → Sessão 4: Cartas + formulário
│   └── footer.css        → Sessão 5: Footer
│
├── js/
│   ├── data.js           → Array de dados dos Pokémons
│   ├── pokemons.js       → Renderização e filtro dos cards
│   ├── modal.js          → Abertura/fechamento do modal
│   ├── cartas.js         → Formulário e preview da carta
│   └── main.js           → Inicialização e scroll da navbar
│
└── assets/
    ├── images/           → Imagens (fundo hero, banner footer, carta)
    └── icons/            → Ícones e sprites dos Pokémons
```

## Fontes utilizadas
- **Press Start 2P** → Títulos (via Google Fonts)
- **Noto Serif** → Textos (via Google Fonts)

## Paleta de cores
| Variável               | Valor     | Uso                        |
|------------------------|-----------|----------------------------|
| `--color-white`        | `#FBF6F3` | Fundo claro                |
| `--color-blue`         | `#6D86DD` | Fundo azul das seções      |
| `--color-blue-dark`    | `#27a3ff` | Gradiente hero             |
| `--color-blue-light`   | `#e4ffff` | Gradiente hero             |
| `--color-btn-card`     | `#7CAAC9` | Botão Enviar               |
| `--color-btn-card-hover` | `#5881AE` | Botão Enviar hover       |
