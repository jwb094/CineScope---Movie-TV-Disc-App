export function formatReleaseDate(date) {
  if (!date) return "N/A";

  const [year, month, day] = date.split("-");
  return year && month && day ? `${day}.${month}.${year.slice(-2)}` : date;
}
