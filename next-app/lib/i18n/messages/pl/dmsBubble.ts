import { plural } from "../../pl";

const pl = {
  systemLeft: (name: string) => `${name} opuszcza rozmowę`,
  systemRejoined: (name: string) => `${name} wraca do rozmowy`,
  systemRemoved: (name: string) => `Usunięto z rozmowy: ${name}`,
  systemRemovedBy: (name: string, removed: string) => `${name} usuwa z rozmowy: ${removed}`,
  systemJoinedViaLink: (name: string) => `${name} dołącza przez link z zaproszeniem`,
  systemAdded: (name: string) => `Dodano do rozmowy: ${name}`,
  systemRenamed: (name: string, to: string) => `${name} zmienia nazwę rozmowy na „${to}”`,
  systemNameCleared: (name: string) => `${name} usuwa nazwę rozmowy`,
  systemUpdated: (name: string) => `${name} aktualizuje rozmowę`,

  editLabel: "Edytuj wiadomość",
  saveFailed: "Nie udało się zapisać wiadomości. Spróbuj ponownie.",
  saveChanges: "Zapisz zmiany",

  replyTo: (author: string) => `Odpowiedz na wiadomość (autor: ${author})`,
  reply: "Odpowiedz",
  editYours: "Edytuj swoją wiadomość",
  edit: "Edytuj",
  deleteYours: "Usuń swoją wiadomość",
  reportFrom: (author: string) => `Zgłoś wiadomość (autor: ${author})`,
  reportThis: "Zgłoś tę wiadomość",
  report: "Zgłoś",
  react: "Zareaguj emoji",
  reactShort: "Zareaguj",
  yourActions: "Działania dla Twojej wiadomości",
  actionsFor: (author: string) => `Działania dla wiadomości (autor: ${author})`,

  deleteMessage: "Usuń wiadomość",
  videoFailed: "Nie udało się przetworzyć filmu, więc wiadomość nie została wysłana. Usuń ją i wyślij ponownie.",
  awaitingVideo: (videos: number) => (videos > 1 ? "Wyślemy, gdy filmy będą gotowe" : "Wyślemy, gdy film będzie gotowy"),
  deleteFailed: "Nie udało się usunąć wiadomości. Spróbuj ponownie.",
  sentAt: (when: string) => `Wysłano ${when}`,
  deleteConfirmTitle: "Usunąć wiadomość?",
  deleteConfirmBody: "Wiadomość zniknie u wszystkich w rozmowie. Tego nie można cofnąć.",
  deleting: "Usuwanie…",
  showMedia: (n: number, videos: boolean) =>
    videos
      ? `Pokaż zdjęcia i filmy (${n})`
      : n === 1
        ? "Pokaż zdjęcie"
        : `Pokaż ${plural(n, "zdjęcie", "zdjęcia", "zdjęć")}`,
};

export default pl;
