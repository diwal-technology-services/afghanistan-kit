/** Solar Hijri dates with the month names used in Afghanistan. */

export const months = Object.freeze({
  fa: ['حمل', 'ثور', 'جوزا', 'سرطان', 'اسد', 'سنبله', 'میزان', 'عقرب', 'قوس', 'جدی', 'دلو', 'حوت'],
  ps: ['وری', 'غویی', 'غبرګولی', 'چنګاښ', 'زمری', 'وږی', 'تله', 'لړم', 'لیندۍ', 'مرغومی', 'سلواغه', 'کب'],
  en: ['Hamal', 'Sawr', 'Jawza', 'Saratan', 'Asad', 'Sunbula', 'Mizan', 'Aqrab', 'Qaws', 'Jadi', 'Dalw', 'Hut'],
});

// The arithmetic is the runtime's own Persian calendar; only the names differ.
const formatter = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

/**
 * @param {Date} date read as a calendar day in the machine's local time
 * @param {'fa'|'ps'|'en'} [language]
 */
export function toAfghanDate(date = new Date(), language = 'fa') {
  const utcNoon = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12));
  const parts = Object.fromEntries(
    formatter.formatToParts(utcNoon).map((p) => [p.type, p.value]),
  );
  const year = parseInt(parts.year, 10);
  const month = Number(parts.month);
  const day = Number(parts.day);
  const monthName = (months[language] ?? months.fa)[month - 1];
  return { year, month, day, monthName, text: `${day} ${monthName} ${year}` };
}
