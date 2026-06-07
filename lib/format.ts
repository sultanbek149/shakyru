const MONTHS = [
  "қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым",
  "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан",
];

const WEEKDAYS = [
  "жексенбі", "дүйсенбі", "сейсенбі", "сәрсенбі",
  "бейсенбі", "жұма", "сенбі",
];

// "2026-08-15" -> "15 тамыз 2026 жыл"
export function formatDateKz(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return iso;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()} жыл`;
}

// "2026-08-15" -> "сенбі"
export function weekdayKz(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d.getTime())) return "";
  return WEEKDAYS[d.getDay()];
}

export function formatPrice(n: number): string {
  return n.toLocaleString("ru-RU") + " ₸";
}

// human-readable created-at for admin
export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleString("ru-RU");
}
