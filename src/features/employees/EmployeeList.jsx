// Esihenkilön työntekijälista.

function EmployeeList({ employees }) {
  if (!employees || employees.length === 0) {
    return <p>Työntekijöitä ei ole lisätty.</p>;
  }

  return (
    <section className="content-card">
      <h2>Työntekijät</h2>
      <div className="employee-grid">
        {employees.map((employee) => (
          <div className="employee-card" key={employee.id}>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EmployeeList;