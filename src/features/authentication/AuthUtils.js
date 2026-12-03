/**
 * Kirjautumiseen liittyvät apufunktiot.
 */

// Tarkistaa käyttäjän kirjautumistiedot.
export function authenticateUser(users, username, password) {
  return (
    users.find(
      (user) =>
        user.username === username.trim() &&
        user.password === password
    ) || null
  );
}
