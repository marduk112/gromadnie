import { plural } from "../../lib/pl.ts";

/**
 * The transactional mails (src/modules/mail/templates.ts). They are rendered
 * in the RECIPIENT's language: a mail built inside a request for somebody
 * else is wrapped in `withLocale(recipient.locale, …)` at the call site.
 *
 * A message that names a group takes the name already rendered, so the same
 * sentence serves the plain-text part (the raw name) and the HTML part
 * (`strong(name)`, escaped).
 */
/** "A og B", "A, B og C": a list of names in running text. */
const listIn = (word: string) => (names: readonly string[]) =>
  names.length <= 1 ? (names[0] ?? "") : `${names.slice(0, -1).join(", ")} ${word} ${names[names.length - 1]}`;

const pl = {
  htmlLang: "pl",
  sentFromTheta: "Ten e-mail został wysłany z Theta",
  changeEmailSettings: "Zmień ustawienia e-maili",
  changeEmailSettingsText: (url: string) => `Zmień ustawienia e-maili: ${url}`,
  buttonNotWorking: "Przycisk nie działa? Skopiuj ten link:",

  inviteSubject: (group: string) => `Zaproszenie do grupy ${group}`,
  inviteHeading: "Masz zaproszenie!",
  inviteBody: (group: string) =>
    `Masz zaproszenie do grupy ${group}. Załóż konto, aby dołączyć.`,
  inviteCta: "Załóż konto",
  inviteExistingBody: (group: string) =>
    `Masz zaproszenie do grupy ${group}. Na ten adres e-mail jest już konto w Theta, więc nie trzeba zakładać nowego — zaloguj się jak zwykle i przyjmij lub odrzuć zaproszenie.`,
  inviteAlsoJoins: (groups: readonly string[]) =>
    `Dołączysz też do ${groups.length === 1 ? "grupy" : "grup"}: ${listIn("i")(groups)}.`,
  inviteExistingCta: "Zobacz zaproszenie",

  linkActivationSubject: (group: string) => `Wybierz hasło i dołącz do grupy ${group}`,
  linkActivationHeading: "Wystarczy hasło",
  linkActivationBody: (group: string) =>
    `Za chwilę dołączysz do grupy ${group} w Theta. Wybierz hasło i gotowe.`,
  linkActivationCta: "Wybierz hasło",
  linkActivationFine: (hours: number) =>
    `Link działa przez ${plural(hours, "godzinę", "godziny", "godzin")}. Jeśli to nie Ty zakładasz konto, możesz spokojnie zignorować tę wiadomość.`,

  linkExistingSubject: (group: string) => `Dołącz do grupy ${group}`,
  linkExistingHeading: "Masz już konto",
  linkExistingBody: (group: string) =>
    `Ktoś użył Twojego adresu e-mail, aby założyć konto w Theta, ale masz już konto. Zaloguj się i otwórz poniższy link, aby dołączyć do grupy ${group}.`,
  linkExistingCta: "Dołącz",
  linkExistingFine: "Jeśli to nie Ty, nic nie musisz robić — Twoje konto się nie zmienia.",

  conversationLinkActivationSubject: (name: string | null) =>
    `Wybierz hasło i dołącz do ${name === null ? "rozmowy grupowej" : `rozmowy ${name}`}`,
  conversationLinkActivationBody: (name: string | null) =>
    `Masz zaproszenie do ${name === null ? "rozmowy grupowej" : `rozmowy ${name}`} w Theta. Wybierz hasło, aby założyć konto.`,
  conversationLinkExistingSubject: (name: string | null) =>
    `Dołącz do ${name === null ? "rozmowy grupowej" : `rozmowy ${name}`}`,
  conversationLinkExistingBody: (name: string | null) =>
    `Ktoś użył Twojego adresu e-mail, aby założyć konto w Theta, ale masz już konto. Zaloguj się i otwórz poniższy link, aby dołączyć do ${name === null ? "rozmowy grupowej" : `rozmowy ${name}`}.`,
  conversationLinkExistingCta: "Dołącz do rozmowy",
  conversationLinkExistingFine: "Jeśli to nie Ty, nic nie musisz robić. Twoje konto się nie zmienia.",

  personalLinkActivationSubject: (inviter: string) => `${inviter} zaprasza Cię do Theta`,
  personalLinkActivationBody: (inviter: string) =>
    `${inviter} zaprasza Cię do Theta. Wybierz hasło i gotowe.`,
  personalLinkExistingSubject: (inviter: string) => `${inviter} zaprasza Cię do Theta`,
  personalLinkExistingBody: (inviter: string) =>
    `Ktoś użył Twojego adresu e-mail, aby założyć konto w Theta z zaproszenia (${inviter}), ale masz już konto. Zaloguj się i otwórz poniższy link, aby zobaczyć polecane grupy.`,
  personalLinkExistingCta: "Zobacz zaproszenie",
  linkResumeBody: "Trwa zakładanie Twojego konta w Theta. Wybierz hasło i gotowe.",

  activationSubject: "Aktywuj swoje konto Theta",
  activationHeading: "Aktywuj konto",
  activationBody: "Witamy w Theta. Potwierdź adres e-mail, aby aktywować konto.",
  activationCta: "Aktywuj konto",

  resetSubject: "Zresetuj hasło",
  resetHeading: "Zresetuj hasło",
  resetBody: (hours: number) =>
    "Otrzymaliśmy prośbę o zresetowanie hasła do Twojego konta Theta. " +
    `Link działa przez ${plural(hours, "godzinę", "godziny", "godzin")} i można go użyć tylko raz.`,
  resetCta: "Wybierz nowe hasło",
  resetFine:
    "Jeśli to nie Twoja prośba, możesz spokojnie zignorować tę wiadomość. Hasło pozostaje bez zmian.",

  loginSubject: "Zaloguj się do Theta",
  loginHeading: "Zaloguj się do Theta",
  loginBody: "Wpisz kod na stronie, na której się logujesz:",
  loginLifetime: (minutes: number) =>
    `Kod działa przez ${plural(minutes, "minutę", "minuty", "minut")} i można go użyć tylko raz.`,
  loginFine:
    "Jeśli to nie Ty próbujesz się zalogować, możesz spokojnie zignorować tę wiadomość. Bez kodu nikt nie wejdzie.",

  signupCodeSubject: (hour: string, minute: string) => `Potwierdź e-mail w Theta (godz. ${hour}:${minute})`,
  signupCodeHeading: "Potwierdź swój e-mail",
  signupCodeBody: "Wpisz kod w Theta, na stronie, na której zakładasz konto:",
  signupCodeNoReply: "Nie trzeba odpowiadać na tę wiadomość: wpisz kod w Theta.",
  signupCodeLifetime: (minutes: number) =>
    `Kod działa przez ${plural(minutes, "minutę", "minuty", "minut")} i można go użyć tylko raz.`,
  signupCodeTrouble:
    "Kod nie działa? Wróć do Theta i stuknij „Wyślij ponownie”. Jeśli wiadomości jest więcej, użyj kodu z najnowszej.",
  signupCodeHelp: (address: string) => `Potrzebujesz pomocy? Napisz na adres ${address}.`,
  signupCodeFine:
    "Jeśli to nie Ty zakładasz konto w Theta, możesz spokojnie zignorować tę wiadomość. Bez kodu konto nie powstanie.",

  eventSignupSubject: (event: string) => `Potwierdź zapis: ${event}`,
  eventSignupHeading: "Potwierdź zapis",
  eventSignupNewBody: (event: string) =>
    `Naciśnij przycisk, aby potwierdzić zapis na: ${event}. Jednocześnie założymy Ci konto w Theta i zalogujemy Cię.`,
  eventSignupExistingBody: (event: string) =>
    `Naciśnij przycisk, aby potwierdzić zapis na: ${event}. Nastąpi zalogowanie na Twoje konto Theta.`,
  eventSignupCta: "Potwierdź zapis",
  eventSignupNewFine: (hours: number) =>
    `Link działa przez ${plural(hours, "godzinę", "godziny", "godzin")}. Jeśli to nie Ty się zapisujesz, możesz spokojnie zignorować tę wiadomość. Nic się nie stanie.`,
  eventSignupExistingFine: (minutes: number) =>
    `Link działa przez ${plural(minutes, "minutę", "minuty", "minut")} i można go użyć tylko raz. Jeśli to nie Ty się zapisujesz, możesz spokojnie zignorować tę wiadomość.`,

  groupCreationSubject: (group: string) => `Potwierdź nową grupę ${group}`,
  groupCreationHeading: "Potwierdź nową grupę",
  groupCreationBody: (group: string) =>
    `Wpisz kod na stronie, aby utworzyć grupę ${group} w Theta. Nastąpi zalogowanie, a jeśli nie masz jeszcze konta, założymy je jednocześnie.`,
  groupCreationCodeLifetime: (minutes: number) =>
    `Kod działa przez ${plural(minutes, "minutę", "minuty", "minut")}.`,
  groupCreationOrLink: "Na innym urządzeniu? Naciśnij przycisk.",
  groupCreationOrLinkText: "Na innym urządzeniu? Otwórz link:",
  groupCreationCta: "Utwórz grupę",
  groupCreationFine: (days: number) =>
    `Link działa przez ${plural(days, "dzień", "dni", "dni")}. Kodu i linku można użyć raz. Jeśli to nie Ty wypełniasz formularz, możesz spokojnie zignorować tę wiadomość. Nic się nie stanie.`,

  emailChangeSubject: "Potwierdź nowy adres e-mail",
  emailChangeHeading: "Twój kod potwierdzający",
  emailChangeBody: (minutes: number) =>
    "Wpisz ten kod w Theta, aby zmienić adres e-mail na ten. " +
    `Kod działa przez ${plural(minutes, "minutę", "minuty", "minut")} i można go użyć tylko raz.`,
  emailChangeFine:
    "Jeśli to nie Twoja prośba, możesz spokojnie zignorować tę wiadomość. Bez kodu nic się nie zmieni.",

  twoStepEnabledSubject: "Weryfikacja dwuetapowa na Twoim koncie Theta jest włączona",
  twoStepEnabledBody:
    "Od teraz Theta przy logowaniu poprosi o dodatkowy krok. Przechowuj kody odzyskiwania w bezpiecznym miejscu.",
  twoStepDisabledSubject: "Weryfikacja dwuetapowa na Twoim koncie Theta jest wyłączona",
  twoStepDisabledBody: "Theta nie prosi już o dodatkowy krok przy logowaniu.",
  twoStepFactorAddedSubject: "Nowy sposób potwierdzania tożsamości w Theta",
  twoStepFactorAddedBody: (name: string) => `Nowa metoda weryfikacji dwuetapowej na Twoim koncie Theta: ${name}.`,
  twoStepFactorRemovedSubject: "Usunięto sposób potwierdzania tożsamości w Theta",
  twoStepFactorRemovedBody: (name: string) =>
    `Usunięta metoda weryfikacji dwuetapowej na Twoim koncie Theta: ${name}.`,
  twoStepRecoveryCodeUsedSubject: "Na Twoim koncie Theta użyto kodu odzyskiwania",
  twoStepRecoveryCodeUsedBody: (left: number) =>
    `Na Twoim koncie Theta właśnie użyto jednego z kodów odzyskiwania. Liczba pozostałych kodów: ${left}.`,
  twoStepNotYou: "Jeśli to nie Ty, napisz na support@theta.dk.",
  twoStepResetMitidSubject: "Weryfikacja dwuetapowa na Twoim koncie Theta została zresetowana przez MitID",
  twoStepResetMitidBody:
    "Twoja aplikacja uwierzytelniająca i kody odzyskiwania zostały usunięte, a wszystkie inne sesje wylogowane. " +
    "Możesz ponownie włączyć weryfikację dwuetapową w Ustawieniach.",
  twoStepResetAdminSubject: "Theta: weryfikacja dwuetapowa na Twoim koncie została zresetowana",
  twoStepResetAdminBody:
    "Twoja aplikacja uwierzytelniająca i kody odzyskiwania zostały usunięte, a wszystkie sesje wylogowane. " +
    "Zaloguj się ponownie i włącz weryfikację dwuetapową w Ustawieniach.",
  twoStepStaffResetSubject: (name: string) => `Zresetowana weryfikacja dwuetapowa: ${name}`,
  twoStepStaffResetBody: (name: string, byAdmin: boolean) =>
    `${name} to konto z zespołu Theta. Weryfikacja dwuetapowa na tym koncie została właśnie zresetowana ${byAdmin ? "przez administratora" : "przez MitID"}. ` +
    "Konto nie może korzystać z narzędzi zespołu, dopóki weryfikacja nie zostanie włączona ponownie.",
  twoStepStaffResetFine: "Jeśli coś się nie zgadza, sprawdź dziennik bezpieczeństwa konta w panelu Administracja.",
  contentRemovedSubject: (isComment: boolean) =>
    isComment ? "Theta: Twój komentarz został usunięty" : "Theta: Twój post został usunięty",
  contentRemovedHeading: (isComment: boolean, removal: string) =>
    `${isComment ? "Twój komentarz" : "Twój post"} został ${removal === "deleted" ? "usunięty" : "ukryty"}`,
  contentRemovedBody: (isComment: boolean, removal: string, group: string | null) =>
    `${isComment ? "Twój komentarz" : "Twój post"}${group ? ` w grupie ${group}` : ""} trafił do Theta jako zgłoszenie ` +
    `nielegalnej treści. Zespół Theta go sprawdził i ${removal === "deleted" ? "usunął" : "ukrył"}, ` +
    `więc inni go nie widzą.`,
  contentRemovedNote: (note: string) => `Notatka od Theta: ${note}`,
  contentRemovedExcerpt: "Usunięta treść:",
  contentRemovedCta: "Zobacz decyzję",
  contentRemovedReply: "Jeśli to pomyłka, odpowiedz na ten e-mail. Nigdy nie ujawniamy, kto zgłosił treść.",

  emailChangedSubject: "Adres e-mail w Theta został zmieniony",
  emailChangedHeading: "Twój adres e-mail został zmieniony",
  emailChangedBody:
    "Twoje konto Theta nie korzysta już z tego adresu e-mail. Wiadomości z Theta trafiają teraz " +
    "na nowy adres.",
  emailChangedNotYou: "Jeśli to nie Ty zmieniasz adres, napisz na support@theta.dk.",

  nameChangedSubject: "Zmiana imienia i nazwiska w Theta",
  nameChangedHeading: "Twoje imię i nazwisko zostały zmienione",
  nameChangedBody: (from: string, to: string) => `Zmiana imienia i nazwiska w Theta: z ${from} na ${to}.`,
  nameChangedVerifiedOffBody: (to: string) =>
    `Potwierdzone imię i nazwisko zostało wyłączone, a Twoje imię i nazwisko to teraz: ${to}.`,
  nameChangedNotYou:
    "To nie Ty? Możesz cofnąć zmianę. Odzyskasz też możliwość zmiany imienia i nazwiska.",
  nameChangedNotYouOff: "To nie Ty? Możesz cofnąć zmianę.",
  nameChangedCta: "Cofnij zmianę",
  nameChangedFine: "Link działa przez 30 dni albo do następnej zmiany imienia i nazwiska.",

  verificationAnnouncementSubject: (date: string) =>
    `Od ${date} udział w Theta wymaga weryfikacji`,
  verificationAnnouncementHeading: "Weryfikacja stanie się wymagana",
  verificationAnnouncementBody: (date: string) =>
    `Od ${date} każda osoba w Theta musi potwierdzić swoją tożsamość, aby publikować, ` +
    "komentować, reagować, wysyłać wiadomości i dołączać do grup. Czytać można nadal bez tego.",
  verificationAnnouncementPassedSubject: "Udział w Theta wymaga teraz weryfikacji",
  verificationAnnouncementPassedHeading: "Weryfikacja jest teraz wymagana",
  verificationAnnouncementPassedBody: (date: string) =>
    `Od ${date} każda osoba w Theta musi potwierdzić swoją tożsamość, aby publikować, ` +
    "komentować, reagować, wysyłać wiadomości i dołączać do grup. Nadal możesz czytać.",
  verificationAnnouncementPassedAdmins:
    "Administrujesz grupą? Bez weryfikacji nie możesz zatwierdzać członków, usuwać " +
    "treści ani zmieniać ustawień grupy.",
  verificationAnnouncementHow: "Z MitID zajmuje to mniej niż minutę.",
  verificationAnnouncementCta: "Zweryfikuj konto",
  verificationAnnouncementFallback:
    "Nie masz MitID? W tym samym miejscu możesz poprosić o krótkie spotkanie wideo z nami, na którym " +
    "pokażesz dokument ze zdjęciem i numerem CPR. Także wtedy przechowujemy tylko jednokierunkowy " +
    "kod tego numeru, a nie sam numer.",
  verificationAnnouncementAdmins: (date: string) =>
    `Administrujesz grupą? Bez weryfikacji od ${date} nie będzie też można zatwierdzać członków, usuwać treści ` +
    "ani zmieniać ustawień grupy.",
  verificationAnnouncementWhyTitle: "Po co weryfikacja?",
  verificationAnnouncementWhy:
    "Theta ma być miejscem, w którym po drugiej stronie jest drugi obywatel. Na innych platformach " +
    "duża część profili jest fałszywa i służy do siania podziałów, oszustw i " +
    "promowania skrajnych treści. Dużo trudniej o to, gdy każde konto należy do jednej prawdziwej osoby, " +
    "a ktoś usunięty nie może po prostu założyć nowego konta.",
  verificationAnnouncementDataTitle: "Co robimy z Twoimi danymi?",
  verificationAnnouncementData:
    "Weryfikacja nie oznacza, że wiemy, kim jesteś. Wiemy tylko, że jesteś kimś. Gdy korzystasz " +
    "z MitID, nie dostajemy Twojego nazwiska, adresu ani numeru CPR. Dostajemy tylko losową liczbę " +
    "przypisaną do Twojego MitID. Nie przechowujemy jej. Zamieniamy ją w jednokierunkowy kod i " +
    "zachowujemy tylko ten kod.",
  verificationAnnouncementHash:
    "Jednokierunkowy kod (inaczej szyfrowanie jednokierunkowe lub hashowanie) to obliczenie, które " +
    "zamienia liczbę w długi ciąg znaków. Ta sama liczba daje zawsze ten sam kod, ale nikt " +
    "nie może z kodu odtworzyć liczby. Używamy go tylko do jednego: jeśli ktoś spróbuje " +
    "zweryfikować drugie konto tym samym MitID, zobaczymy, że taki kod już istnieje, " +
    "i odmówimy.",
  verificationAnnouncementMore: "Całość przeczytasz tam, gdzie się weryfikujesz.",
  verificationAnnouncementFine:
    "Ten e-mail trafia do Ciebie, ponieważ Twoje konto w Theta nie jest jeszcze zweryfikowane.",

  thetaVerifiedSubject: "Weryfikacja przez Theta zakończona",
  thetaVerifiedHeading: "Weryfikacja zakończona",
  thetaVerifiedBody:
    "Potwierdziliśmy Twoją tożsamość. Możesz teraz publikować, komentować, reagować, wysyłać wiadomości i dołączać do grup.",
  thetaVerifiedJoined: (groups: string) => `Należysz teraz do: ${groups}.`,
  thetaVerifiedRequested: (groups: string) => `Prośba o dołączenie została wysłana do: ${groups}.`,
  thetaVerifiedCreated: (groups: string) => `Utworzyliśmy Twoją społeczność: ${groups}.`,
  thetaVerifiedCta: "Otwórz Theta",

  accountCodeSubject: "Twój kod z Theta",
  accountCodeHeading: "Twój kod z Theta",
  accountCodeBody: "Użyj tego kodu, aby potwierdzić, że to Ty:",
  accountCodeLifetime: (minutes: number) =>
    `Kod działa przez ${plural(minutes, "minutę", "minuty", "minut")} i można go użyć tylko raz.`,
  accountCodeFine: "Jeśli to nie Twoja prośba o kod, zignoruj tę wiadomość.",

  deletedSubject: "Twoje konto Theta zostało usunięte",
  deletedHeading: "Twoje konto zostało usunięte",
  deletedBody:
    "Twoje konto Theta zostało usunięte. Twoje posty, komentarze i wiadomości " +
    "zostały zastąpione słowem „usunięte”, a Twoje dokumenty, wydarzenia i pliki " +
    "usunięte. Na to konto nie można się już zalogować.",
  deletedNotYou: "Jeśli to nie Ty usuwasz konto, napisz na support@theta.dk.",

  exportSubject: "Twoje dane są gotowe do pobrania",
  exportHeading: "Twoje dane są gotowe",
  exportBody: (until: string) =>
    "Eksport Twoich danych z Theta jest gotowy. Pobierz go jako plik zip w " +
    `Ustawienia → Prywatność (wymaga zalogowania). Jest dostępny do ${until}.`,
  exportCta: "Pobierz dane",
  exportNotYou: "Jeśli to nie Ty zamawiasz eksport, napisz na support@theta.dk.",

  replyIntro: (recipient: string, admin: string) =>
    `${recipient ? `Cześć ${recipient}!` : "Cześć!"} ${admin} odpowiada na Twoją opinię przesłaną do Theta.`,
  replyNote: (address: string) =>
    `Możesz odpowiedzieć bezpośrednio na ten e-mail. Odpowiedź trafi na adres ${address}.`,
  replyOriginal: "Twoja pierwotna wiadomość:",
  replyHeading: "Odpowiedź na Twoją opinię",
  // Empty on purpose: `replyIntro` greets without a name.
  replyNoName: "",

  vouchSubject: (organisation: string) => `${organisation} zaprasza Cię do Theta`,
  vouchHeading: "Masz zaproszenie do Theta",
  vouchBody: (organisation: string, voucher: string | null) =>
    voucher
      ? `${voucher} (${organisation}) zaprasza Cię i potwierdza Twoją tożsamość.`
      : `${organisation} zaprasza Cię i potwierdza Twoją tożsamość.`,
  vouchGroups: (groups: readonly string[]) =>
    `Dołączysz do ${groups.length === 1 ? "grupy" : "grup"}: ${listIn("i")(groups)}.`,
  vouchScope:
    "Potwierdzenie działa w grupach prowadzonych przez tę organizację. Aby pisać w innych miejscach Theta, możesz zweryfikować się przez MitID.",
  vouchCta: "Zobacz zaproszenie",
  vouchFine: (days: number) => `Link działa przez ${plural(days, "dzień", "dni", "dni")} i tylko raz.`,
};

export default pl;
