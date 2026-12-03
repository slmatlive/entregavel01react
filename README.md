# Estante de leituras

**Entregável 1 · Semana 08 · Fundamentos de React e componentes**

Uma página para organizar uma roda de leitura com três propostas e um roteiro de conversa.

## Tecnologias

React 19, JavaScript com JSX, Vite 8 e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `src/components/Header.jsx` e `Footer.jsx` recebem o título e o texto do rodapé.
- `Card.jsx` é reutilizado para conto, poema e crônica. O `App` passa as informações por props.
- `Lista.jsx` recebe um array de strings e gera uma `<ul>` com `.map()`. Neste roteiro, cada frase é única e serve de `key` estável.
- `src/App.jsx` reúne os componentes em um Fragment (`<>...</>`).

## Roteiro de verificação

Abra a página e confira os três cartões e os três passos do roteiro. Para experimentar as props, altere a descrição de uma leitura no array `leituras` em `src/App.jsx` e observe o cartão correspondente.

## Reflexão

**Como as abordagens imperativa e declarativa diferem? O que o Virtual DOM faz pelo desempenho?**

Em JavaScript imperativo, o código descreve cada operação no DOM. Para acrescentar um passo ao roteiro, por exemplo, seria preciso criar um `li`, preencher seu texto e inseri-lo na lista. No React, o componente descreve como a lista deve aparecer para os dados atuais. O método `.map()` transforma cada frase em JSX, e o React cuida das alterações na tela.

O Virtual DOM é uma representação em memória da interface. Na reconciliação, o React compara as descrições das renderizações, usa o tipo dos elementos e suas chaves para reconhecer itens e aplica ao DOM as alterações necessárias. Isso pode reduzir escritas e permite agrupar atualizações. A comparação também tem custo, e o desempenho depende do caso.
