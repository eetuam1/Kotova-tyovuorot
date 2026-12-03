// Työntekijän toteutuneen työvuoron kirjauslomake.

import { useState } from "react";
import { getDurationMinutes } from "./completionUtils";

function CompletionForm({ shift, onSubmit, onClose }) {
  const [actualStart, setActualStart] = useState(shift.startTime);
  const [actualEnd, setActualEnd] = useState(shift.endTime);
  const [breakTaken, setBreakTaken] = useState(false);
  const [comment, setComment] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!actualStart || !actualEnd) {
      return;
    }

    let actualMinutes = getDurationMinutes(actualStart, actualEnd);
    if (breakTaken) {
      actualMinutes -= 30;
    }

    if (actualMinutes <= 0) {
      window.alert(
        "Toteutuneen työajan täytyy olla yli 30 minuuttia."
      );
      return;
    }

    const scheduledMinutes = getDurationMinutes(
      shift.startTime,
      shift.endTime
    );

    const completionData = {
      actualStartTime: actualStart,
      actualEndTime: actualEnd,
      breakTaken,
      breakMinutes: breakTaken ? 30 : 0,
      actualMinutes,
      scheduledMinutes,
      differenceMinutes: actualMinutes - scheduledMinutes,
      comment: comment.trim(),
      completedAt: new Date().toISOString(),
    };

    onSubmit(shift.id, completionData);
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
        aria-labelledby="completion-title"
      >
        <div className="modal-header">
          <h2 id="completion-title">
            Merkitse työvuoro toteutuneeksi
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
          Työkohde: <strong>{shift.location}</strong>
        </p>
        <p className="modal-description">
          Päivämäärä: <strong>{shift.date}</strong>
        </p>
        <p className="modal-description">
          Suunniteltu työaika:{" "}
          <strong>
            {shift.startTime}–{shift.endTime}
          </strong>
        </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="actual-start">
            Toteutunut aloitusaika
          </label>
          <input
            id="actual-start"
            type="time"
            value={actualStart}
            onChange={(event) => setActualStart(event.target.value)}
            required
          />
          <label htmlFor="actual-end">
            Toteutunut lopetusaika
          </label>
          <input
            id="actual-end"
            type="time"
            value={actualEnd}
            onChange={(event) => setActualEnd(event.target.value)}
            required
          />
          <div className="break-option">
            <label>
              <input
                type="checkbox"
                checked={breakTaken}
                onChange={(event) => setBreakTaken(event.target.checked)}
              />
              Pidin 30 minuutin ruokatauon
            </label>
          </div>
          <label htmlFor="completion-comment">
            Kommentti työvuorosta
          </label>
          <textarea
            id="completion-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Voit kirjoittaa esimerkiksi huomioita työkohteesta tai työtehtävistä."
          />
          <div className="form-actions">
            <button
              type="submit"
              className="action-button"
            >
              Vahvista toteutunut työvuoro
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
            >
              Peruuta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CompletionForm;