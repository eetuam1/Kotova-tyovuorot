// Poikkeamailmoituksiin liittyvät yhteiset apufunktiot.

// Muutetaan poikkeaman tila selkokieliseksi.
export function getExceptionStatusLabel(status) {
  const statuses = {
    pending: "Odottaa käsittelyä",
    handled: "Käsitelty",
  };

  return statuses[status] || status;
}

export function getExceptionEmployeeName(employees, employeeId) {
  const employee = employees.find(
    (employee) => employee.id === employeeId
  );

  return employee ? employee.name : "Tuntematon työntekijä";
}

export function getRelatedShift(shifts, shiftId) {
  return shifts.find((shift) => shift.id === shiftId) || null;
}