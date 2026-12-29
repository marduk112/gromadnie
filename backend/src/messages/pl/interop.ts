/**
 * Theta as an OIDC provider (src/modules/interop/oidc): what a scope lets an
 * app see, as the consent page lists it, and the provider's own small pages —
 * logging out of an app, and a sign-in request that cannot go on.
 */
/** "A", "A eller B", "A, B eller C". */
function orList(items: string[], or: string): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${or} ${items[items.length - 1]}`;
}

const pl = {
  scopeProfile: "Widzieć Twoje imię i nazwisko oraz zdjęcie profilowe",
  scopeEmail: "Widzieć Twój adres e-mail",
  scopeVerifications: (names: string[]) =>
    names.length === 0
      ? "Widzieć Twoje weryfikacje"
      : `Widzieć Twoje weryfikacje (np. członkostwo: ${orList(names, "lub")})`,
  scopeGroups: (app: string) => `Widzieć, czy należysz do grup połączonych z aplikacją ${app}`,
  scopeFeed: (app: string) => `Pokazywać Ci posty i komentarze z grup połączonych z aplikacją ${app}`,
  scopePosts: (app: string) =>
    `Pisać w Twoim imieniu posty i komentarze w grupach, do których należysz (z dopiskiem „przez ${app}”)`,
  verificationStateInvalid:
    "Nie udało się dokończyć weryfikacji: link jest nieprawidłowy lub wygasł. Spróbuj ponownie ze strony grupy.",
  verificationSessionMismatch:
    "Obecna sesja nie należy do osoby, która rozpoczęła weryfikację. Zaloguj się i spróbuj ponownie.",
  verificationRequired: (provider: string) => `Grupa wymaga członkostwa w: ${provider}.`,
  verificationNotFound: "Nie masz weryfikacji od tego dostawcy.",
  logoutTitle: "Wylogowywanie …",
  logoutBody: (app: string) => `Trwa wylogowywanie z aplikacji ${app}. W Theta sesja pozostaje aktywna.`,
  logoutButton: "Dalej",
  loggedOutTitle: "Wylogowano",
  loggedOutBody: (app: string) => `Wylogowano z aplikacji ${app}.`,
  anApp: "aplikacja",
  backToTheta: "Przejdź do Theta",
  errorTitle: "Logowanie się nie powiodło",
  errorInvalid: "Żądanie logowania było nieprawidłowe. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
  errorExpired: "Żądanie logowania wygasło. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
  errorOther: "Nie udało się dokończyć logowania. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
  interactionNotFound: "Żądanie logowania nie istnieje lub wygasło.",
  interactionNotWaiting: "Żądanie logowania nie czeka na Twoją odpowiedź. Wróć do aplikacji i spróbuj ponownie.",
  appTokenInvalid: "Brak tokenu aplikacji albo jest nieprawidłowy lub wygasł.",
  appNotInstalled: "Aplikacja nie jest zainstalowana w tej grupie.",
  appHasNoBot: "Aplikacja nie ma konta, z którego może publikować.",
  cardNotFound: "Ta karta nie istnieje.",
  cardExternalIdMismatch: "externalId karty musi być taki sam jak w adresie.",
  cardOnAnotherPost: "Ta karta jest już przy innym poście.",
  bodyPollRefused: "Ankiety nie można wpisać w tekście jako [poll].",
  cardActionNotFound: "Ten przycisk już nie istnieje. Odśwież stronę.",
  cardActionNotForYou: "Ten przycisk nie jest dla Ciebie.",
  appDidNotAnswer: (app: string) => `Brak odpowiedzi od aplikacji ${app}. Spróbuj ponownie.`,
  appRefused: (app: string) => `Aplikacja ${app} odrzuciła tę czynność.`,
  appDisabled: (app: string) => `Aplikacja ${app} jest teraz wyłączona.`,
  consentNotFound: "Ta aplikacja nie ma od Ciebie dostępu.",
};

export default pl;
