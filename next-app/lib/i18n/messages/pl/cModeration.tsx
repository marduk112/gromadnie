import type { ReactNode } from "react";

const pl = {
  statusPending: "Oczekuje",
  statusKept: "Pozostawione",
  statusHidden: "Ukryte",
  statusDeleted: "Usunięte",
  all: "Wszystkie",
  loadingDots: "Wczytywanie...",
  backToModeration: "Treści i moderacja",
  loadingMore: "Wczytywanie kolejnych…",
  alreadyHandled: "To zgłoszenie ma już decyzję innego moderatora.",
  actionFailed: "Nie udało się wykonać działania. Spróbuj ponownie.",
  queueLoadFailed: "Nie udało się wczytać kolejki.",
  nothingPending: "Nic nie czeka na sprawdzenie",
  noResults: "Brak wyników",
  noHiddenPosts: "Brak ukrytych postów i komentarzy",
  hiddenLoadFailed: "Nie udało się wczytać ukrytych postów.",
  hiddenBy: (name: string) => `Ukryte przez: ${name}`,
  hiddenByUnknown: "Ukryte",
  showAgain: "Pokaż ponownie",
  showAgainOn: (isComment: boolean, name: string) => `Pokaż ponownie ${isComment ? "komentarz" : "post"}, autor: ${name}`,

  automatic: "Automatyczne",
  reportedByDeletedUser: "Zgłoszenie od usuniętego użytkownika",
  reportedBy: (name: string) => `Zgłoszenie od: ${name}`,
  ruleRef: (position: number, title: string) => `· zasada ${position}: ${title}`,
  reviewedBy: (status: string, name: ReactNode) => (
    <>
      {status}:{" "}
      {name}
    </>
  ),
  aModerator: "moderator",

  copyDeleted: (isComment: boolean) =>
    `Ten ${isComment ? "komentarz" : "post"} został usunięty przez autora. Widzisz kopię zapisaną w chwili zgłoszenia.`,
  copyEdited: (isComment: boolean) =>
    `Ten ${isComment ? "komentarz" : "post"} został po zgłoszeniu edytowany przez autora. Widzisz tekst z chwili zgłoszenia.`,
  copyUnavailable: "Zgłoszonej treści nie można już wyświetlić. Widzisz kopię zapisaną w chwili zgłoszenia.",
  copyTextOnly: "Kopia zawiera tylko tekst — bez zdjęć i plików.",

  reportedContent: "Zgłoszona treść",
  post: "Post",
  comment: "Komentarz",
  deletedComment: "Usunięty komentarz",
  deletedPost: "Usunięty post",
  removedGone: "Treści nie można już wyświetlić.",
  pictureDescription: (n: number) => `Zdjęcie ${n} – opis:`,
  videoDescription: (n: number) => `Film ${n} – opis:`,
  anonymous: "Anonim",
  showInContext: "Pokaż w kontekście",
  citeRuleOptional: "Wskaż zasadę (opcjonalnie)",
  citeRuleOnHideOrDelete: "Wskaż zasadę przy ukrywaniu lub usuwaniu",
  noteOptional: "Notatka (opcjonalnie)",
  noteLabel: "Notatka",
  noteHint: "Jeśli ukryjesz lub usuniesz treść, autor otrzyma notatkę. Jeśli ją zostawisz, notatkę zobaczą tylko administratorzy i moderatorzy grupy.",
  keep: "Zostaw",
  verdictOn: (verb: string, isComment: boolean, name: string) => `${verb} ${isComment ? "komentarz" : "post"}, autor: ${name}`,
  addNote: "+ Notatka",

  deletePostTitle: "Usunąć post?",
  deletePostBody: "Czy na pewno chcesz usunąć ten post?",
  hidePostTitle: "Ukryć post?",
  hidePostBody: "Post będzie ukryty przed wszystkimi poza autorem i moderatorami grupy.",
  deleteCommentTitle: "Usunąć komentarz?",
  deleteCommentBody: "Czy na pewno chcesz usunąć ten komentarz?",
  hideCommentTitle: "Ukryć komentarz?",
  hideCommentBody: "Komentarz będzie ukryty przed wszystkimi poza autorem i moderatorami grupy.",
  deleting: "Usuwanie…",
  hiding: "Ukrywanie…",
  authorIsNotified: "Autor otrzyma informację o decyzji.",
  youCanCiteRule: " Możesz wskazać naruszoną zasadę.",
  loadingRules: "Wczytywanie zasad grupy…",
  citeARuleOptional: "Wskaż zasadę (opcjonalnie)",
  whichRuleBroken: "Która zasada została naruszona?",
};

export default pl;
