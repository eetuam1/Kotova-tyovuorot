// Työntekijän poikkeamailmoituksen lomake.

function ExceptionForm({ shift, onSubmit, onClose }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const reason = formData.get("reason").trim();

    if (!reason) {
      return;
    }

    onSubmit(shift.id, reason);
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
        aria-labelledby="exception-title"
      >
        <div className="modal-header">
          <h2 id="exception-title">
            Ilmoita työvuoron esteestä
          </h2>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Sulje ilmoituslomake"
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
          Työaika:{" "}
          <strong>
            {shift.startTime}–{shift.endTime}
          </strong>
        </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="exception-reason">
            Ilmoituksen syy
          </label>
          <textarea
            id="exception-reason"
            name="reason"
            placeholder="Kerro lyhyesti, miksi et pääse työvuoroon."
            required
            autoFocus
          />
          <div className="form-actions">
            <button
              type="submit"
              className="action-button"
            >
              Lähetä ilmoitus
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

export default ExceptionForm;