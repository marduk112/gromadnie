import { plural } from "../../lib/pl.ts";

const pl = {
  accountNotActivated: "To konto nie zostało jeszcze aktywowane.",
  accountCannotSignIn:
    "Na to konto nie można się teraz zalogować. Skontaktuj się z administratorem, " +
    "jeśli uważasz, że to pomyłka.",
  resetLinkInvalid: "Link do resetowania jest nieprawidłowy lub wygasł.",
  loginCodeInvalid: "Kod jest błędny lub wygasł. Poproś o nowy.",
  loginLinkInvalid: "Link do logowania jest nieprawidłowy, wygasł lub został już użyty.",
  emailChangeCodeInvalid: "Kod jest błędny lub wygasł. Poproś o nowy.",
  signupCodeWrong: "Kod się nie zgadza. Sprawdź 6 cyfr i spróbuj ponownie.",
  signupCodeExpired: "Ten kod już nie działa. Stuknij „Wyślij ponownie”, aby dostać nowy.",
  signupCodeTooManyTries: "Zbyt wiele błędnych prób. Stuknij „Wyślij ponownie”, aby dostać nowy kod.",
  wrongCurrentPassword: "Obecne hasło jest nieprawidłowe.",
  confirmWithPassword: "Twoje konto ma hasło. Potwierdź nim.",
  accountCodeMissing: "Poproś o kod e-mailem i wpisz go tutaj.",
  emailChangeNeedsPassword: "Zaktualizuj aplikację, aby zmienić e-mail, albo zrób to na theta.dk.",
  emailChangeNeedsCode: "Zaktualizuj aplikację, aby zmienić e-mail, albo zrób to na theta.dk.",
  signupsDisabled: "Zakładanie nowych kont jest wyłączone.",
  emailTaken: "Konto z tym adresem e-mail już istnieje.",
  choosePasswordToActivate: "Wybierz hasło, aby aktywować konto.",
  choosePassword: "Wybierz hasło.",
  activationLinkInvalid: "Link aktywacyjny jest nieprawidłowy lub wygasł.",
  mitidUnverifiable: "Nie udało się zweryfikować odpowiedzi z MitID.",
  mitidNoIdentity: "Odpowiedź z MitID nie zawiera tożsamości.",
  identityBanned: "Tego MitID nie można używać w Theta.",
  mitidUnderage: "Aby przejść weryfikację w Theta, trzeba mieć ukończone 18 lat.",
  mitidNoBirthdate: "Odpowiedź z MitID nie zawiera daty urodzenia, więc nie wiemy, czy masz 18 lat. Spróbuj ponownie.",
  mitidBoundElsewhere:
    "Twój MitID jest już powiązany z innym kontem w Theta. Zaloguj się na tamto konto. " +
    "Jeśli trzeba go przenieść, napisz na support@theta.dk.",
  mitidNotConfigured: "MitID nie jest skonfigurowany w tej instalacji.",
  mitidFlowExpired: "Sesja MitID wygasła. Spróbuj ponownie.",
  mitidFlowUnrecognised: "Nie rozpoznano sesji MitID. Spróbuj ponownie.",
  alreadyVerified: "Twoja weryfikacja jest już zakończona.",
  verificationRequestOpen: "Mamy już Twoją prośbę. Odezwiemy się e-mailem.",
  verificationReasonHasCpr:
    "Nie wpisuj tutaj numeru CPR. Widzimy go tylko na spotkaniu i nie jest przechowywany.",
  passwordTooShort: (min: number) => `Hasło musi mieć co najmniej ${plural(min, "znak", "znaki", "znaków")}.`,
  passwordTooLong: "Hasło jest zbyt długie.",
  invalidEmail: "Nieprawidłowy adres e-mail.",
  enterFirstName: "Wpisz imię.",
  enterLastName: "Wpisz nazwisko.",
};

export default pl;
