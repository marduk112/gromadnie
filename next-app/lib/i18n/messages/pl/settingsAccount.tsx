import type { ReactNode } from "react";

const pl = {
  title: "Konto – Ustawienia",
  heading: "Konto",
  profileHeading: "Dane profilu",
  userId: "Identyfikator użytkownika",
  userIdHint: "Identyfikatora użytkownika nie można zmienić.",
  name: "Imię i nazwisko",
  nameHint: (link: (text: string) => ReactNode) => <>Wyświetlaną nazwę edytujesz na swojej {link("stronie profilu")}.</>,
  email: "E-mail",
  changeEmail: "Zmień adres e-mail",
  changePassword: "Zmień hasło",
  choosePassword: "Ustaw hasło",
  securityHeading: "Bezpieczeństwo",
  password: "Hasło",
  passwordHint: "Zmień hasło",
  noPasswordHint: "Logujesz się linkiem z e-maila. Możesz ustawić hasło.",
  choose: "Ustaw",
  change: "Zmień",
  twoFactor: "Weryfikacja dwuetapowa",
  twoFactorHint: "Dodatkowe zabezpieczenie przy logowaniu",
  twoFactorOn: "Włączona",
  twoFactorOff: "Wyłączona",
  sessions: "Aktywne sesje",
  sessionsHint: "Zobacz i zakończ aktywne logowania",
  dangerZone: "Usuń konto",
  deleteAccount: "Usuń konto",
  deleteAccountHint: "Usuwa Twoje konto od razu. Tego nie da się cofnąć.",
};

export default pl;
