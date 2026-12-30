import type { ReactNode } from "react";

import type { LoginError, SignedOutNotice } from "../../../auth/AuthProvider";

const pl = {
  email: "E-mail",
  password: "Hasło",
  forgotPassword: "Nie pamiętam hasła",
  signingIn: "Logowanie...",
  signIn: "Zaloguj się",
  privacyPolicy: "Polityka prywatności",
  pitchHeadline: "Demokratycznie zarządzana,\nniekomercyjna alternatywa dla dzisiejszych mediów społecznościowych",
  pitchOwned:
    "Thetę buduje spółdzielnia Os & Data. Serwis działa w DTU Computerome w Danii, finansują go duńskie fundacje, a demokratycznie należy do duńskich organizacji społeczeństwa obywatelskiego.",
  pitchFeatures:
    "W Thecie możemy tworzyć grupy i wydarzenia oraz pisać do siebie, tak jak na Facebooku, w Messengerze, WhatsAppie czy Signalu.",
  pitchFeedback:
    "Wciąż budujemy Thetę i chętnie usłyszymy, co działa, a co nie.",
  pitchPoint: (n: number, of: number) => `${n} z ${of}`,
  createAccount: "Załóż konto",
  newHere: "Pierwszy raz w Thecie? Załóż konto",
  codeChoiceIntro: "Jeśli masz konto, możemy wysłać Ci kod do zalogowania.",
  signInHeading: "Zaloguj się do Thety",
  sendCode: "Wyślij mi kod jednorazowy",
  askCodeIntro: "Podaj adres e-mail, a wyślemy kod do zalogowania.",
  continueLabel: "Dalej",
  enterCode: "Wpisz kod",
  loginCodeSent: (email: ReactNode): ReactNode => (
    <>Jeśli istnieje konto z tym adresem, wysłaliśmy na {email} wiadomość z sześciocyfrowym kodem.</>
  ),
  noMail: "Wiadomość nie dotarła?",
  close: "Zamknij",
  back: "Wstecz",
  signupIntro: "Załóż konto, aby dołączyć. Sam wybierzesz, do których grup chcesz należeć.",
  firstNames: "Imię (imiona)",
  lastNames: "Nazwisko (nazwiska)",
  realNameHint: "Zalecamy używanie prawdziwego imienia i nazwiska",
  newPasswordLabel: "Hasło (co najmniej 10 znaków)",
  passwordTooShort: "Hasło musi mieć co najmniej 10 znaków.",
  creatingAccount: "Zakładanie konta...",
  confirmedAdult: "Mam ukończone 18 lat",
  privacyNote: (policy: (text: string) => ReactNode, terms: (text: string) => ReactNode): ReactNode => (
    <>Zakładając konto, akceptujesz {terms("warunki korzystania")}, a Twoje dane przetwarzamy zgodnie z {policy("polityką prywatności")}.</>
  ),
  signupCodeSent: (email: ReactNode): ReactNode => (
    <>Wysłaliśmy na {email} sześciocyfrowy kod. Wpisz go tutaj, aby dokończyć zakładanie konta.</>
  ),
  resetHeading: "Ustaw nowe hasło",
  resetIntro: "Podaj adres e-mail, a wyślemy link do ustawienia nowego hasła.",
  sendResetLink: "Wyślij link",
  resetSent:
    "Jeśli istnieje konto z tym adresem, wysłaliśmy e-mail z instrukcją ustawienia nowego hasła.",
  goToLogin: "Przejdź do logowania",
  sending: "Wysyłanie...",
  checkEmail: "Sprawdź pocztę",
  invitationHeld: "Masz zaproszenie. Zaloguj się, a potem się otworzy.",
  invitationNewcomer: "Pierwszy raz w Thecie? Załóż konto przez zaproszenie",
  publicLinkHeld: (kind: "group" | "document" | "post" | "event") =>
    ({
      group: "To link do grupy. Zaloguj się, a potem grupa się otworzy.",
      document: "To link do dokumentu. Zaloguj się, a potem dokument się otworzy.",
      post: "To link do posta. Zaloguj się, a potem post się otworzy.",
      event: "To link do wydarzenia. Zaloguj się, a potem wydarzenie się otworzy.",
    })[kind],
  readInBrowser: "Czytaj w przeglądarce",
  sendAgain: "Wyślij ponownie",
  changeEmail: "Użyj innego adresu e-mail",
  codeResent: "Wysłaliśmy nową wiadomość.",
  signupCodeResent: "Wysłaliśmy nowy kod. Kody z wcześniejszych wiadomości też działają, dopóki nie wygasną.",
  resendIn: (seconds: number) => `(${seconds} s)`,
  signupCodeHelp: "Problem z kodem?",
  writeTo: (address: string) => `Napisz na ${address}`,
  noConnection: "Brak połączenia",
  serverUnreachable: "Theta nie może połączyć się z serwerem. Sprawdź połączenie z siecią.",
  offlineShowingKept: "Brak połączenia — widzisz ostatnio pobrane treści",
  notSavedTitle: "Nie zapisano na telefonie",
  notSavedText: "Jesteś offline, a aplikacja nie pobrała tego wcześniej. Pojawi się, gdy wrócisz do sieci.",
  offlineTitle: "Jesteś offline",
  offlineText: "Widzisz to, co aplikacja pobrała ostatnio. Nowości pojawią się, gdy wrócisz do sieci.",
  error: (e: LoginError): string =>
    ({
      invalidCredentials: "Logowanie nieudane. Sprawdź adres e-mail i hasło.",
      invalidCode: "Kod jest błędny lub wygasł. Sprawdź go i spróbuj ponownie. Jeśli przyszło kilka wiadomości, użyj kodu z najnowszej. W przeciwnym razie poproś o nowy kod albo zaloguj się hasłem.",
      rateLimited: "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.",
      offline: "Brak połączenia. Sprawdź sieć i spróbuj ponownie.",
      unknown: "Coś poszło nie tak. Spróbuj ponownie.",
      signupCodeWrong: "Kod się nie zgadza. Sprawdź 6 cyfr i spróbuj ponownie.",
      signupCodeExpired: "Kod już nie działa. Wybierz „Wyślij ponownie”, aby dostać nowy.",
      signupCodeTooManyTries: "Zbyt wiele błędnych prób. Wybierz „Wyślij ponownie”, aby dostać nowy kod.",
      appUpdateRequired: "Zaktualizuj aplikację Theta, aby się zalogować.",
      twoStepRequired: "Potwierdź, że to Ty, przez weryfikację dwuetapową.",
    })[e],
  notice: (n: SignedOutNotice): string =>
    ({
      loggedOut: "Nastąpiło wylogowanie. Zaloguj się ponownie.",
      loginBroken: "Coś poszło nie tak z logowaniem. Zaloguj się ponownie.",
      accountDeleted: "Twoje konto zostało usunięte.",
      linkRetired: "Ten link już nie działa. Zaloguj się kodem z e-maila.",
    })[n],
};

export default pl;
