import {
  initialUsers,
  initialEmployees,
  initialShifts,
  initialExceptions,
} from "../data/initialData";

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

export function saveData(data) {
  localStorage.setItem("users", JSON.stringify(data.users));
  localStorage.setItem("employees", JSON.stringify(data.employees));
  localStorage.setItem("shifts", JSON.stringify(data.shifts));
  localStorage.setItem("exceptions", JSON.stringify(data.exceptions));
}