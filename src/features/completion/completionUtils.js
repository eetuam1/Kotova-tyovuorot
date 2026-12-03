// Toteutuneiden työvuorojen laskentaan liittyvät apufunktiot.

// Lasketaan kahden kellonajan välinen aika minuutteina.
export function getDurationMinutes(startTime, endTime) {
  const [startHours, startMinutes] = startTime.split(":").map(Number);
  const [endHours, endMinutes] = endTime.split(":").map(Number);

  const start = startHours * 60 + startMinutes;
  const end = endHours * 60 + endMinutes;

  return end - start;
}

export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours} h ${remainingMinutes} min`;
}

export function getDifferenceLabel(differenceMinutes) {
  if (differenceMinutes === 0) {
    return "Ei eroa";
  }

  if (differenceMinutes > 0) {
    return `${formatMinutes(differenceMinutes)} enemmän`;
  }

  return `${formatMinutes(Math.abs(differenceMinutes))} vähemmän`;
}