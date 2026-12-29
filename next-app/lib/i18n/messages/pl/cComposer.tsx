import type { ReactNode } from "react";

const pl = {
  discardPostTitle: "Odrzucić post?",
  discardPostBody: "Twój post nie został jeszcze opublikowany. Jeśli teraz wyjdziesz, przepadnie.",
  discardPostWithPollBody:
    "Twój post i tworzona ankieta nie zostały jeszcze opublikowane. Jeśli teraz wyjdziesz, wszystko przepadnie.",
  discard: "Odrzuć",
  discardPollTitle: "Odrzucić ankietę?",
  discardPollBody: "Ankieta nie została jeszcze dodana do posta. Jeśli ją teraz zamkniesz, przepadnie.",
  discardPoll: "Odrzuć ankietę",
  unsavedPollTitle: "Niezapisana ankieta",
  unsavedPollBody:
    "Masz rozpoczętą ankietę, która nie jest jeszcze dodana do posta. Jeśli przejdziesz dalej, ankieta przepadnie.",
  submitWithoutPoll: "Opublikuj bez ankiety",
  keepEditing: "Edytuj dalej",

  createPost: "Utwórz post",
  publish: "Opublikuj",
  anonymous: "Anonimowo",
  titlePlaceholder: "Tytuł Twojego posta...",
  titleLabel: "Tytuł Twojego posta",
  writePost: "Napisz post",
  newPostInGroup: "Utwórz nowy post w grupie",
  whatToShare: "Czym chcesz się podzielić z grupą?",
  eventPrompt: "Utwórz post",
  multipleChoice: "Wielokrotny wybór",
  addToPost: "Dodaj do posta",
  photoVideo: "Zdjęcie/film",
  attachFile: "Załącz plik",
  formatting: "Formatowanie",
  mentionTrimmed: (name: string) => `Wzmianka skrócona do: ${name}`,
  addTitle: "Dodaj tytuł",
  title: "Tytuł",
  poll: "Ankieta",
  postAnonymously: "Opublikuj anonimowo",
  createFailed: "Nie udało się utworzyć posta. Spróbuj ponownie.",
  creating: "Tworzenie...",
  uploading: "Przesyłanie…",

  editPost: "Edytuj post",
  editThePost: "Edytuj ten post",
  writeYourPost: "Napisz swój post...",
  editAttachments: "Edytuj załączniki",
  addPhotoOrVideo: "Dodaj zdjęcie lub film",
  saveFailed: "Nie udało się zapisać posta. Spróbuj ponownie.",
  heldAfterEdit: "Twój post jest ukryty, dopóki moderator nie sprawdzi zmiany.",
  savingDots: "Zapisywanie...",
  uploadingDots: "Przesyłanie...",

  textFormatting: "Formatowanie tekstu (pogrubienie, kursywa, listy itp.)",
  bold: "Pogrubienie",
  boldShortcut: "Pogrubienie (Ctrl+B)",
  italic: "Kursywa",
  italicShortcut: "Kursywa (Ctrl+I)",
  underline: "Podkreślenie",
  underlineShortcut: "Podkreślenie (Ctrl+U)",
  heading: "Nagłówek",
  bulletList: "Lista punktowana",
  numberedList: "Lista numerowana",
  link: "Link",
  linkShortcut: "Link (Ctrl+K)",
  linkText: "Tekst",
  linkUrl: "Adres",
  insertLink: "Wstaw link",
  linkInvalid: "Ten adres nie wygląda na link.",

  submitHint: (kbd: (key: string) => ReactNode, mod: string) => (
    <>
      {kbd(mod)} + {kbd("Enter")}, aby wysłać · {kbd("Enter")} to nowa linia
    </>
  ),
};

export default pl;
