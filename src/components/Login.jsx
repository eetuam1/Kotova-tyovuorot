/**
 * Kirjautumisnäkymä.
 * Käyttäjä syöttää tunnuksensa, joiden perusteella sovellus
 * tarkistaa käyttäjän ja ohjaa hänet oikeaan näkymään.
 */

import { useState } from "react";

function Login({ users, onLogin }) {
  // Tallennetaan käyttäjän syöttämät kirjautumistiedot ja mahdollinen virheilmoitus.
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

  // Käsitellään kirjautuminen ja tarkistetaan tunnusten oikeellisuus.
  function handleSubmit(event) {
    event.preventDefault();

    // Etsitään käyttäjä, jonka käyttäjätunnus ja salasana täsmäävät syötettyihin tietoihin.
    const user = users.find(
      (user) =>
        user.username === username &&
        user.password === password
    );

    // Näytetään virheilmoitus, jos kirjautumistietoja ei löydy.
    if (!user) {
      setError("Virheellinen käyttäjätunnus tai salasana.");
      return;
    }

    // Välitetään kirjautunut käyttäjä sovelluksen pääkomponentille.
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

        {/* Näytetään virheilmoitus, jos kirjautumistiedot ovat väärin. */}
        {error && <p className="login-error">{error}</p>}

        <button type="submit">Kirjaudu sisään</button>
      </form>
    </div>
  );
}

export default Login;