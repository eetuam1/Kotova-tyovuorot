// Esihenkilön etusivu ja toiminnan yhteenveto.

import StatCard from "./StatCard";
import ShiftTable from "../shifts/ShiftTable";
import ExceptionList from "../exceptions/ExceptionList";

function ManagerDashboard({
  shifts,
  employees,
  exceptions,
  onHandleException,
}) {
  const pendingExceptions = exceptions.filter(
    (exception) => exception.status === "pending"
  );

  return (
    <>
      <section className="stats-grid">
        <StatCard
          title="Työvuoroja"
          value={shifts.length}
        />
        <StatCard
          title="Työntekijöitä"
          value={employees.length}
        />
        <StatCard
          title="Avoimia poikkeamia"
          value={pendingExceptions.length}
          warning
        />
      </section>
      <section className="content-card">
        <h2>Viimeisimmät työvuorot</h2>

        <ShiftTable
          shifts={shifts}
          employees={employees}
        />
      </section>
      <section className="content-card">
        <h2>Avoimet poikkeamat</h2>
        {pendingExceptions.length === 0 ? (
          <p>Ei avoimia poikkeamia.</p>
        ) : (
          <ExceptionList
            exceptions={pendingExceptions}
            employees={employees}
            shifts={shifts}
            onHandleException={onHandleException}
          />
        )}
      </section>
    </>
  );
}

export default ManagerDashboard;