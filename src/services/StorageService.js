// Sovelluksen tietojen lataaminen ja tallentaminen selaimen muistiin.

import {
  initialUsers,
  initialEmployees,
  initialShifts,
  initialExceptions,
} from "../data/initialData";

export function loadData() {
  return {
    users: loadItem("users", initialUsers),
    employees: loadItem("employees", initialEmployees),
    shifts: loadItem("shifts", initialShifts),
    exceptions: loadItem("exceptions", initialExceptions),
  };
}

function loadItem(key, fallback) {
  const savedValue = localStorage.getItem(key);

  if (savedValue === null) {
    return fallback;
  }

  try {
    return JSON.parse(savedValue);
  } catch (error) {
    console.error(`Tietojen lataaminen epäonnistui: ${key}`, error);
    return fallback;
  }
}

export function saveData(data) {
  localStorage.setItem("users", JSON.stringify(data.users));
  localStorage.setItem("employees", JSON.stringify(data.employees));
  localStorage.setItem("shifts", JSON.stringify(data.shifts));
  localStorage.setItem("exceptions", JSON.stringify(data.exceptions));
}