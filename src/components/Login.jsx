import { useState } from "react";

function Login({ users, onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const user = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    if (!user) {
      setError("Virheellinen käyttäjätunnus tai salasana.");
      return;
    }

    onLogin(user);
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-logo">
          <img
            src="/logo-dark.svg"
            alt="Kotova"
            className="login-logo-image"
          />
          <h1>Kotova</h1>
          <span>TYÖVUOROJÄRJESTELMÄ</span>
        </div>

        <p>Kirjaudu sisään jatkaaksesi.</p>

        <label>Käyttäjätunnus</label>

        <input
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          required
        />

        <label>Salasana</label>

        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit">Kirjaudu sisään</button>
      </form>
    </div>
  );
}

export default Login;