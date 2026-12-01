/**
 * Sovelluksen pääkomponentti.
 * Hallitsee kirjautumista, työvuoroja ja poikkeamia sekä näyttää
 * työntekijän ja esihenkilön näkymät.
 * Tiedot tallennetaan selaimen localStorage-muistiin.
 */

import { useState, useEffect } from "react";
import { loadData, saveData } from "./utils/storage";
import Login from "./components/Login";
import "./App.css";

function App() {
  const [data, setData] = useState(loadData);
  const [activeUser, setActiveUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");

  const { employees, shifts, exceptions } = data;

// Tallennetaan tiedot selaimen muistiin aina, kun sovelluksen data muuttuu.

  useEffect(() => {
    saveData(data);
  }, [data]);

  function handleLogin(user) {
    setActiveUser(user);
    setActivePage("dashboard");
  }

  function handleLogout() {
    setActiveUser(null);
    setActivePage("dashboard");
  }

// Työntekijän tekemä esteilmoitus tallennetaan odottamaan esihenkilön käsittelyä.

  function addException(shiftId, reason) {
    const newException = {
      id: Date.now(),
      shiftId,
      employeeId: activeUser.employeeId,
      reason,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    setData((previousData) => ({
      ...previousData,
      exceptions: [...previousData.exceptions, newException],
    }));
  }

// Poikkeaman käsittely vapauttaa työvuoron uudelleen varattavaksi.
// Ilmoituksen tehnyt työntekijä lisätään estolistalle,
// jotta hän ei voi varata samaa vuoroa uudelleen.

function handleException(exceptionId) {
  const selectedException = data.exceptions.find(
    (exception) => exception.id === exceptionId
  );

  if (!selectedException || selectedException.status !== "pending") {
    return;
  }

  setData((previousData) => ({
    ...previousData,

    shifts: previousData.shifts.map((shift) =>
      shift.id === selectedException.shiftId
        ? {
            ...shift,
            employeeId: null,
            status: "available",

            blockedEmployeeIds: [
              ...(shift.blockedEmployeeIds || []),
              selectedException.employeeId,
            ],
          }
        : shift
    ),

    exceptions: previousData.exceptions.map((exception) =>
      exception.id === exceptionId
        ? {
            ...exception,
            status: "handled",
            handledAt: new Date().toISOString(),
          }
        : exception
    ),
  }));
}

// Tallennetaan työntekijän ilmoittamat toteutuneet työajat
// ja merkitään työvuoro suoritetuksi.

function completeShift(shiftId, completionData) {
    setData((previousData) => ({
      ...previousData,

      shifts: previousData.shifts.map((shift) =>
        shift.id === shiftId
          ? {
              ...shift,
              status: "completed",
              completion: completionData,
            }
          : shift
      ),
    }));
  }

  // Ennen varausta tarkistetaan, että työvuoro on vapaa
  // ja että työntekijä voi varata kyseisen vuoron. 

  function bookShift(shiftId) {
    const selectedShift = data.shifts.find(
      (shift) => shift.id === shiftId
    );

    if (
      !selectedShift ||
      selectedShift.employeeId !== null ||
      selectedShift.status !== "available"
    ) {
      window.alert("Tämä työvuoro ei ole enää vapaana.");
      return;
    }

    if (
      (selectedShift.blockedEmployeeIds || []).includes(activeUser.employeeId)
    ) {
      window.alert("Et voi varata työvuoroa, jonka olet aiemmin peruuttanut.");
      return;
    }

    // Estetään saman työntekijän päällekkäiset työvuorot samana päivänä.

    const hasOverlap = data.shifts.some((shift) => {
      if (
        shift.employeeId !== activeUser.employeeId ||
        shift.date !== selectedShift.date ||
        shift.id === selectedShift.id
      ) {
        return false;
      }

      return (
        selectedShift.startTime < shift.endTime &&
        selectedShift.endTime > shift.startTime
      );
    });

    if (hasOverlap) {
      window.alert("Sinulla on jo toinen työvuoro tähän aikaan.");
      return;
    }

    setData((previousData) => ({
      ...previousData,
      shifts: previousData.shifts.map((shift) =>
        shift.id === shiftId
          ? {
              ...shift,
              employeeId: activeUser.employeeId,
              status: "planned",
            }
          : shift
      ),
    }));
  }

  if (!activeUser) {
    return (
      <Login
        users={data.users}
        onLogin={handleLogin}
      />
    );
  }

  if (activeUser.role === "employee") {
    const myShifts = shifts.filter(
      (shift) => shift.employeeId === activeUser.employeeId
    );

    const availableShifts = shifts.filter(
      (shift) =>
        shift.employeeId === null &&
        shift.status === "available" &&
        !(shift.blockedEmployeeIds ||[]).includes(activeUser.employeeId)
    );

    return (
      <EmployeeView
        user={activeUser}
        shifts={myShifts}
        availableShifts={availableShifts}
        exceptions={exceptions}
        onLogout={handleLogout}
        onReportException={addException}
        onBookShift={bookShift}
        onCompleteShift={completeShift}
      />
    );
  }
  return (
    <ManagerView
      user={activeUser}
      employees={employees}
      shifts={shifts}
      exceptions={exceptions}
      onLogout={handleLogout}
      setActivePage={setActivePage}
      activePage={activePage}
      onHandleException={handleException}
    />
  );
}

function EmployeeView({
  user,
  shifts,
  availableShifts,
  exceptions,
  onLogout,
  onReportException,
  onBookShift,
  onCompleteShift,
}) {
  const [selectedShift, setSelectedShift] = useState(null);
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");
  const [selectedCompletionShift, setSelectedCompletionShift] = useState(null);
  const [actualStart, setActualStart] = useState("");
  const [viewCompletionShift, setViewCompletionShift] = useState(null);
  const [actualEnd, setActualEnd] = useState("");
  const [breakTaken, setBreakTaken] = useState(false);
  const [completionComment, setCompletionComment] = useState("");

  // Tarkistetaan, että ilmoitukselle on annettu syy ennen sen lähettämistä.

  function submitException(event) {
    event.preventDefault();

    if (!reason.trim()) {
      setMessage("Kirjoita ilmoituksen syy.");
      return;
    }

    onReportException(selectedShift.id, reason.trim());

    setSelectedShift(null);
    setReason("");
    setMessage("Ilmoitus lähetetty esihenkilölle.");
  }

// Lasketaan toteutunut työaika, huomioidaan ruokatauko
// ja verrataan työaikaa suunniteltuun työaikaan.

function submitCompletion(event) {
  event.preventDefault();

  if (!selectedCompletionShift || !actualStart || !actualEnd) {
    return;
  }

  const scheduledMinutes = getDurationMinutes(
    selectedCompletionShift.startTime,
    selectedCompletionShift.endTime
  );

  let actualMinutes = getDurationMinutes(actualStart, actualEnd);

  if (breakTaken) {
    actualMinutes -= 30;
  }

  if (actualMinutes <= 0) {
    window.alert("Toteutuneen työajan täytyy olla yli 30 minuuttia.");
    return;
  }

  const differenceMinutes = actualMinutes - scheduledMinutes;

  const completionData = {
      actualStartTime: actualStart,
      actualEndTime: actualEnd,
      breakTaken,
      breakMinutes: breakTaken ? 30 : 0,
      actualMinutes,
      scheduledMinutes,
      differenceMinutes,
      comment: completionComment.trim(),
      completedAt: new Date().toISOString(),
    };

    onCompleteShift(selectedCompletionShift.id, completionData);

    setSelectedCompletionShift(null);
    setActualStart("");
    setActualEnd("");
    setBreakTaken(false);
    setCompletionComment("");

    setMessage("Työvuoro merkitty toteutuneeksi.");
  }

  const myExceptions = exceptions.filter(
    (exception) => exception.employeeId === user.employeeId
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <img
            src="/logo-dark.svg"
            alt="Kotova"
            className="kotova-logo"
          />
          <h2>Kotova</h2>
          <p>Työvuorot – työntekijän näkymä</p>
        </div>

        <div className="employee-user">
          <p>Kirjautunut käyttäjä</p>
          <strong>{user.name}</strong>
        </div>

        <button className="logout-button" onClick={onLogout}>
          Kirjaudu ulos
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Omat työvuorot</h1>
            <p>Tarkista työvuorosi ja ilmoita mahdollisista esteistä.</p>
          </div>
        </header>

        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {/* Työntekijän omat työvuorot */}
        <section className="content-card">
          <h2>Työvuorolistani</h2>

          {shifts.length === 0 ? (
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
                  {shifts.map((shift) => {
                    const existingReport = exceptions.find(
                      (exception) =>
                        exception.shiftId === shift.id &&
                        exception.employeeId === user.employeeId &&
                        exception.status === "pending"
                    );

                    return (
                      <tr key={shift.id}>
                        <td>{shift.location}</td>
                        <td>{shift.date}</td>
                        <td>
                          {shift.startTime}–{shift.endTime}
                        </td>
                        <td>{getStatusLabel(shift.status)}</td>
                        <td>
                          {shift.status === "completed" ? (
                            <button
                              className="secondary-button"
                              onClick={() => setViewCompletionShift(shift)}
                            >
                              Tarkastele
                            </button>
                          ) : existingReport ? (
                          <span className="status pending">
                            Ilmoitus käsittelyssä
                          </span>
                        ) : (
                          <>
                            <button
                              className="action-button"
                              onClick={() => {
                                setSelectedCompletionShift(shift);
                                setActualStart(shift.startTime);
                                setActualEnd(shift.endTime);
                                setBreakTaken(false);
                                setCompletionComment("");
                              }}
                            >
                              Merkitse toteutuneeksi
                            </button>

                            <button
                              className="secondary-button"
                              onClick={() => {
                                setSelectedShift(shift);
                                setMessage("");
                              }}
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

        {/* Vapaat työvuorot */}
        <section className="content-card">
          <h2>Vapaat työvuorot</h2>

          {availableShifts.length === 0 ? (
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
                  {availableShifts.map((shift) => (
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

        {/* Poikkeamailmoituksen popup-ikkuna */}
        {selectedShift && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedShift(null)}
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
                  onClick={() => setSelectedShift(null)}
                  aria-label="Sulje ilmoituslomake"
                >
                  ×
                </button>
              </div>

              <p className="modal-description">
                Työkohde: <strong>{selectedShift.location}</strong>
              </p>

              <p className="modal-description">
                Päivämäärä: <strong>{selectedShift.date}</strong>
              </p>

              <p className="modal-description">
                Työaika:{" "}
                <strong>
                  {selectedShift.startTime}–{selectedShift.endTime}
                </strong>
              </p>

              <form onSubmit={submitException}>
                <label htmlFor="exception-reason">
                  Ilmoituksen syy
                </label>

                <textarea
                  id="exception-reason"
                  value={reason}
                  onChange={(event) => setReason(event.target.value)}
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
                    onClick={() => {
                      setSelectedShift(null);
                      setReason("");
                    }}
                  >
                    Peruuta
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Toteutuneen työvuoron popup */}
        {selectedCompletionShift && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedCompletionShift(null)}
          >
            <div
              className="modal-card"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <div className="modal-header">
                <h2>Merkitse työvuoro toteutuneeksi</h2>

                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setSelectedCompletionShift(null)}
                >
                  ×
                </button>
              </div>

              <p className="modal-description">
                Työkohde: <strong>{selectedCompletionShift.location}</strong>
              </p>

              <p className="modal-description">
                Päivämäärä: <strong>{selectedCompletionShift.date}</strong>
              </p>

              <p className="modal-description">
                Suunniteltu työaika:{" "}
                <strong>
                  {selectedCompletionShift.startTime}–
                  {selectedCompletionShift.endTime}
                </strong>
              </p>

              <form onSubmit={submitCompletion}>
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
                  value={completionComment}
                  onChange={(event) => setCompletionComment(event.target.value)}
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
                    onClick={() => setSelectedCompletionShift(null)}
                  >
                    Peruuta
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Toteutuneen työvuoron tarkastelu */}
        {viewCompletionShift && (
          <div
            className="modal-backdrop"
            onClick={() => setViewCompletionShift(null)}
          >
            <div
              className="modal-card"
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              <div className="modal-header">
                <h2>Toteutuneen työvuoron tiedot</h2>

                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setViewCompletionShift(null)}
                  aria-label="Sulje ikkuna"
                >
                  ×
                </button>
              </div>

              <p className="modal-description">
                <strong>Työkohde:</strong>{" "}
                {viewCompletionShift.location}
              </p>

              <p className="modal-description">
                <strong>Päivämäärä:</strong>{" "}
                {viewCompletionShift.date}
              </p>

              <hr />

              <h3>Työajat</h3>

              <p>
                <strong>Suunniteltu työaika:</strong>{" "}
                {viewCompletionShift.startTime}–
                {viewCompletionShift.endTime}
              </p>

              <p>
                <strong>Toteutunut aloitus:</strong>{" "}
                {viewCompletionShift.completion.actualStartTime}
              </p>

              <p>
                <strong>Toteutunut lopetus:</strong>{" "}
                {viewCompletionShift.completion.actualEndTime}
              </p>

              <p>
                <strong>Ruokatauko:</strong>{" "}
                {viewCompletionShift.completion.breakTaken
                  ? "Kyllä, 30 minuuttia"
                  : "Ei"}
              </p>

              <hr />

              <h3>Toteutuneet tunnit</h3>

              <p>
                <strong>Työtunnit:</strong>{" "}
                {formatMinutes(
                  viewCompletionShift.completion.actualMinutes
                )}
              </p>

              <p>
                <strong>Erotus suunniteltuun:</strong>{" "}
                {getDifferenceLabel(
                  viewCompletionShift.completion.differenceMinutes
                )}
              </p>

              <hr />

              <h3>Kommentti</h3>

              <p>
                {viewCompletionShift.completion.comment || "Ei kommenttia."}
              </p>

              <div className="form-actions">
                <button
                  type="button"
                  className="action-button"
                  onClick={() => setViewCompletionShift(null)}
                >
                  Sulje
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Työntekijän omat poikkeamat */}
        <section className="content-card">
          <h2>Omat ilmoitukset</h2>

          {myExceptions.length === 0 ? (
            <p>Et ole tehnyt ilmoituksia.</p>
          ) : (
            myExceptions.map((exception) => (
              <div className="exception-item" key={exception.id}>
                <p>{exception.reason}</p>

                <span className={`status ${exception.status}`}>
                  {getExceptionStatusLabel(exception.status)}
                </span>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

// Esihenkilön näkymässä voi tarkastella työvuoroja,
// työntekijöitä ja käsitellä työntekijöiden ilmoittamia poikkeamia.

function ManagerView({
  user,
  employees,
  shifts,
  exceptions,
  onLogout,
  setActivePage,
  activePage,
  onHandleException,
}) {
  const pendingExceptions = exceptions.filter(
    (exception) => exception.status === "pending"
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <img
            src="/logo-dark.svg"
            alt="Kotova"
            className="kotova-logo"
          />
          <h2>Kotova</h2>
          <p>Työvuorojen hallinta</p>
        </div>

        <div className="employee-user">
          <p>Kirjautunut esihenkilö</p>
          <strong>{user.name}</strong>
        </div>

        <nav>
          <button
            className={activePage === "dashboard" ? "active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            Etusivu
          </button>

          <button
            className={activePage === "shifts" ? "active" : ""}
            onClick={() => setActivePage("shifts")}
          >
            Työvuorot
          </button>

          <button
            className={activePage === "employees" ? "active" : ""}
            onClick={() => setActivePage("employees")}
          >
            Työntekijät
          </button>

          <button
            className={activePage === "exceptions" ? "active" : ""}
            onClick={() => setActivePage("exceptions")}
          >
            Poikkeamat ({pendingExceptions.length})
          </button>
        </nav>

        <button className="logout-button" onClick={onLogout}>
          Kirjaudu ulos
        </button>

        <div className="sidebar-footer">
          Demo-versio
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>
              {activePage === "dashboard" && "Etusivu"}
              {activePage === "shifts" && "Työvuorot"}
              {activePage === "employees" && "Työntekijät"}
              {activePage === "exceptions" && "Poikkeamat"}
            </h1>

            <p>Siivoustoiminnan päivittäinen hallinta</p>
          </div>
        </header>

        {/* Etusivu */}
        {activePage === "dashboard" && (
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
                pendingExceptions.map((exception) => {
                const relatedShift = shifts.find(
                  (shift) => shift.id === exception.shiftId
                );

                return (
                  <div className="exception-item" key={exception.id}>
                    <strong>
                      {getEmployeeName(employees, exception.employeeId)}
                    </strong>

                    <p>{exception.reason}</p>

                    {relatedShift && (
                      <p>
                        {relatedShift.location} – {relatedShift.date} –{" "}
                        {relatedShift.startTime}–{relatedShift.endTime}
                      </p>
                    )}

                    <span className="status pending">
                      Odottaa käsittelyä
                    </span>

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
                  </div>
                );
              })
              )}
            </section>
          </>
        )}

        {/* Työvuorot */}
        {activePage === "shifts" && (
          <section className="content-card">
            <h2>Kaikki työvuorot</h2>

            <ShiftTable
              shifts={shifts}
              employees={employees}
            />
          </section>
        )}

        {/* Työntekijät */}
        {activePage === "employees" && (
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
        )}

        {/* Kaikki poikkeamat */}
        {activePage === "exceptions" && (
          <section className="content-card">
            <h2>Poikkeamailmoitukset</h2>

            {exceptions.length === 0 ? (
              <p>Ei ilmoituksia.</p>
            ) : (
              exceptions.map((exception) => (
                <div className="exception-item" key={exception.id}>
                  <strong>
                    {getEmployeeName(employees, exception.employeeId)}
                  </strong>

                  <p>{exception.reason}</p>

                  <span className={`status ${exception.status}`}>
                    {getExceptionStatusLabel(exception.status)}
                  </span>
                </div>
              ))
            )}
          </section>
        )}
      </main>
    </div>
  );
}

// Yhteinen taulukko työvuorojen näyttämiseen esihenkilön eri näkymissä.

function ShiftTable({ shifts, employees }) {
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
            <th>Kommentti</th>
          </tr>
        </thead>

        <tbody>
          {shifts.map((shift) => (
            <tr key={shift.id}>
              <td>
                {shift.employeeId === null
                  ? "Vapaa työvuoro"
                  : getEmployeeName(employees, shift.employeeId)}
              </td>

              <td>{shift.location}</td>

              <td>{shift.date}</td>

              <td>
                {shift.startTime}–{shift.endTime}
              </td>

              <td>
                {shift.completion
                  ? `${shift.completion.actualStartTime}–${shift.completion.actualEndTime}`
                  : "-"}
              </td>

              <td>
                {shift.completion
                  ? formatMinutes(shift.completion.actualMinutes)
                  : "-"}
              </td>

              <td>
                {shift.completion
                  ? getDifferenceLabel(shift.completion.differenceMinutes)
                  : "-"}
              </td>

              <td>
                <span className={`status ${shift.status}`}>
                  {getStatusLabel(shift.status)}
                </span>
              </td>

              <td>
                {shift.completion
                  ? shift.completion.comment || "-"
                  : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatCard({ title, value, warning }) {
  return (
    <div className={`stat-card ${warning ? "warning-card" : ""}`}>
      <p>{title}</p>
      <h2>{value}</h2>
    </div>
  );
}

function getEmployeeName(employees, employeeId) {
  const employee = employees.find(
    (employee) => employee.id === employeeId
  );

  return employee ? employee.name : "Tuntematon työntekijä";
}

function getStatusLabel(status) {
  const statuses = {
    planned: "Suunniteltu",
    completed: "Valmis",
    exception: "Poikkeama",
    pending: "Odottaa käsittelyä",
    available: "Vapaa",
  };

  return statuses[status] || status;
}

function getExceptionStatusLabel(status) {
  const statuses = {
    pending: "Odottaa käsittelyä",
    handled: "Käsitelty",
    rejected: "Hylätty",
  };

  return statuses[status] || status;
}

// Muutetaan kellonajat minuuteiksi, jotta työvuoron kesto voidaan laskea.

function getDurationMinutes(startTime, endTime) {
  const [startHours, startMinutes] = startTime.split(":").map(Number);
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  const start = startHours * 60 + startMinutes;
  let end = endHours * 60 + endMinutes;

  // Huomioidaan myös keskiyön yli jatkuva työvuoro.
  if (end <= start) {
    end += 24 * 60;
  }

  return end - start;
}

// Muotoillaan minuuttimäärä luettavaan tunti- ja minuuttimuotoon.

function formatMinutes(minutes) {
  const hours = Math.floor(Math.abs(minutes) / 60);
  const remainingMinutes = Math.abs(minutes) % 60;

  return `${hours} h ${remainingMinutes} min`;
}

// Näytetään toteutuneen ja suunnitellun työajan välinen erotus.

function getDifferenceLabel(minutes) {
  if (minutes > 0) {
    return `Yliaika +${formatMinutes(minutes)}`;
  }

  if (minutes < 0) {
    return `${formatMinutes(minutes)}`;
  }

  return "Tasan 0 h 0 min";
}

export default App;