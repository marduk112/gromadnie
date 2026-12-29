import { plural } from "../../pl";

const pl = {
  checkPassword: "Sprawdź hasło i spróbuj ponownie.",
  deleteFailed: "Nie udało się usunąć konta. Spróbuj ponownie.",
  title: "Usuń konto",
  loading: "Wczytywanie…",
  loadFailed: "Nie udało się wczytać szczegółów. Spróbuj później.",
  blocked: "Nie możesz jeszcze usunąć konta.",
  groupsDeleted: (n: number) => (n === 1 ? "Grupa też zostanie usunięta" : "Grupy też zostaną usunięte"),
  soleAdminDeleted:
    "Jesteś jedynym administratorem tych grup, więc zostaną usunięte razem z Twoim kontem — ze wszystkimi postami, dokumentami i członkami. Aby zachować grupę, najpierw ustanów w niej innego administratora:",
  confirmGroupsDeleted: (n: number) => (n === 1 ? "Tak, usuń też grupę" : "Tak, usuń też grupy"),
  confirmGroupsFirst: (n: number) =>
    n === 1
      ? "Zaznacz pole powyżej, aby potwierdzić usunięcie grupy."
      : "Zaznacz pole powyżej, aby potwierdzić usunięcie grup.",
  enterPassword: "Wpisz hasło.",
  enterCode: "Potwierdź kodem z e-maila.",
  lastSiteAdmin: "Jesteś ostatnim administratorem Thety. Najpierw ustanów innego administratora.",
  immediate: "Twoje konto zostanie usunięte od razu. Tego nie da się cofnąć.",
  postsAndMessages: (posts: number, messages: number) =>
    `Twoje ${plural(posts, "post lub komentarz", "posty i komentarze", "postów i komentarzy")} oraz ${plural(messages, "wiadomość", "wiadomości", "wiadomości")} zastąpi napis „usunięte”. Odpowiedzi innych osób zostaną.`,
  documentsAndEvents: (documents: number, events: number) =>
    `Twoje ${plural(documents, "dokument", "dokumenty", "dokumentów")} i ${plural(events, "wydarzenie", "wydarzenia", "wydarzeń")} zostaną całkowicie usunięte — razem z zapisami innych osób.`,
  filesRemoved: "Twoje zdjęcia i pliki zostaną usunięte w ciągu doby.",
  confirmPassword: "Potwierdź hasłem",
  deleting: "Usuwanie...",
  deleteMyAccount: "Usuń moje konto",
  codeIntro: (email: string) => `Nie masz hasła, więc potwierdź kodem, który wyślemy na adres ${email}.`,
  checkCode: "Sprawdź kod i spróbuj ponownie.",
};

export default pl;
