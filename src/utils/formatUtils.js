// Sovelluksen yleiset muotoilufunktiot.

// Muotoillaan minuutit tunneiksi ja minuuteiksi.
export function formatHoursAndMinutes(minutes) {
  if (typeof minutes !== "number" || !Number.isFinite(minutes)) {
    return "0 h 0 min";
  }

  const hours = Math.floor(Math.abs(minutes) / 60);
  const remainingMinutes = Math.abs(minutes) % 60;

  return `${hours} h ${remainingMinutes} min`;
}

export function formatHours(minutes) {
  if (typeof minutes !== "number" || !Number.isFinite(minutes)) {
    return "0,00 h";
  }

  return `${(minutes / 60).toFixed(2).replace(".", ",")} h`;
}

export function formatDifference(minutes) {
  if (minutes === 0) {
    return "0 min";
  }

  const sign = minutes > 0 ? "+" : "-";

  return `${sign}${formatHoursAndMinutes(minutes)}`;
}