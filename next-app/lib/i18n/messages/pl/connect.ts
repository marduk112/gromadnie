const pl = {
  title: "Połącz aplikację",
  wantsTo: (app: string) => `Aplikacja ${app} chce:`,
  allow: "Zezwól",
  deny: "Odmów",
  signedInAs: (name: string) => `Zalogowano jako ${name}`,
  returnAfter: (app: string) => `Potem wrócisz do aplikacji ${app}.`,
  wait: "Chwileczkę …",
  expiredHeading: "Prośba wygasła",
  expired: "Wróć do aplikacji i zaloguj się z niej ponownie.",
  failed: "Coś poszło nie tak. Spróbuj ponownie.",
  signInHeading: "Zaloguj się przez Thetę",
  onTheWayTo: "Przechodzisz do",
  whySignIn: (app: string) =>
    `Aplikacja ${app} loguje Cię za pomocą konta Theta. Zaloguj się tutaj, a przejdziesz dalej do aplikacji ${app}. Za pierwszym razem zapytamy, co ${app} może zobaczyć.`,
};

export default pl;
