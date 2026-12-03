// Sovelluksen pääkomponentti.
// Yhdistää kirjautumisen, työntekijän ja esihenkilön näkymät.

import { useState } from "react";

import useAppData from "../hooks/useAppData";

import Login from "../features/authentication/Login";

import EmployeeShifts from "../features/shifts/EmployeeShifts";
import AvailableShifts from "../features/shifts/AvailableShifts";
import ShiftTable from "../features/shifts/ShiftTable";
import { bookShift } from "../features/shifts/ShiftBooking";

import ExceptionForm from "../features/exceptions/ExceptionForm";
import ExceptionList from "../features/exceptions/ExceptionList";

import CompletionForm from "../features/completion/CompletionForm";
import CompletionDetails from "../features/completion/CompletionDetails";

import EmployeeList from "../features/employees/EmployeeList";
import ManagerDashboard from "../features/dashboard/ManagerDashboard";

import "./App.css";

function App() {
  const { data, setData } = useAppData();

  const [activeUser, setActiveUser] = useState(null);
  const [activePage, setActivePage] = useState("dashboard");

  const [selectedExceptionShift, setSelectedExceptionShift] =
    useState(null);

  const [selectedCompletionShift, setSelectedCompletionShift] =
    useState(null);

  const [viewCompletionShift, setViewCompletionShift] =
    useState(null);

  const [message, setMessage] = useState("");

  const { employees, shifts, exceptions } = data;

  // Kirjautuminen.
  function handleLogin(user) {
    setActiveUser(user);
    setActivePage("dashboard");
    setMessage("");
  }

  // Uloskirjautuminen.
  function handleLogout() {
    setActiveUser(null);
    setActivePage("dashboard");
    setMessage("");
  }

  // Työntekijä ilmoittaa työvuoron esteestä.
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
      exceptions: [
        ...previousData.exceptions,
        newException,
      ],
    }));

    setSelectedExceptionShift(null);
    setMessage("Ilmoitus lähetetty esihenkilölle.");
  }

  // Esihenkilö käsittelee poikkeaman ja vapauttaa työvuoron.
  function handleException(exceptionId) {
    const selectedException = data.exceptions.find(
      (exception) => exception.id === exceptionId
    );

    if (
      !selectedException ||
      selectedException.status !== "pending"
    ) {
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

  // Työntekijä merkitsee työvuoron toteutuneeksi.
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

    setSelectedCompletionShift(null);
    setMessage("Työvuoro merkitty toteutuneeksi.");
  }

  // Työntekijä varaa vapaan työvuoron.
  function handleBookShift(shiftId) {
    const result = bookShift(
      data.shifts,
      shiftId,
      activeUser.employeeId
    );

    if (!result.success) {
      window.alert(result.error);
      return;
    }

    setData((previousData) => ({
      ...previousData,
      shifts: result.shifts,
    }));

    setMessage("Työvuoro varattu onnistuneesti.");
  }

  if (!activeUser) {
    return (
      <Login
        users={data.users}
        onLogin={handleLogin}
      />
    );
  }

  // Työntekijän näkymä.
  if (activeUser.role === "employee") {
    const myShifts = shifts.filter(
      (shift) => shift.employeeId === activeUser.employeeId
    );

    const availableShifts = shifts.filter(
      (shift) =>
        shift.employeeId === null &&
        shift.status === "available" &&
        !(shift.blockedEmployeeIds || []).includes(
          activeUser.employeeId
        )
    );

    const myExceptions = exceptions.filter(
      (exception) =>
        exception.employeeId === activeUser.employeeId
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
            <strong>{activeUser.name}</strong>
          </div>
          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Kirjaudu ulos
          </button>
        </aside>
        <main className="main-content">
          <header className="topbar">
            <div>
              <h1>Omat työvuorot</h1>
              <p>
                Tarkista työvuorosi ja ilmoita mahdollisista esteistä.
              </p>
            </div>
          </header>
          {message && (
            <div className="success-message">
              {message}
            </div>
          )}
          <EmployeeShifts
            shifts={myShifts}
            exceptions={exceptions}
            employeeId={activeUser.employeeId}
            onReportException={setSelectedExceptionShift}
            onCompleteShift={setSelectedCompletionShift}
            onViewCompletion={setViewCompletionShift}
          />
          <AvailableShifts
            shifts={availableShifts}
            onBookShift={handleBookShift}
          />
          <section className="content-card">
            <h2>Omat ilmoitukset</h2>
            {myExceptions.length === 0 ? (
              <p>Et ole tehnyt ilmoituksia.</p>
            ) : (
              myExceptions.map((exception) => (
                <div
                  className="exception-item"
                  key={exception.id}
                >
                  <p>{exception.reason}</p>

                  <span className={`status ${exception.status}`}>
                    {exception.status === "pending"
                      ? "Odottaa käsittelyä"
                      : "Käsitelty"}
                  </span>
                </div>
              ))
            )}
          </section>
        </main>
        {selectedExceptionShift && (
          <ExceptionForm
            shift={selectedExceptionShift}
            onSubmit={addException}
            onClose={() => setSelectedExceptionShift(null)}
          />
        )}
        {selectedCompletionShift && (
          <CompletionForm
            shift={selectedCompletionShift}
            onSubmit={completeShift}
            onClose={() => setSelectedCompletionShift(null)}
          />
        )}
        {viewCompletionShift && (
          <CompletionDetails
            shift={viewCompletionShift}
            onClose={() => setViewCompletionShift(null)}
          />
        )}
      </div>
    );
  }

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
          <strong>{activeUser.name}</strong>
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
        <button
          className="logout-button"
          onClick={handleLogout}
        >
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
        {activePage === "dashboard" && (
          <ManagerDashboard
            shifts={shifts}
            employees={employees}
            exceptions={exceptions}
            onHandleException={handleException}
          />
        )}
        {activePage === "shifts" && (
          <section className="content-card">
            <h2>Kaikki työvuorot</h2>
            <ShiftTable
              shifts={shifts}
              employees={employees}
            />
          </section>
        )}
        {activePage === "employees" && (
          <EmployeeList employees={employees} />
        )}
        {activePage === "exceptions" && (
          <section className="content-card">
            <h2>Poikkeamailmoitukset</h2>
            <ExceptionList
              exceptions={exceptions}
              employees={employees}
              shifts={shifts}
              onHandleException={handleException}
            />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;