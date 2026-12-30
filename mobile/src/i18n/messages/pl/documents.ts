import { plural } from "../../pl";

const pl = {
  fileFallback: "PLIK",
  unknown: "Nieznane",
  deleteTitle: "Usunąć dokument?",
  deleteBody: (title: string) => `Dokument „${title}” zostanie usunięty z dokumentów grupy. Tego nie można cofnąć.`,
  deleteFailed: "Nie udało się usunąć dokumentu",
  inFolderA11y: (folder: string) => `Wszystkie dokumenty. Jesteś w folderze ${folder}`,
  allDocuments: "Wszystkie dokumenty",
  searchPlaceholder: "Szukaj dokumentów...",
  uploading: "Przesyłanie...",
  uploadTo: (folder: string) => `Prześlij do folderu „${folder}”`,
  uploadDocument: "Prześlij dokument",
  uploadFailed: "Nie udało się przesłać pliku. Sprawdź, czy ten typ pliku jest dozwolony, i spróbuj ponownie.",
  manageOnWeb: "Zarządzaj w przeglądarce",
  manageOnWebHint: "Foldery, zmiana nazwy, przenoszenie i zastępowanie plików",
  fileCount: (n: number) => plural(n, "plik", "pliki", "plików"),
  folderA11y: (name: string, files: string) => `Folder ${name}, ${files}`,
  opensDocumentPage: "Otwiera stronę dokumentu",
  moreOptions: "Więcej opcji",
  moreOptionsFor: (title: string) => `Więcej opcji: ${title}`,
  loadingDocuments: "Wczytywanie dokumentów",
  noSearchMatch: "Żaden dokument nie pasuje do wyszukiwania",
  emptyFolder: "Folder jest pusty",
  noLooseFiles: "Brak plików poza folderami",
  noDocumentsYet: "Nie udostępniono jeszcze dokumentów",
  uploadFirst: "Prześlij pierwszy dokument, aby zacząć",
  openFile: "Otwórz plik",
  shareLink: "Udostępnij link",

  // DocumentScreen
  document: "Dokument",
  loadingDocument: "Wczytywanie dokumentu",
  notFound: "Ten dokument nie istnieje.",
  notFoundHelp: "Być może został usunięty albo należy do grupy, w której Cię nie ma.",
  loadFailed: "Nie udało się wczytać dokumentu.",
  allDocumentsIn: (group: string) => `Wszystkie dokumenty grupy ${group}`,
};

export default pl;
