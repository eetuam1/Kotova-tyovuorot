// Työvuoroihin liittyvät yhteiset apufunktiot.

// Muutetaan työvuoron tila selkokieliseksi.
export function getStatusLabel(status) {
  const statuses = {
    planned: "Suunniteltu",
    completed: "Valmis",
    exception: "Poikkeama",
    pending: "Odottaa käsittelyä",
    available: "Vapaa",
  };

  return statuses[status] || status;
}

export function getEmployeeName(employees, employeeId) {
  const employee = employees.find(
    (employee) => employee.id === employeeId
  );

  return employee ? employee.name : "Vapaa työvuoro";
}

export function sortShifts(shifts) {
  return [...shifts].sort((a, b) => {
    const dateComparison = a.date.localeCompare(b.date);

    if (dateComparison !== 0) {
      return dateComparison;
    }

    return a.startTime.localeCompare(b.startTime);
  });
}