<div align="center">

# Equilíbrium

**Um jogo de Árvores AVL em que a árvore nunca se rebalanceia sozinha. Quem corrige é você.**

[![Jogar agora](https://img.shields.io/badge/▶_Jogar_agora-no_navegador-22c55e?style=for-the-badge)](https://pedrodereky.github.io/equilibrium-maker/)

[![CI](https://github.com/pedrodereky/equilibrium-maker/actions/workflows/ci.yml/badge.svg)](https://github.com/pedrodereky/equilibrium-maker/actions/workflows/ci.yml)
[![Demo](https://github.com/pedrodereky/equilibrium-maker/actions/workflows/pages.yml/badge.svg)](https://github.com/pedrodereky/equilibrium-maker/actions/workflows/pages.yml)
![52 testes](https://img.shields.io/badge/testes-52_passando-22c55e)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Idioma](https://img.shields.io/badge/idioma-pt--BR-009c3b)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-yellow)](LICENSE)

<img src="docs/img/jogada.gif" alt="Partida do Equilíbrium: as chaves entram na árvore, o nó 25 fica com FB −2 e o jogador aplica a rotação simples à esquerda" width="860">

</div>

Nos visualizadores de AVL (como o VisuAlgo), você digita uma chave, clica em "Inserir" e
só **assiste** a árvore se rebalancear. O Equilíbrium faz o contrário: a cada desbalanceamento
**você** precisa achar o nó crítico e escolher a rotação certa (LL, RR, LR ou RL). Errou demais?
A estrutura degenera em lista encadeada, a busca vira O(n) e a partida acaba.

Feito para a disciplina de Estruturas de Dados II (Ciência da Computação), mas serve para
qualquer pessoa que esteja estudando para prova, entrevista técnica ou maratona.

### ✨ Destaques

- 🎯 **Aprender fazendo:** você decide cada rotação. Nada acontece sozinho.
- 🧭 **4 fases progressivas:** do tutorial com dicas passo a passo até o modo contra o tempo.
- 🌳 **AVL × BST lado a lado:** a mesma sequência numa BST comum mostra por que o balanceamento importa.
- 💡 **Explicação a cada jogada:** fator de balanceamento, altura e o motivo de cada caso.
- ⌨️ **Atalhos de teclado** (1 a 4 para as rotações, `M` para o som) e efeitos sonoros sintetizados.
- 🧪 **Lógica 100% testada:** a AVL é feita de funções puras e imutáveis, com 52 testes no Vitest.
- 🔒 **Sem login e sem backend:** progresso e recordes ficam no `localStorage`.

|                       Menu                        |                                      Partida                                      |
| :-----------------------------------------------: | :-------------------------------------------------------------------------------: |
| ![Menu inicial do Equilíbrium](docs/img/menu.png) | ![Fase 1 com o nó crítico 25 destacado e a dica passo a passo](docs/img/jogo.png) |

> Gostou? Deixe uma ⭐ no repositório. Isso ajuda outras pessoas estudando AVL a encontrarem o jogo.

## Como rodar

```sh
npm i
npm run dev      # servidor de desenvolvimento
npm run test     # 52 testes da lógica da AVL e das regras do jogo (Vitest)
npm run build    # build de produção
npm run lint     # ESLint
```

A demo é publicada no GitHub Pages pelo workflow [`pages.yml`](.github/workflows/pages.yml) a
cada push na `main`. Com `GITHUB_PAGES_BASE=/equilibrium-maker`, o build gera páginas estáticas
pré-renderizadas com esse prefixo. Sem a variável, o build continua igual ao do Lovable.

## Estrutura

| Caminho                            | Papel                                                                                                                                                                                                                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/avl.ts`                   | Toda a lógica da AVL: funções puras e imutáveis (`insertBST`, `height`, `balanceFactor`, `findCriticalNode`, `classifyCase`, `rotateLeft`, `rotateRight`, `applyCorrection`, `isValidBST`, `isValidAVL`, `computeLayout`). A interface nunca calcula FB nem decide rotações por conta própria. |
| `src/lib/avl.test.ts`              | Testes da AVL, incluindo os quatro casos canônicos, a inserção de 1 a 15 e as sequências fixas das fases 1 e 2.                                                                                                                                                                                |
| `src/hooks/useEquilibrium.ts`      | Máquina de estados da partida: fila de chaves, pontuação, combo, estabilidade, cronômetro.                                                                                                                                                                                                     |
| `src/hooks/useEquilibrium.test.ts` | Testes das regras do jogo (pontuação, erros que não alteram a árvore, derrota, "Revelar FB").                                                                                                                                                                                                  |
| `src/data/levels.ts`               | As quatro fases e o sorteio validado da sequência mista.                                                                                                                                                                                                                                       |
| `src/lib/som.ts`                   | Efeitos sonoros sintetizados com a Web Audio API, sem arquivos de áudio.                                                                                                                                                                                                                       |
| `src/components/jogo/`             | Árvore em SVG, HUD, botões de rotação, painéis e telas de resultado.                                                                                                                                                                                                                           |
| `src/routes/`                      | Menu, seleção de fase, jogo, "Como jogar" e recordes.                                                                                                                                                                                                                                          |

## Regras da AVL adotadas

- Árvore binária de busca com chaves inteiras únicas (chave repetida é rejeitada com aviso).
- Altura: nó nulo = −1, folha = 0.
- FB(n) = altura(esquerda) − altura(direita); válido em {−1, 0, +1}, |FB| = 2 é desbalanceado.
- Nó crítico: subindo do nó inserido até a raiz, o primeiro (mais profundo) com |FB| = 2.
- Casos, sendo `z` o nó crítico:
  - FB(z) = +2 e FB(z.esq) ≥ 0 → **LL** → rotação simples à direita em z
  - FB(z) = +2 e FB(z.esq) < 0 → **LR** → esquerda em z.esq, depois direita em z
  - FB(z) = −2 e FB(z.dir) ≤ 0 → **RR** → rotação simples à esquerda em z
  - FB(z) = −2 e FB(z.dir) > 0 → **RL** → direita em z.dir, depois esquerda em z
- Na inserção, uma única correção no nó crítico rebalanceia a árvore inteira.

## Fases

1. **Tutorial** — rotações simples, sequência fixa, nó crítico já destacado, 5 de estabilidade, dicas passo a passo.
2. **Rotações duplas** — sequência fixa com os casos LR e RL, o jogador acha o nó crítico, 4 de estabilidade.
3. **Misto** — 12 a 15 chaves sorteadas e validadas com `avl.ts` (mínimo de 5 correções e os 4 casos), FB oculto, "Revelar FB" custa 50 pontos, 3 de estabilidade.
4. **Contra o tempo** — igual à fase 3, com 20 segundos por desbalanceamento e bônus de tempo.

Recordes, fases desbloqueadas e a preferência de som ficam no `localStorage`. Sem backend
nesta versão.

Cada etapa da rodada tem um efeito sonoro próprio (tique da descida, alarme de
desbalanceamento, varredura da rotação, fanfarra de vitória). O botão no topo da tela de jogo
liga e desliga o som, pelo clique ou pelo atalho `M`.

## Fora do escopo desta versão

Remoção de nós, Árvore Rubro-Negra, Árvore B, login e ranking online.

## Licença

[MIT](LICENSE): use, estude, modifique e redistribua à vontade, inclusive em aulas e
materiais didáticos, desde que mantenha o aviso de copyright.

---

This project was built with [Lovable](https://lovable.dev). Continue developing it in the
[Lovable editor](https://lovable.dev/projects/1a537bb1-f1ba-4db4-8c43-0c0d0461cc8c).
