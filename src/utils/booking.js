export const INITIAL_TIMES = [
  "17:00", "17:30", "18:00", "18:30", "19:00",
  "19:30", "20:00", "20:30", "21:00"
];

export function getAvailableTimes(date) {
  if (!date) return INITIAL_TIMES;
  // Simulate date-specific availability while keeping a predictable list for testing.
  const day = new Date(`${date}T12:00:00`).getDate();
  if (Number.isNaN(day)) return INITIAL_TIMES;
  if (day % 3 === 0) return INITIAL_TIMES.filter((_, index) => index % 2 === 0);
  if (day % 3 === 1) return INITIAL_TIMES.filter((time) => time !== "18:30" && time !== "20:00");
  return INITIAL_TIMES;
}

export function isValidBooking({ date, time, guests, occasion }) {
  if (!date || !time || !occasion) return false;
  const selectedDate = new Date(`${date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate >= today && Number(guests) >= 1 && Number(guests) <= 10;
}
