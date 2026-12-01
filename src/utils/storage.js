/**
 * Tiedon tallennukseen ja lataamiseen liittyvät funktiot.
 * Sovellus käyttää selaimen localStorage-muistia tietojen säilyttämiseen.
 * Jos tallennettuja tietoja ei löydy, käytetään initialData-tiedoston esimerkkitietoja.
 */

import {
  initialUsers,
  initialEmployees,
  initialShifts,
  initialExceptions,
} from "../data/initialData";

// Ladataan sovelluksen tiedot selaimen muistista.
// Jos tietoja ei vielä ole tallennettu, käytetään oletuksena alkutietoja.

export function loadData() {
  return {
    users: JSON.parse(
      localStorage.getItem("users")
    ) || initialUsers,

    employees: JSON.parse(
      localStorage.getItem("employees")
    ) || initialEmployees,

    shifts: JSON.parse(
      localStorage.getItem("shifts")
    ) || initialShifts,

    exceptions: JSON.parse(
      localStorage.getItem("exceptions")
    ) || initialExceptions,
  };
}

// Tallennetaan sovelluksen nykyiset tiedot selaimen localStorage-muistiin.
// Näin tehdyt muutokset säilyvät myös sivun päivittämisen jälkeen.

export function saveData(data) {
  localStorage.setItem("users", JSON.stringify(data.users));
  localStorage.setItem("employees", JSON.stringify(data.employees));
  localStorage.setItem("shifts", JSON.stringify(data.shifts));
  localStorage.setItem("exceptions", JSON.stringify(data.exceptions));
}