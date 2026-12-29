/**
 * THE PRODUCT'S NAME. "Theta" and its logo are Os & Data's trademarks (TRADEMARKS.md), so a
 * deployment of this fork names itself with `NEXT_PUBLIC_THETA_BRAND_NAME`. Unset keeps upstream's
 * name, and with it upstream's tests.
 *
 * The messages modules are renamed here, in one place, instead of in a thousand lines of theirs.
 */
export const BRAND = process.env.NEXT_PUBLIC_THETA_BRAND_NAME || "Theta";
export const REBRANDED = BRAND !== "Theta";

/** The name with the endings Danish and Greenlandic put on it, which stay: "Thetas", "Thetami". */
const NAME = /\bTheta/g;
/** Polish declines it ("Thety", "w Thecie"); the new name is used in the one form. */
const POLISH_NAME = /\bThe(?:ta|ty|tę|tą|to|cie)(?!\p{L})/gu;

export function rebrandText(text: string, locale: string, brand: string = BRAND): string {
  return (locale === "pl" ? text.replace(POLISH_NAME, brand) : text).replace(NAME, brand);
}

/** Every string of every side, also the strings a message function returns. */
export function rebrandSides<T extends Record<string, object>>(sides: T, brand: string = BRAND): T {
  if (brand === "Theta") return sides;
  const rename = (value: unknown, locale: string): unknown => {
    if (typeof value === "string") return rebrandText(value, locale, brand);
    if (typeof value === "function") {
      return (...args: unknown[]) => rename((value as (...a: unknown[]) => unknown)(...args), locale);
    }
    return value;
  };
  return Object.fromEntries(
    Object.entries(sides).map(([locale, side]) => [
      locale,
      Object.fromEntries(Object.entries(side).map(([key, value]) => [key, rename(value, locale)])),
    ]),
  ) as T;
}
