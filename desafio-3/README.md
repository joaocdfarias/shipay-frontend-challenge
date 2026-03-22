# Desafio 3 - Stack Trace Error

```bash
TypeError: Cannot read properties of null (reading 'map')
  at ProductDisplay (http://localhost:3000/static/js/main.chunk.js:XXX:YY)
  at renderWithHooks (http://localhost:3000/static/js/vendors~main.chunk.js:AAAA:BB)
  at mountIndeterminateComponent (http://localhost:3000/static/js/vendors~main.chunk.js:BBBB:CC)
  ... (outras linhas do stack trace)
```

## Análise do Stack Trace

A provável causa do erro é que o componente `ProductDisplay` está tentando acessar a propriedade `map` de um valor que é `null`. Isso sugere que a variável ou estado que deveria conter a lista de produtos não foi inicializada corretamente ou está sendo setada como `null` em algum ponto do código.

Os cenários mais comuns para que isso aconteça são:

1. Estado inicial recebendo como `null` em vez de um array vazio. Algo como `useState<Product[] | null>(null)` em vez de `useState<Product[]>([])`.
2. API pode estar retornando `null` ou um valor inesperado, e o código não está lidando com essa possibilidade antes de tentar usar o método `map`.

## Solução Proposta

Para resolver esse problema, temos duas abordagens principais:

- **Inicializar o estado com um array vazio**: Isso garante que o componente sempre tenha um array para trabalhar, mesmo que a API ainda não tenha retornado os dados.

```javascript
const [products, setProducts] = useState<Product[]>([]);
```

- **Adicionar uma verificação condicional antes de usar `map`**: Isso garante que o código só tente acessar `map` se a variável não for `null`.

```javascript
const safeProducts = products ?? [];

return (
  <div>
    {safeProducts.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);
```

> Poderíamos ter utilizado o optional chaining `products?.map(...)`, mas isso apenas esconde o erro, e não resolve a raiz do problema, que é a falta de inicialização adequada do estado. A melhor prática é garantir que o estado seja inicializado corretamente para evitar esse tipo de erro.
