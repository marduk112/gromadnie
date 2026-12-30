/**
 * Polish plural forms: 1 grupa, 2 grupy, 5 grup.
 * `plural(n, "grupa", "grupy", "grup")` returns "5 grup"; `pluralWord` returns the word alone.
 */
// Not `Intl.PluralRules`: the phone app imports these dictionaries, and its engine (Hermes) has none.
export function pluralWord(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  if (abs === 1) return one;
  const tens = abs % 100;
  return Number.isInteger(abs) && abs % 10 >= 2 && abs % 10 <= 4 && (tens < 12 || tens > 14) ? few : many;
}

export function plural(n: number, one: string, few: string, many: string): string {
  return `${n} ${pluralWord(n, one, few, many)}`;
}
