type Category = "aktivitet" | "reaktioner" | "omtaler" | "beskeder" | "opslag" | "grupper" | "begivenheder" | "moderering" | "invitationer";
type Summary = "lydloes" | "mig" | "tilpasset";

const pl = {
  title: "Powiadomienia",
  pushOnPhone: "Push na tym telefonie",
  pushOffFooter:
    "Aplikacja nie jest jeszcze zarejestrowana do powiadomień push. Sprawdź w ustawieniach telefonu, czy Theta może wysyłać powiadomienia, a potem otwórz aplikację ponownie.",
  pushOnFooter: "Włączasz je i wyłączasz dla Theta w ustawieniach telefonu.",
  pushJustOnFooter: "Od teraz będziesz dostawać powiadomienia push. Chcesz dostawać mniej e-maili? Wyłącz je poniżej w poszczególnych kategoriach.",
  pushNotifications: "Powiadomienia push",
  on: "Włączone",
  turnOnPush: "Włącz push",
  openSettings: "Otwórz ustawienia",
  loadFailed: "Nie udało się wczytać ustawień.",
  loading: "Wczytywanie ustawień …",
  whatYouHear: "O czym dostajesz powiadomienia",
  pushInactive: "Push nie działa na tym urządzeniu, więc Twoje ustawienia push dotyczą tylko pozostałych zarejestrowanych urządzeń.",
  category: (c: Category): string =>
    ({
      aktivitet: "Aktywność pod Twoimi postami",
      reaktioner: "Reakcje",
      omtaler: "Wzmianki",
      beskeder: "Wiadomości",
      opslag: "Nowe treści w Twoich grupach",
      grupper: "Grupy",
      begivenheder: "Wydarzenia",
      moderering: "Moderacja",
      invitationer: "Zaproszenia",
    })[c],
  categoryHelp: (c: Exclude<Category, "invitationer">): string =>
    ({
      aktivitet: "Odpowiedzi i nowe komentarze",
      reaktioner: "Gdy ktoś reaguje na Twoje posty i komentarze",
      omtaler: "Gdy ktoś o Tobie wspomina",
      beskeder: "Nowe wiadomości prywatne",
      opslag: "Nowe posty i komentarze — wybierasz dla każdej grupy dzwonkiem w nagłówku grupy",
      grupper: "Członkostwo i zaproszenia",
      begivenheder:
        "Zmiany i przypomnienia o wydarzeniach. Domyślnie nie wysyłamy push ani e-maili o nowych wydarzeniach — " +
        "są w Twoich powiadomieniach i w podsumowaniu dnia. Jeśli ustawisz poniżej „Zawsze włączone” dla grupy, dostaniesz je też tam.",
      moderering: "Zgłoszenia i odrzucone posty",
    })[c],
  invitesHelp: "Prośby o kontakt i nowe kontakty oraz dołączenia do Thety przez Twój link",
  pushFor: (category: string) => `Push: ${category.toLowerCase()}`,
  emailFor: (category: string) => `E-mail: ${category.toLowerCase()}`,
  inAppFor: (category: string) => `Dzwonek i liczba przy nim: ${category.toLowerCase()}`,
  channelsNote: "Push to komunikat na ekranie telefonu, także gdy Theta nie jest otwarta. E-mail to wiadomość w Twojej skrzynce. „W aplikacji” to dzwonek w Theta i liczba przy nim.",
  quietHours: "Godziny ciszy",
  quietFooter: "Brak powiadomień push w tych godzinach",
  quietToggle: "Włącz godziny ciszy",
  from: "Od",
  to: "Do",
  digest: "Podsumowanie dnia",
  digestFooter: "E-mail z przeglądem aktywności z całego dnia",
  digestToggle: "Otrzymuj podsumowanie dnia",
  digestTime: "Godzina",
  quietAndDigest: "Godziny ciszy i podsumowanie dnia",
  newsHeading: "Nowości o Theta",
  newsToggle: "Nowości o Theta e-mailem",
  newsHint:
    "Otrzymasz e-mail, gdy wydamy nową wersję lub zmienimy coś ważnego w projekcie. Najwyżej kilka razy w miesiącu. Zawsze możesz to wyłączyć.",
  groups: "Grupy z własnymi ustawieniami",
  groupsFooter: "Chcesz zmienić ustawienia powiadomień dla jednej grupy?",
  unknownGroup: "Nieznana grupa",
  remove: "Usuń",
  addGroup: "Dodaj grupę",
  chooseGroup: "Wybierz grupę",
  noGroups: "Nie należysz jeszcze do żadnej grupy.",
  groupsLoadFailed: "Nie udało się wczytać grup.",
  groupsLoading: "Wczytywanie grup …",

  off: "Wyłączone",
  push: "Push",
  email: "E-mail",
  inApp: "W aplikacji",
  and: "i",
  hour: (hh: string) => `${hh}:00`,
  preset: (p: Summary): string => ({ mig: "Tylko gdy coś mnie dotyczy", lydloes: "Wyciszona", tilpasset: "Własne" })[p],
};

export default pl;
