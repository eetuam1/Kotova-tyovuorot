// Työntekijälle näytettävät vapaat työvuorot.

import { sortShifts } from "./ShiftUtils";

function AvailableShifts({ shifts, onBookShift }) {
  const sortedShifts = sortShifts(shifts);

  return (
    <section className="content-card">
      <h2>Vapaat työvuorot</h2>

      {sortedShifts.length === 0 ? (
        <p>Vapaita työvuoroja ei ole tällä hetkellä tarjolla.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Kohde</th>
                <th>Päivämäärä</th>
                <th>Työaika</th>
                <th>Toiminto</th>
              </tr>
            </thead>

            <tbody>
              {sortedShifts.map((shift) => (
                <tr key={shift.id}>
                  <td>{shift.location}</td>
                  <td>{shift.date}</td>
                  <td>
                    {shift.startTime}–{shift.endTime}
                  </td>
                  <td>
                    <button
                      className="action-button"
                      onClick={() => onBookShift(shift.id)}
                    >
                      Varaa työvuoro
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default AvailableShifts;