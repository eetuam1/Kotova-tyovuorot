// Toteutuneen työvuoron tietojen tarkastelu.

import {
  formatMinutes,
  getDifferenceLabel,
} from "./completionUtils";

function CompletionDetails({ shift, onClose }) {
  const completion = shift.completion;

  if (!completion) {
    return null;
  }

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="completion-details-title"
      >
        <div className="modal-header">
          <h2 id="completion-details-title">
            Toteutuneen työvuoron tiedot
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Sulje ikkuna"
          >
            ×
          </button>
        </div>
        <p className="modal-description">
          <strong>Työkohde:</strong> {shift.location}
        </p>
        <p className="modal-description">
          <strong>Päivämäärä:</strong> {shift.date}
        </p>
        <hr />
        <h3>Työajat</h3>
        <p>
          <strong>Suunniteltu työaika:</strong>{" "}
          {shift.startTime}–{shift.endTime}
        </p>
        <p>
          <strong>Toteutunut aloitus:</strong>{" "}
          {completion.actualStartTime}
        </p>
        <p>
          <strong>Toteutunut lopetus:</strong>{" "}
          {completion.actualEndTime}
        </p>
        <p>
          <strong>Ruokatauko:</strong>{" "}
          {completion.breakTaken
            ? "Kyllä, 30 minuuttia"
            : "Ei"}
        </p>
        <hr />
        <h3>Toteutuneet tunnit</h3>
        <p>
          <strong>Työtunnit:</strong>{" "}
          {formatMinutes(completion.actualMinutes)}
        </p>
        <p>
          <strong>Erotus suunniteltuun:</strong>{" "}
          {getDifferenceLabel(completion.differenceMinutes)}
        </p>
        <hr />
        <h3>Kommentti</h3>
        <p>
          {completion.comment || "Ei kommenttia."}
        </p>
        <div className="form-actions">
          <button
            type="button"
            className="action-button"
            onClick={onClose}
          >
            Sulje
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompletionDetails;