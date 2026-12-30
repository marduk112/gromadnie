import type { PollIssue, PollResults } from "../../../compose/poll";
import type { UploadPhase } from "../../../dm/transport";
import { plural } from "../../pl";

// Day and month names come from the web's Polish dictionaries.
import calendar from "../../../../../next-app/lib/i18n/messages/pl/cCalendar";
import format from "../../../../../next-app/lib/i18n/messages/pl/format";

const pad = (n: number) => String(n).padStart(2, "0");

type Kind = "video" | "image" | "file";

const pl = {
  editPost: "Edytuj post",
  createPost: "Utwórz post",
  postGone: "Ten post nie istnieje — albo nie masz do niego dostępu.",
  groupGone: "Ta grupa nie istnieje — albo nie masz do niej dostępu.",
  postLoadFailed: "Nie udało się wczytać posta.",
  groupLoadFailed: "Nie udało się wczytać grupy.",
  cannotEdit: "Nie możesz edytować tego posta.",
  saveFailed: "Nie udało się zapisać posta. Spróbuj ponownie.",
  heldAfterEdit: "Twój post jest ukryty, dopóki moderator nie sprawdzi zmiany.",
  createFailed: "Nie udało się utworzyć posta. Spróbuj ponownie.",
  unsavedPollTitle: "Niezapisana ankieta",
  unsavedPollBody: "Masz rozpoczętą ankietę, która nie jest jeszcze dodana do posta. Jeśli przejdziesz dalej, ankieta przepadnie.",
  keepEditing: "Edytuj dalej",
  submitWithoutPoll: "Opublikuj bez ankiety",
  beingSaved: "Zapisywanie posta…",
  beingSent: "Wysyłanie posta…",
  waitSaved: "Poczekaj na zapisanie.",
  waitSent: "Poczekaj na wysłanie.",
  discardChangesTitle: "Odrzucić zmiany?",
  discardChangesBody: "Twoje zmiany nie zostały zapisane. Jeśli teraz zamkniesz, przepadną.",
  keepWriting: "Pisz dalej",
  discard: "Odrzuć",
  saveAsDraft: "Zapisz jako wersję roboczą",
  saveTextAsDraft: "Zapisz tekst jako wersję roboczą",
  discardPost: "Odrzuć post",
  discardPostTitle: "Odrzucić post?",
  uploading: "Przesyłanie…",
  publish: "Opublikuj",
  saving: "Zapisywanie",
  creating: "Tworzenie",
  photoVideo: "Zdjęcie/film",
  camera: "Aparat",
  attachFile: "Załącz plik",
  poll: "Ankieta",
  title: "Tytuł",
  addTitle: "Dodaj tytuł",
  insertEmoji: "Wstaw emoji",
  mentionSomeone: "Wspomnij o kimś",
  formatting: "Formatowanie",
  heading: "Nagłówek",
  bulletList: "Lista punktowana",
  numberedList: "Lista numerowana",
  bold: "Pogrubienie",
  italic: "Kursywa",
  link: "Link",
  linkText: "tekst",
  linkTextLabel: "Tekst",
  linkUrl: "Adres",
  insertLink: "Wstaw link",
  linkInvalid: "Ten adres nie wygląda na link.",
  anonymous: "Anonimowo",
  inGroup: (group: string) => `w grupie ${group}`,
  postAnonymously: "Anonimowo – opublikuj post anonimowo",
  titlePlaceholder: "Tytuł Twojego posta...",
  writeYourPost: "Napisz swój post...",
  whatToShare: "Czym chcesz się podzielić z grupą?",
  editThePost: "Edytuj ten post",
  writePost: "Napisz post",
  multipleChoice: "Wielokrotny wybór",
  tapToChangePoll: "Stuknij, aby zmienić ankietę",
  removePoll: "Usuń ankietę",

  results: (r: PollResults): string =>
    ({ always: "Wszyscy — od razu", on_vote: "Po oddaniu głosu", on_close: "Po zakończeniu ankiety", staff_only: "Tylko administratorzy" })[r],
  issue: (i: PollIssue): string =>
    ({
      closeAtRequired: "Wybierz, kiedy ankieta się kończy, bo wynik będzie widoczny dopiero po jej zakończeniu.",
      closeAtPast: "Ankieta musi kończyć się w przyszłości.",
    })[i],
  day: (offset: number, d: Date, inline: boolean) => {
    const label = offset === 0 ? "dzisiaj" : offset === 1 ? "jutro" : `${format.weekday(d.getDay())}, ${calendar.dayAndMonth(d.getDate(), format.month(d.getMonth() + 1))}`;
    return inline ? label : label.charAt(0).toUpperCase() + label.slice(1);
  },
  closeTime: (day: string, at: Date) => `${day} o ${pad(at.getHours())}:${pad(at.getMinutes())}`,
  pollSummary: (results: string | null, close: string | null, onClose: boolean) =>
    onClose
      ? [results, close === null ? null : `(${close})`].filter(Boolean).join(" ")
      : [results, close === null ? null : `koniec: ${close}`].filter(Boolean).join(", "),
  discardPollTitle: "Odrzucić ankietę?",
  discardPollBody: "Ankieta nie została jeszcze dodana do posta. Jeśli ją teraz zamkniesz, przepadnie.",
  discardPoll: "Odrzuć ankietę",
  closePoll: "Usuń ankietę",
  createPoll: "Utwórz ankietę",
  addPoll: "Dodaj ankietę",
  add: "Dodaj",
  questionPlaceholder: "Pytanie...",
  question: "Pytanie",
  duplicateOptions: "Dwie opcje nie mogą być takie same.",
  option: (n: number) => `Opcja ${n}`,
  removeOption: (n: number) => `Usuń opcję ${n}`,
  addOption: "Dodaj opcję",
  advanced: "Zaawansowane",
  advancedWith: (summary: string) => `Zaawansowane, ${summary}`,
  whoSeesResults: "Kto widzi wynik?",
  closeThePoll: "Zakończ ankietę",
  closeThePollOptional: "Zakończ ankietę (opcjonalnie)",
  closeAtHint: "Po tym terminie nie można już głosować.",
  dayCaption: "Dzień",
  noDay: "Brak",
  hourCaption: "Godzina",
  hourA11y: (h: number) => `godzina ${h}`,
  minuteCaption: "Minuta",
  minuteChip: (m: number) => `:${pad(m)}`,
  minuteA11y: (m: number) => `${plural(m, "minuta", "minuty", "minut")} po pełnej godzinie`,

  uploadFailed: (kind: Kind): string =>
    ({ video: "Nie udało się przesłać filmu. Spróbuj ponownie.", image: "Nie udało się przesłać zdjęcia. Spróbuj ponownie.", file: "Nie udało się przesłać pliku. Spróbuj ponownie." })[kind],
  imageN: (n: number) => `Zdjęcie ${n}`,
  videoN: (n: number) => `Film ${n}`,
  moveLeft: "Przesuń w lewo",
  moveRight: "Przesuń w prawo",
  couldNotUpload: (label: string) => `${label}. Nie udało się przesłać`,
  pickFailed: (iCloud: boolean): string =>
    iCloud ? "Część wybranych elementów jest w iCloud i nie udało się ich pobrać. Otwórz je w aplikacji Zdjęcia, aby się pobrały, a potem wybierz je ponownie." : "Nie udało się pobrać wybranych elementów. Spróbuj ponownie.",
  picking: "Pobieranie wybranych elementów…",
  stopPicking: "Przerwij wczytywanie zdjęcia",
  uploadingA11y: (label: string, phase: string) => `${label}. ${phase}`,
  uploadPhase: (phase: UploadPhase): string => ({ converting: "Konwertowanie", preparing: "Przygotowywanie", uploading: "Przesyłanie" })[phase],
  percent: (n: number) => `${n}%`,
  tapToRetry: "Stuknij, aby spróbować ponownie",
  removeImage: (n: number) => `Usuń zdjęcie ${n}`,
};

export default pl;
