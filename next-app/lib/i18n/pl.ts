/**
 * Polish plural forms: 1 grupa, 2 grupy, 5 grup.
 * `plural(n, "grupa", "grupy", "grup")` returns "5 grup"; `pluralWord` returns the word alone.
 */
const forms = new Intl.PluralRules("pl-PL");

export function pluralWord(n: number, one: string, few: string, many: string): string {
  const form = forms.select(n);
  return form === "one" ? one : form === "few" ? few : many;
}

export function plural(n: number, one: string, few: string, many: string): string {
  return `${n} ${pluralWord(n, one, few, many)}`;
}
