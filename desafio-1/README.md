# Desafio 1 - Criar um componente de input

## Decisões de implementação

- Criação de um hook de debounce (`useDebounce`) para otimizar a performance do filtro de texto, evitando chamadas excessivas à função de filtragem enquanto o usuário digita;
- Criação de um hook customizado `useTextFilter` para encapsular a lógica do filtro de texto;
- O componente de input é __controlado__, recebendo o valor e a função de atualização via props, permitindo maior flexibilidade e controle sobre o estado do input;
- A filtragem é feita de forma case-insensitive e ignorando espaços em branco;

### Trade-offs

- Não foi criado um hook de debounce (`useDebounce`) + filtro de texto (`useTextFilter`) para abstrair a lógica de filtragem e debounce em um único hook, pois isso traria uma complexidade desnecessária para o desafio, além de reduzir a reusabilidade dos hooks em outros contextos onde apenas um deles seria necessário;

## Testes

- Testes unitários para o hook `useTextFilter`, cobrindo casos de filtragem normal, ignorando case e espaços, e retorno de array vazio quando não há correspondências;
- Testes unitários para o hook `useDebounce`, verificando se ele retorna o valor atualizado após o tempo de debounce;
- Testes unitários para o componente `Input`, verificando se ele renderiza com o valor correto;
- Testes unitários para o componente `List`, verificando se ele renderiza os itens corretamente e se exibe a mensagem de vazio quando não há itens para mostrar;
- Testes de integração para o componente `App`, garantindo que a interação entre os componentes e hooks funcione corretamente.

> A lógica de debounce é validada nos testes unitários do hook `useDebounce`; nos testes de integração do App, o debounce é mockado para garantir determinismo.

### Cobertura de testes

File                  | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------------------|---------|----------|---------|---------|-------------------
All files             |     100 |      100 |     100 |     100 |
 src                  |     100 |      100 |     100 |     100 |
  App.tsx             |     100 |      100 |     100 |     100 |
 src/components/Input |     100 |      100 |     100 |     100 |
  index.tsx           |     100 |      100 |     100 |     100 |
 src/components/List  |     100 |      100 |     100 |     100 |
  index.tsx           |     100 |      100 |     100 |     100 |
 src/hooks            |     100 |      100 |     100 |     100 |
  use-debounce.ts     |     100 |      100 |     100 |     100 |
  use-text-filter.ts  |     100 |      100 |     100 |     100 |
