// Esihenkilön poikkeamailmoitusten lista.

import {
  getExceptionStatusLabel,
  getExceptionEmployeeName,
  getRelatedShift,
} from "./exceptionUtils";

function ExceptionList({
  exceptions,
  employees,
  shifts,
  onHandleException,
}) {
  if (exceptions.length === 0) {
    return <p>Ei ilmoituksia.</p>;
  }

  return (
    <div className="exception-list">
      {exceptions.map((exception) => {
        const relatedShift = getRelatedShift(
          shifts,
          exception.shiftId
        );

        return (
          <div
            className="exception-item"
            key={exception.id}
          >
            <strong>
              {getExceptionEmployeeName(
                employees,
                exception.employeeId
              )}
            </strong>
            <p>{exception.reason}</p>
            {relatedShift && (
              <p>
                {relatedShift.location} – {relatedShift.date} –{" "}
                {relatedShift.startTime}–{relatedShift.endTime}
              </p>
            )}
            <span className={`status ${exception.status}`}>
              {getExceptionStatusLabel(exception.status)}
            </span>
            {exception.status === "pending" && (
              <button
                className="action-button"
                onClick={() => {
                  const confirmed = window.confirm(
                    "Haluatko peruuttaa työntekijän työvuoron ja vapauttaa sen muiden varattavaksi?"
                  );

                  if (confirmed) {
                    onHandleException(exception.id);
                  }
                }}
              >
                Peruuta työvuoro ja vapauta varattavaksi
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default ExceptionList;