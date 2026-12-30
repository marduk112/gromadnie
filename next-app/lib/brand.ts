/**
 * THE PRODUCT'S NAME. "Theta" and its logo are Os & Data's trademarks (TRADEMARKS.md), so a
 * deployment of this fork names itself with `NEXT_PUBLIC_THETA_BRAND_NAME`. Unset keeps upstream's
 * name, and with it upstream's tests.
 *
 * The messages modules are renamed here, in one place, instead of in a thousand lines of theirs.
 */
// The phone app imports this file too, and Expo inlines only EXPO_PUBLIC_* names.
export const BRAND = process.env.NEXT_PUBLIC_THETA_BRAND_NAME || process.env.EXPO_PUBLIC_THETA_BRAND_NAME || "Theta";
export const REBRANDED = BRAND !== "Theta";

/**
 * What upstream's deployment has and ours does not (yet). One constant each, so each can come back
 * on its own: their apps in the stores, MitID, and Danish geography (areas, address search, and a
 * server that only takes points inside Denmark).
 */
export const HAS_APPS = !REBRANDED;
export const HAS_MITID = !REBRANDED;
export const HAS_DANISH_GEO = !REBRANDED;
/** The questions their migrations put in the database are about their company. */
export const HAS_FAQ = !REBRANDED;

/** AGPL §13: whoever uses a changed copy over the network is offered its source. */
export const SOURCE_URL =
  process.env.NEXT_PUBLIC_THETA_SOURCE_URL || process.env.EXPO_PUBLIC_THETA_SOURCE_URL || "https://github.com/marduk112/gromadnie";

/** `.invalid` reaches nobody (RFC 2606): set a real mailbox before anybody outside signs in. */
export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_THETA_SUPPORT_EMAIL ||
  process.env.EXPO_PUBLIC_THETA_SUPPORT_EMAIL ||
  (REBRANDED ? "pomoc@gromadnie.invalid" : "support@theta.dk");

/** Their mailboxes and their site, written out in texts and mails: left alone, people write to them. */
const MAILBOX = /\b(?:support|admin|hej)@theta\.dk\b/g;
const SITE = /\b(?:app\.)?theta\.dk\b/g;
const SITE_HOST = new URL(process.env.NEXT_PUBLIC_BASE_URL || process.env.EXPO_PUBLIC_THETA_URL || "https://gromadnie.invalid").host;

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
      // A function it is given (a link) puts the message's own words inside markup: renamed there.
      const given = args.map((arg) =>
        typeof arg !== "function"
          ? shield(arg)
          : (...inner: unknown[]) => arg(...inner.map((word) => (typeof word === "string" ? unshield(rename(word, locale) as string) : word))),
      );
      const result = (value as (...a: unknown[]) => unknown)(...given);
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
