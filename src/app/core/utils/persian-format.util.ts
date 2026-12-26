/** Persian month names in calendar order (فروردین … اسفند). */
const PERSIAN_MONTHS: readonly string[] = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

/** Persian-Indic digits, indexed by the matching ASCII digit. */
const PERSIAN_DIGITS: readonly string[] = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Cumulative day count at the start of each Gregorian month (1-indexed). */
const GREGORIAN_MONTH_OFFSETS: readonly number[] = [
  0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334,
];

/**
 * Converts ASCII digits inside any string/number to Persian digits.
 *
 * @param value Text or number to convert.
 * @returns The same text with `0-9` replaced by `۰-۹`.
 */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

/**
 * Converts a Gregorian date to the solar Hijri (Jalali) calendar.
 * Uses the standard arithmetic conversion — accurate for 1/1/1600…31/12/2500.
 *
 * @param gy Gregorian year, e.g. 2026.
 * @param gm Gregorian month, 1–12.
 * @param gd Gregorian day of month, 1–31.
 * @returns Tuple of `[year, month, day]` in the Jalali calendar.
 */
function toJalali(gy: number, gm: number, gd: number): readonly [number, number, number] {
  let year = gy;
  let jalaliYear = year <= 1600 ? 0 : 979;
  year -= year <= 1600 ? 621 : 1600;

  const adjustedYear = gm > 2 ? year + 1 : year;
  let days =
    365 * year +
    Math.floor((adjustedYear + 3) / 4) -
    Math.floor((adjustedYear + 99) / 100) +
    Math.floor((adjustedYear + 399) / 400) -
    80 +
    gd +
    (GREGORIAN_MONTH_OFFSETS[gm - 1] ?? 0);

  jalaliYear += 33 * Math.floor(days / 12053);
  days %= 12053;
  jalaliYear += 4 * Math.floor(days / 1461);
  days %= 1461;

  if (days > 365) {
    jalaliYear += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }

  const month = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const day = 1 + (days < 186 ? days % 31 : (days - 186) % 30);

  return [jalaliYear, month, day];
}

/**
 * Formats an ISO date (`yyyy-mm-dd`) as a Persian long date,
 * e.g. `2026-01-14` → «۲۴ دی ۱۴۰۴».
 *
 * @param iso ISO-8601 date string.
 * @returns The formatted Persian date, or the input unchanged when unparseable.
 */
export function formatPersianDate(iso: string): string {
  const parts = iso.split('-').map(Number);
  const [year, month, day] = parts;

  if (parts.length !== 3 || !year || !month || !day) {
    return iso;
  }

  const [jalaliYear, jalaliMonth, jalaliDay] = toJalali(year, month, day);
  const monthName = PERSIAN_MONTHS[jalaliMonth - 1] ?? '';

  return `${toPersianDigits(jalaliDay)} ${monthName} ${toPersianDigits(jalaliYear)}`;
}

/**
 * Shortens a full name to initials for the monogram portraits.
 *
 * @param fullName Name such as «دکتر سعید پارسا».
 * @returns Two Persian initials, e.g. «س پ».
 */
export function initialsOf(fullName: string): string {
  // Titles such as «دکتر» are not part of the person's name, so they are dropped.
  const ignored = new Set(['دکتر', 'مهندس', 'استاد', 'سید', 'میر']);
  const words = fullName
    .split(/\s+/)
    .filter((word) => word.length > 0 && !ignored.has(word));

  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? '') : '';

  return last ? `${first} ${last}` : first;
}

/**
 * Current solar Hijri year in Persian digits, used by the footer copyright.
 *
 * @param date Date to convert; defaults to now.
 * @returns Jalali year such as «۱۴۰۴».
 */
export function jalaliYear(date: Date = new Date()): string {
  const [year] = toJalali(date.getFullYear(), date.getMonth() + 1, date.getDate());
  return toPersianDigits(year);
}
