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