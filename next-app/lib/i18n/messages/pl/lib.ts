/** What `useContentModeration` moderates, as its error messages name it. */
type Kind = "post" | "comment";

/** Genitive: "Nie udało się usunąć posta". */
const SUBJECT_PL: Record<Kind, string> = { post: "posta", comment: "komentarza" };

const pl = {
  uploadFileFailed: "Nie udało się przesłać pliku. Spróbuj ponownie.",
  uploadImageFailed: "Nie udało się przesłać zdjęcia. Spróbuj ponownie.",
  uploadVideoFailed: "Nie udało się przesłać filmu. Spróbuj ponownie.",
  videoProcessingFailed: "Nie udało się przetworzyć filmu i nie można go dołączyć.",
  removeVideoFailed: "Nie udało się usunąć filmu. Spróbuj ponownie.",

  editLoadFailed: (kind: Kind) => `Nie udało się wczytać ${SUBJECT_PL[kind]} do edycji. Spróbuj ponownie.`,
  deleteFailed: (kind: Kind) => `Nie udało się usunąć ${SUBJECT_PL[kind]}. Spróbuj ponownie.`,
  hideFailed: (kind: Kind) => `Nie udało się ukryć ${SUBJECT_PL[kind]}. Spróbuj ponownie.`,
  unhideFailed: (kind: Kind) => `Nie udało się ponownie pokazać ${SUBJECT_PL[kind]}. Spróbuj ponownie.`,
  reportFailed: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.",

  dmSharedGroupOnly: "Możesz pisać tylko do osób, z którymi masz wspólną grupę",
  openConversationFailed: "Nie udało się otworzyć rozmowy. Spróbuj ponownie.",

  emojiNotImage: "Dozwolone są tylko pliki graficzne (PNG, JPG, GIF, WebP).",
  emojiTooLarge: "Obraz jest za duży. Maksymalnie 2 MB.",

  icsSeeEvent: (url: string) => `Zobacz wydarzenie: ${url}`,
  icsFallbackName: "wydarzenie",
};

export default pl;
