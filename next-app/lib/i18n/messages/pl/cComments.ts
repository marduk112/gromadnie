import { plural } from "../../pl";

const pl = {
  gapComments: (n: number) => plural(n, "komentarz", "komentarze", "komentarzy"),
  gapReplies: (n: number) => `Pokaż odpowiedzi (${n})`,
  gapEarlier: (n: number) => `Pokaż ${plural(n, "wcześniejszy komentarz", "wcześniejsze komentarze", "wcześniejszych komentarzy")}`,
  newSince: (n: number) => plural(n, "nowy", "nowe", "nowych"),
  newCommentsArrived: (n: number) => plural(n, "nowy komentarz", "nowe komentarze", "nowych komentarzy"),
  loadingComments: "Wczytywanie komentarzy",
  commentsHeading: (n: number) => `Komentarze (${n})`,
  anonymous: "Anonim",
  newComment: "Nowy",

  writeReply: "Napisz odpowiedź",
  writeReplyPlaceholder: "Napisz odpowiedź...",
  sendReply: "Wyślij odpowiedź",
  replyNotSent: "Nie udało się wysłać odpowiedzi. Spróbuj ponownie.",
  addImageToReply: "Dodaj zdjęcie do odpowiedzi",

  commentNotSaved: "Nie udało się zapisać komentarza. Spróbuj ponownie.",
  heldAfterEdit: "Twój komentarz jest ukryty, dopóki moderator nie sprawdzi zmiany.",
  editComment: "Edytuj komentarz",
  saveChanges: "Zapisz zmiany",
  savingDots: "Zapisywanie...",
  uploadingDots: "Przesyłanie...",
  addPhotoOrVideo: "Dodaj zdjęcie lub film",

  onlyVisibleToYou: "Widoczne tylko dla Ciebie",
  commentDeleted: "Ten komentarz został usunięty",
  deleteComment: "Usuń komentarz",
  removeVideo: "Usuń film",
  actionsFor: (name: string) => `Działania dla komentarza, autor: ${name}`,
  showAgain: "Pokaż ponownie",
  publishedWhenVideoReady: "Publikacja nastąpi, gdy film będzie gotowy",
  videoFailedOnly: "Nie udało się przetworzyć filmu, a komentarz nie zawiera nic więcej.",
  videoFailedRemove: "Nie udało się przetworzyć filmu. Usuń go, a komentarz zostanie opublikowany.",
  react: "Zareaguj",
  reply: "Odpowiedz",
  report: "Zgłoś",
  reported: "Zgłoszono ✓",
  replies: (n: number) => plural(n, "odpowiedź", "odpowiedzi", "odpowiedzi"),
};

export default pl;
