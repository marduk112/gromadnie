const pl = {
  formHeading: "Zapisz się",
  formIntro:
    "Nie musisz mieć jeszcze konta w Theta. Po potwierdzeniu adresu e-mail masz zarówno zapis na wydarzenie, jak i konto w Theta.",
  haveThetaUser: "Masz już konto w Theta?",
  submit: "Zapisz się",
  full: "Brak wolnych miejsc na to wydarzenie",
  emailSent: (email: string) =>
    `Wysłaliśmy e-mail na adres ${email}. Naciśnij przycisk w wiadomości, aby potwierdzić zapis.`,
  resend: "Wyślij ponownie",
  resent: "Wysłano ponownie.",
  fixAddress: "Zmień adres",
  checkFields: "Sprawdź pola i spróbuj ponownie.",
  closed: "Zapisy są zamknięte.",
  rateLimited: "Stąd przyszło zbyt wiele zapisów. Spróbuj ponownie później.",

  confirmTitle: "Potwierdź zapis",
  confirmIntro: "Naciśnij przycisk, aby potwierdzić zapis. Nastąpi też logowanie do Theta.",
  confirm: "Potwierdź zapis",
  confirming: "Potwierdzanie…",
  linkGone: "Link wygasł lub został już użyty. Możesz zapisać się ponownie na stronie wydarzenia.",
  linkGoneNoEvent: "Link wygasł lub został już użyty. Jeśli masz już konto, możesz się zalogować.",
  closedSignedIn: "Zapisy są zamknięte, więc nie ma Cię na liście. Logowanie do Theta się udało.",
  toEvent: "Przejdź do wydarzenia",
  toFeed: "Przejdź na stronę główną",

  signedUpWelcome: "Masz już zapis. Witaj w Theta!",
  signedUp: "Masz zapis",
  becameFull: "Zabrakło wolnych miejsc, więc jesteś na liście zainteresowanych",
  closedNotice: "Zapisy są zamknięte, więc nie ma Cię na liście.",
  welcome: "Witaj w Theta.",
  getStarted: "Zaczynamy",
  dismiss: "Zamknij",

  organizedBy: (names: string) => `Organizacja: ${names}`,
  seatsLeft: (n: number) => `Wolne miejsca: ${n}`,
  youAreInterested: "Jesteś na liście zainteresowanych",
  signUpInterested: "Dopisz mnie do zainteresowanych",
  signingUpAs: "Zapisujesz się jako",
  seeEvent: "Zobacz wydarzenie w Theta",
  notFound: "To wydarzenie nie istnieje lub nie jest publiczne.",
  poweredBy: "Zapisy odbywają się przez Thetę, miejsce spotkań stowarzyszeń i społeczności.",
  browserCannot:
    "Strona się nie wyświetla? Twoja przeglądarka nie potrafi jej pokazać. Spróbuj otworzyć link w innej lub nowszej przeglądarce albo na telefonie.",
  pageHeading: "Strona zapisów",
  pageHint: "Strona tylko z wydarzeniem i zapisami, do udostępnienia osobom spoza Thety.",
  sharePage: "Udostępnij stronę zapisów",
  openPage: "Otwórz",
};

export default pl;
