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