import { plural } from "../../lib/pl.ts";

const pl = {
  inGroupOrMessageable: "Podaj inGroup albo messageableBy.",
  cannotBlockSelf: "Nie możesz zablokować siebie.",
  soleGroupAdmin: (names: string) =>
    `Tylko Ty masz uprawnienia administratora w: ${names}. Nadaj je komuś innemu ` +
    "albo potwierdź, że te grupy mają zostać usunięte razem z Twoim kontem.",
  soleAdminGroupHasSubGroups: (names: string) =>
    `Podgrupy (${names}) nie zostaną usunięte razem z Twoim kontem. Zanim usuniesz konto, ` +
    "usuń je lub przenieś albo nadaj komuś innemu uprawnienia administratora.",
  lastSiteAdmin:
    "Nikt poza Tobą nie ma już uprawnień administratora Theta. Zanim usuniesz konto, " +
    "nadaj je komuś innemu.",
  invalidLocation: "Nieprawidłowa lokalizacja.",
  invalidLink: "Wpisz adres internetowy, np. example.com.",
  linkTooLong: (n: number) => `Adres jest za długi (maksymalnie ${plural(n, "znak", "znaki", "znaków")}).`,
  tooManyLinks: (n: number) => `Możesz mieć maksymalnie ${plural(n, "link", "linki", "linków")}.`,

  exportAlreadyOrdered: "Eksport jest już zamówiony. Dostaniesz e-mail, gdy będzie gotowy.",
  exportNotStarted: "Nie udało się rozpocząć eksportu. Spróbuj ponownie za chwilę.",
  exportGone: "Ten eksport nie jest już dostępny. Zamów nowy.",

  unknownTimezone: "Nieznana strefa czasowa.",
  timezoneHint: "Użyj nazwy strefy czasowej IANA znanej serwerowi, np. Europe/Copenhagen.",
  notGroupMember: "Nie należysz do tej grupy.",

  searchTypesEmpty: "Podaj co najmniej jeden typ albo pomiń parametr.",
  searchUnknownType: (type: string) => `Nieznany typ: ${type}.`,
  searchPerTypeNoCursor: "perType zwraca jedną stronę i nie można go stronicować kursorem.",
  nameChangeUsed:
    "Darmowa zmiana imienia i nazwiska jest już wykorzystana. Jeśli potrzebujesz kolejnej, napisz na support@theta.dk.",
  nameIsVerified:
    "Twoje imię i nazwisko są potwierdzone. Możesz je zmienić, wybierając inne człony w Ustawienia › Weryfikacja albo wyłączając potwierdzone imię i nazwisko.",
  verifiedNameNotOn: "Potwierdzone imię i nazwisko nie jest włączone.",
  verifiedNameBadPick: "Zostaw co najmniej dwa słowa z imienia i nazwiska, w ich kolejności.",
  verifiedNameOneWord: "Twoje imię i nazwisko to tylko jedno słowo. Do wyboru muszą być co najmniej dwa.",
  verifiedNameExpired: "Trwało to zbyt długo. Potwierdź ponownie przez MitID.",
  verifiedNameOtherMitid: "Użyj MitID, którym zweryfikowane jest Twoje konto.",
  verifiedNameNotMitidVerified: "Najpierw zweryfikuj konto przez MitID.",
  verifiedNameProtected:
    "Masz ochronę nazwiska i adresu, więc MitID nie przekazuje Twojego nazwiska. Nie możesz włączyć potwierdzonego imienia i nazwiska przez MitID.",
  verifiedNameNoName: "MitID nie przekazał Twojego nazwiska. Spróbuj ponownie za chwilę.",
  verifiedNameNotThetaVerified: "Konto nie jest zweryfikowane przez Theta. Nazwisko z MitID włącza sama osoba, do której należy konto.",
  verifiedNameLegalNameInvalid: "Wpisz pełne imię i nazwisko tak jak w dokumencie, co najmniej dwa słowa.",
  nameUndoGone: "Link został już użyty lub wygasł.",
  nameUndoNotConfirmedWords:
    "Nie można przywrócić poprzedniego nazwiska, gdy włączone jest potwierdzone imię i nazwisko, bo nie jest ono jego częścią. Możesz wybrać inne człony w Ustawienia › Weryfikacja.",
  tooManyContactRequests: "Masz wiele próśb bez odpowiedzi. Wycofaj część, zanim wyślesz kolejne.",
  cannotContactSelf: "Nie możesz dodać siebie do kontaktów.",
};

export default pl;
