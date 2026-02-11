export function calculateDaysUntilTrip(departureDateString) {
  if (!departureDateString) {
    return null;
  }

  const departure = new Date(departureDateString);
  if (Number.isNaN(departure.getTime())) {
    return null;
  }

  const today = new Date();

  const departureUTC = Date.UTC(
    departure.getFullYear(),
    departure.getMonth(),
    departure.getDate()
  );

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const diffMs = departureUTC - todayUTC;
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;
}
