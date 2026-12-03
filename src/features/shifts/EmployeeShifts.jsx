// Työntekijän omien työvuorojen lista.

import { sortShifts, getStatusLabel } from "./ShiftUtils";

function EmployeeShifts({
  shifts,
  exceptions,
  employeeId,
  onReportException,
  onCompleteShift,
  onViewCompletion,
}) {
  const sortedShifts = sortShifts(shifts);

  function hasPendingException(shiftId) {
    return exceptions.some(
      (exception) =>
        exception.shiftId === shiftId &&
        exception.employeeId === employeeId &&
        exception.status === "pending"
    );
  }

  return (
    <section className="content-card">
      <h2>Työvuorolistani</h2>

      {sortedShifts.length === 0 ? (
        <p>Sinulla ei ole tällä hetkellä työvuoroja.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Kohde</th>
                <th>Päivämäärä</th>
                <th>Työaika</th>
                <th>Tila</th>
                <th>Toiminnot</th>
              </tr>
            </thead>
            <tbody>
              {sortedShifts.map((shift) => {
                const pendingException = hasPendingException(shift.id);

                return (
                  <tr key={shift.id}>
                    <td>{shift.location}</td>
                    <td>{shift.date}</td>
                    <td>
                      {shift.startTime}–{shift.endTime}
                    </td>
                    <td>
                      <span className={`status ${shift.status}`}>
                        {getStatusLabel(shift.status)}
                      </span>
                    </td>
                    <td>
                      {shift.status === "completed" ? (
                        <button
                          className="secondary-button"
                          onClick={() => onViewCompletion(shift)}
                        >
                          Tarkastele
                        </button>
                      ) : pendingException ? (
                        <span className="status pending">
                          Ilmoitus käsittelyssä
                        </span>
                      ) : (
                        <>
                          <button
                            className="action-button"
                            onClick={() => onCompleteShift(shift)}
                          >
                            Merkitse toteutuneeksi
                          </button>

                          <button
                            className="secondary-button"
                            onClick={() => onReportException(shift)}
                          >
                            Ilmoita esteestä
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default EmployeeShifts;