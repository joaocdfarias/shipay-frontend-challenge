# Desafio 2 - Code Review React

## Bugs críticos

### 1. Mutação direta de estado

```ts
handleNameChange(event) {
  this.state.newUserName = event.target.value;
}
```

**Problema:** O `handleNameChange` está fazendo a mutação direto do estado do component, o que é uma má prática no React. O estado deve ser atualizado usando o método `setState` para garantir que o componente seja re-renderizado corretamente.

**Solução:** Para corrigir isso, devemos usar `setState` para atualizar o estado. O código corrigido ficaria assim:

```ts
handleNameChange(event) {
  this.setState({ newUserName: event.target.value });
}
```

No método `addUser` também temos uma mutação direta do estado:

```ts
addUser() {
    const newUser = {
      id: this.state.users.length + 1,
      name: this.state.newUserName,
      email: this.state.newUserEmail
    };

    this.state.users.push(newUser);
    this.forceUpdate();

  }
```

**Problema:** O método `addUser` está mutando diretamente o array `users` usando `push`, o que pode levar a problemas de renderização e bugs.

**Solução:** Para corrigir isso, devemos criar uma nova cópia do array `users` e adicionar o novo usuário a essa cópia, em vez de mutar o array original. Também é importante gerar um ID único para cada usuário. O código corrigido ficaria assim:

```ts
addUser() {
  const newUser = {
    id: Date.now().toString(),
    name: this.state.newUserName,
    email: this.state.newUserEmail
  };
  const newUsers = [...this.state.users, newUser];
  this.setState({ users: newUsers, newUserName: '', newUserEmail: '' });
}
```

Aqui utilizamos `Date.now()` para gerar um ID único baseado no timestamp. Essa abordagem é simples e funciona bem para a maioria dos casos.

### 2. Uso do método `forceUpdate()`

O método `forceUpdate()` é usado para forçar a re-renderização de um componente, mas ele é considerado um anti-pattern, pois ele pode levar a problemas de desempenho e bugs, além de ignorar o ciclo de vida do React. Em vez de usar `forceUpdate()`, devemos garantir que o estado seja atualizado corretamente usando `setState`, o que garantirá que o componente seja re-renderizado da forma correta.

### 3. Input sem o `onChange`

Quando um input não tem um `onChange` e possui `value`, significa que ele é um input controlado, ou seja, seu valor é controlado pelo estado do componente. Isso pode levar a alguns problemas de usabilidade, como o fato do usuário não conseguir digitar no input, já que o valor do input não está sendo atualizado. Para corrigir isso, devemos adicionar um `onChange` no input e garantir que o valor do mesmo seja atualizado corretamente no estado do componente. O código corrigido ficaria assim:

```tsx
<input
  type="text"
  value={this.state.newUserName}
  onChange={this.handleNameChange}
/>
```

### 4. Geração de ID frágil

No método `addUser`, estamos usando o índice do array como ID do usuário, o que pode levar a problemas de identificação se o array for reordenado ou se removermos um item. Para corrigir isso, devemos gerar um ID único para cada usuário, por exemplo, usando uma biblioteca como `uuid`, `Date.now()` para utilizar o timestamp como ID, ou qualquer outra estratégia que garanta a unicidade dos IDs. O código corrigido ficaria assim:

```ts
import { v4 as uuidv4 } from 'uuid';

addUser() {
  const newUser = { id: uuidv4(), name: this.state.newUserName };
  const newUsers = [...this.state.users, newUser];
  this.setState({ users: newUsers, newUserName: '' });
}
```

## Code Smells

### 1. Falta da prop `key` na renderização de listas

```tsx
{this.state.users.map(user => (
  <li>
    {user.name} ({user.email})
  </li>
))}
```

Quando estamos renderizando uma lista no React, é importante que utilizemos a prop `key` para ajudar o React a identificar quais itens foram alterados, adicionados ou removidos. Para corrigir isso, devemos garantir que cada item da lista tenha uma prop `key` única.

**Solução:**

```tsx
{this.state.users.map(user => (
  <li key={user.id}>{user.name}</li>
))}
```

### 2. Métodos sem binding

Quando trabalhamos com classes no React, é importante garantir que os métodos estejam corretamente "bindados" para que possam acessar o `this` do componente. No código original, os métodos `handleNameChange` e `addUser` não estão bindados, o que pode levar a erros de referência ao tentar acessar o estado do componente. Para corrigir isso, devemos bindar os métodos no construtor da classe ou usar arrow functions para garantir que o `this` seja corretamente referenciado. O código corrigido ficaria assim:

```ts
constructor(props) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: 'Alice', email: 'alice@example.com' },
        { id: 2, name: 'Bob', email: 'bob@example.com' }
      ],
      newUserName: '',
      newUserEmail: ''
    };

    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleEmailChange = this.handleEmailChange.bind(this);
    this.addUser = this.addUser.bind(this);
  }
```

Ou usando arrow functions:

```ts
handleNameChange = (event) => {
  this.setState({ newUserName: event.target.value });
}

handleEmailChange = (event) => {
  this.setState({ newUserEmail: event.target.value });
}

addUser = () => {
  const newUser = { id: uuidv4(), name: this.state.newUserName, email: this.state.newUserEmail };
  const newUsers = [...this.state.users, newUser];
  this.setState({ users: newUsers, newUserName: '', newUserEmail: '' });
}
```

### 3. Falta de validação nos inputs de nome e email

No código original, não é feita nenhuma validação nos inputs de nome e email, o que pode levar a problemas como dados inválidos sendo adicionados na lista de usuários. Para corrigir isso, devemos adicionar uma validação para garantir que o nome e email sejam válidos antes de permitir que o usuário seja adicionado à lista. O código corrigido ficaria assim:

```ts
addUser() {
  const { newUserName, newUserEmail } = this.state;

  if (!newUserName.trim()) {
    alert('O nome do usuário não pode estar vazio.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(newUserEmail)) {
    alert('Por favor, insira um email válido.');
    return;
  }

  const newUser = { id: uuidv4(), name: newUserName, email: newUserEmail };
  const newUsers = [...this.state.users, newUser];
  this.setState({ users: newUsers, newUserName: '', newUserEmail: '' });
}
```

Ao invés do `alert`, também poderíamos exibir mensagens de erro diretamente na interface do usuário, para uma melhor experiência.

## Refatoração

### 1. Utilizando Class Components

Caso queiramos manter o uso de Class Components, podemos refatorar o código para melhorar a legibilidade e organização. Podemos separar a lógica de manipulação de estado em métodos específicos e garantir que o código esteja mais limpo e fácil de entender.

```tsx
class UserManagement extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      users: [
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" },
      ],
      newUserName: "",
      newUserEmail: "",
      error: "",
    };

    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleEmailChange = this.handleEmailChange.bind(this);
    this.addUser = this.addUser.bind(this);
  }

  handleNameChange(event) {
    this.setState({ newUserName: event.target.value, error: "" });
  }

  handleEmailChange(event) {
    this.setState({ newUserEmail: event.target.value, error: "" });
  }

  generateId() {
    return typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now().toString();
  }

  addUser() {
    const name = this.state.newUserName.trim();
    const email = this.state.newUserEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      this.setState({ error: "Nome é obrigatório." });
      return;
    }

    if (!emailRegex.test(email)) {
      this.setState({ error: "E-mail inválido." });
      return;
    }

    const newUser = {
      id: this.generateId(),
      name,
      email,
    };

    this.setState((prevState) => ({
      users: [...prevState.users, newUser],
      newUserName: "",
      newUserEmail: "",
      error: "",
    }));
  }

  render() {
    const { users, newUserName, newUserEmail, error } = this.state;

    return (
      <div>
        <h2>Gerenciamento de Usuários</h2>
        <div>
          <input
            type="text"
            placeholder="Nome do usuário"
            value={newUserName}
            onChange={this.handleNameChange}
          />
          <input
            type="email"
            placeholder="Email do usuário"
            value={newUserEmail}
            onChange={this.handleEmailChange}
          />
          <button onClick={this.addUser}>Adicionar Usuário</button>
        </div>
        {error ? <p role="alert">{error}</p> : null}
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.name} ({user.email})
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default UserManagement;
```

**Explicação**: Nessa refatoração, mantivemos o uso do Class Components, porém organizamos melhor o código, separando a lógica da manipulação de estado em métodos específicos. Também adicionamos uma função para gerar IDs únicos utilizando `crypto.randomUUID()` ou `Date.now()` como fallback. Melhoramos também a validação dos inputs, além de exibir mensagens de erro diretamente na interface do usuário (sem `alert`). Também utilizamos o `setState(prevState => ...)` para garantir que estamos atualizando o estado de forma segura, especialmente quando dependemos do estado anterior.

### 2. Utilizando Functional Components e Hooks

Atualmente o React utiliza componentes funcionais e hooks como padrão, dado que os Class Components continua suportado, porém componentes funcionais passaram a ser o padrão. Refatorar o código para utilizar componentes funcionais e hooks pode melhorar e muito a legibilidade, organização e manutenção do código, além de aproveitar os hooks para lidar com estados e efeitos colaterais de forma mais simples. A refatoração para componentes funcionais ficaria assim:

```tsx
import { useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
}

function generateId() {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString();
}

function UserManagement() {
  const [users, setUsers] = useState<User[]>([
    { id: "1", name: "Alice", email: "alice@example.com" },
    { id: "2", name: "Bob", email: "bob@example.com" },
  ]);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [error, setError] = useState("");

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewUserName(event.target.value);
    setError("");
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNewUserEmail(event.target.value);
    setError("");
  };

  const addUser = () => {
    const name = newUserName.trim();
    const email = newUserEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setError("Nome é obrigatório.");
      return;
    }

    if (!emailRegex.test(email)) {
      setError("E-mail inválido.");
      return;
    }

    setUsers((prev) => [...prev, { id: generateId(), name, email }]);
    setNewUserName("");
    setNewUserEmail("");
    setError("");
  };

  return (
    <div>
      <h2>Gerenciamento de Usuários</h2>
      <div>
        <input
          type="text"
          placeholder="Nome do usuário"
          value={newUserName}
          onChange={handleNameChange}
        />
        <input
          type="email"
          placeholder="Email do usuário"
          value={newUserEmail}
          onChange={handleEmailChange}
        />
        <button onClick={addUser}>Adicionar Usuário</button>
      </div>
      {error ? <p role="alert">{error}</p> : null}
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserManagement;
```
