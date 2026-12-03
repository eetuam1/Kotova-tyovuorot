// Esihenkilön työvuorotaulukko.

import {
  getEmployeeName,
  getStatusLabel,
  sortShifts,
} from "./ShiftUtils";

function ShiftTable({ shifts, employees }) {
  const sortedShifts = sortShifts(shifts);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Työntekijä</th>
            <th>Kohde</th>
            <th>Päivämäärä</th>
            <th>Suunniteltu aika</th>
            <th>Toteutunut aika</th>
            <th>Toteutuneet tunnit</th>
            <th>Erotus</th>
            <th>Tila</th>
          </tr>
        </thead>
        <tbody>
          {sortedShifts.map((shift) => {
            const completion = shift.completion;

            return (
              <tr key={shift.id}>
                <td>
                  {getEmployeeName(employees, shift.employeeId)}
                </td>
                <td>{shift.location}</td>
                <td>{shift.date}</td>
                <td>
                  {shift.startTime}–{shift.endTime}
                </td>
                <td>
                  {completion
                    ? `${completion.actualStartTime}–${completion.actualEndTime}`
                    : "–"}
                </td>
                <td>
                  {completion
                    ? `${(completion.actualMinutes / 60).toFixed(2)} h`
                    : "–"}
                </td>
                <td>
                  {completion
                    ? `${completion.differenceMinutes > 0 ? "+" : ""}${(
                        completion.differenceMinutes / 60
                      ).toFixed(2)} h`
                    : "–"}
                </td>
                <td>
                  <span className={`status ${shift.status}`}>
                    {getStatusLabel(shift.status)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ShiftTable;