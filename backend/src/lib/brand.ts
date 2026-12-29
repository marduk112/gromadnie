/**
 * THE PRODUCT'S NAME. "Theta" and its logo are Os & Data's trademarks (TRADEMARKS.md), so a
 * deployment of this fork names itself with `THETA_BRAND_NAME`. Unset keeps upstream's
 * name, and with it upstream's tests.
 *
 * The messages modules are renamed here, in one place, instead of in a thousand lines of theirs.
 */
export const BRAND = process.env.THETA_BRAND_NAME || "Theta";
export const REBRANDED = BRAND !== "Theta";

/** Where a changed copy's source is (AGPL §13). */
export const SOURCE_URL = process.env.THETA_SOURCE_URL || "https://github.com/marduk112/gromadnie";

/** `.invalid` reaches nobody (RFC 2606): set a real mailbox before anybody outside signs in. */
export const SUPPORT_EMAIL =
  process.env.THETA_SUPPORT_EMAIL || (REBRANDED ? "pomoc@gromadnie.invalid" : "support@theta.dk");

/** Their mailboxes and their site, written out in texts and mails: left alone, people write to them. */
const MAILBOX = /\b(?:support|admin|hej)@theta\.dk\b/g;
const SITE = /\b(?:app\.)?theta\.dk\b/g;
const SITE_HOST = new URL(process.env.FRONTEND_URL || "https://gromadnie.invalid").host;

/** The name with the endings Danish and Greenlandic put on it, which stay: "Thetas", "Thetami". */
const NAME = /\bTheta/g;
/** Polish declines it ("Thety", "w Thecie"); the new name is used in the one form. */
const POLISH_NAME = /\bThe(?:ta|ty|tę|tą|to|cie)(?!\p{L})/gu;

/**
 * What a message function is GIVEN is people's own words (a group's name, a title), which keep their
 * "Theta": an invisible joiner inside it hides it from the patterns above, and comes out again after.
 */
const JOINER = "\u2060";
function shield(value: unknown): unknown {
  if (typeof value === "string") return value.replace(/\b([Tt]h)e/g, `$1${JOINER}e`);
  return Array.isArray(value) ? value.map(shield) : value;
}
const unshield = (text: string) => text.replace(/([Tt]h)\u2060e/g, "$1e");

export function rebrandText(text: string, locale: string, brand: string = BRAND): string {
  if (brand === "Theta") return text;
  const moved = text.replace(MAILBOX, SUPPORT_EMAIL).replace(SITE, SITE_HOST);
  return (locale === "pl" ? moved.replace(POLISH_NAME, brand) : moved).replace(NAME, brand);
}

/** Every string of every side, also the strings a message function returns. */
export function rebrandSides<T extends Record<string, object>>(sides: T, brand: string = BRAND): T {
  if (brand === "Theta") return sides;
  const rename = (value: unknown, locale: string): unknown => {
    if (typeof value === "string") return rebrandText(value, locale, brand);
    return value;
  };
  const message = (value: unknown, locale: string): unknown => {
    if (typeof value !== "function") return rename(value, locale);
    return (...args: unknown[]) => {
      const result = (value as (...a: unknown[]) => unknown)(...args.map(shield));
      return typeof result === "string" ? unshield(rename(result, locale) as string) : result;
    };
  };
  return Object.fromEntries(
    Object.entries(sides).map(([locale, side]) => [
      locale,
      Object.fromEntries(Object.entries(side).map(([key, value]) => [key, message(value, locale)])),
    ]),
  ) as T;
}
