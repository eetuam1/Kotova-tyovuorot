// Työvuoron varaamiseen liittyvät tarkistukset ja päivitykset.

export function bookShift(shifts, shiftId, employeeId) {
  const selectedShift = shifts.find(
    (shift) => shift.id === shiftId
  );

  if (
    !selectedShift ||
    selectedShift.employeeId !== null ||
    selectedShift.status !== "available"
  ) {
    return {
      success: false,
      error: "Tämä työvuoro ei ole enää vapaana.",
    };
  }

  if (
    (selectedShift.blockedEmployeeIds || []).includes(employeeId)
  ) {
    return {
      success: false,
      error: "Et voi varata työvuoroa, jonka olet aiemmin peruuttanut.",
    };
  }

  const hasOverlap = shifts.some((shift) => {
    if (
      shift.employeeId !== employeeId ||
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
    return {
      success: false,
      error: "Sinulla on jo toinen työvuoro tähän aikaan.",
    };
  }

  const updatedShifts = shifts.map((shift) =>
    shift.id === shiftId
      ? {
          ...shift,
          employeeId,
          status: "planned",
        }
      : shift
  );

  return {
    success: true,
    shifts: updatedShifts,
  };
}