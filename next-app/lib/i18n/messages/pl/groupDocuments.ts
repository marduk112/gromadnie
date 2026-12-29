import { plural } from "../../pl";

const pl = {
  unknown: "Nieznane",
  loadingDocument: "Wczytywanie dokumentu...",
  save: "Zapisz",
  saving: "Zapisywanie…",
  create: "Utwórz",
  creating: "Tworzenie…",
  rename: "Zmień nazwę",
  delete: "Usuń",
  deleting: "Usuwanie…",
  copiedBang: "Skopiowano!",
  tryAgain: "Spróbuj ponownie",
  copyLink: "Kopiuj link",

  moveToFolder: "Przenieś do folderu",
  moveIntro: "Wybierz folder albo zostaw plik poza folderami.",
  noFolder: "Bezpośrednio w Dokumentach",
  currentLocation: "(tu się znajduje)",
  newFolderPlaceholder: "Nowy folder…",

  renameDocument: "Zmień nazwę dokumentu",
  renameIntro: "Ta nazwa jest widoczna na liście. Sam plik zachowuje swoją nazwę.",
  documentName: "Nazwa dokumentu",

  newFolder: "Nowy folder",
  renameFolder: "Zmień nazwę folderu",
  newFolderIntro: "Folder na początku jest pusty. Potem możesz przenieść do niego pliki.",
  renameFolderIntro: "Pliki w folderze zostają na miejscu, tylko pod nową nazwą.",
  folderName: "Nazwa folderu",
  folderNamePlaceholder: "Np. Protokoły",
  folderTaken: (name: string) => `W grupie jest już folder o nazwie „${name}”.`,
  folderTakenRename: (name: string) =>
    `W grupie jest już folder o nazwie „${name}”. Wybierz inną nazwę, bo foldery nie są łączone.`,
  createFolder: "Utwórz folder",

  fileCount: (n: number) => plural(n, "plik", "pliki", "plików"),
  folderActions: (name: string) => `Działania dla folderu „${name}”`,
  deleteFolder: "Usuń folder",
  deleteFolderTitle: (name: string, n: number) =>
    n === 0
      ? `Usunąć folder „${name}”?`
      : n === 1
        ? `Usunąć folder „${name}” razem z plikiem w środku?`
        : `Usunąć folder „${name}” razem z zawartością (${plural(n, "plik", "pliki", "plików")})?`,
  folderIsEmpty: "Folder jest pusty.",
  deleteFolderWarning:
    "Pliki zostaną usunięte dla wszystkich w grupie. Tego nie można cofnąć. Aby je zachować, najpierw przenieś je z folderu.",
  deleteFolderAndFiles: "Usuń folder i pliki",

  copyPermanentLink: "Kopiuj stały link do dokumentu",
  replaceTitle: "Zastąp plik. Dokument zachowa nazwę i folder",
  replacing: "Zastępowanie…",
  replace: "Zastąp",
  replaceFile: "Zastąp plik",
  move: "Przenieś",
  deleteDocument: "Usuń dokument",
  documentActions: (title: string) => `Działania dla: ${title}`,
  replaceFileBehind: (title: string) => `Zastąp plik dokumentu „${title}”`,
  deleteDocumentTitle: "Usunąć dokument?",
  deleteDocumentDescription: (title: string) =>
    `Dokument „${title}” zostanie usunięty z dokumentów grupy. Tego nie można cofnąć.`,

  documentsTitle: (group: string) => `Dokumenty — ${group}`,
  dropInFolder: (folder: string) => `Upuść pliki w folderze „${folder}”`,
  dropHere: "Upuść pliki tutaj",
  allDocuments: "← Wszystkie dokumenty",
  searchPlaceholder: "Szukaj dokumentów...",
  searchLabel: "Szukaj dokumentów",
  newFolderLabel: "Nowy folder",
  uploading: "Przesyłanie...",
  uploadTo: (folder: string) => `Prześlij do folderu „${folder}”`,
  uploadDocument: "Prześlij dokument",
  uploadFailed: "Nie udało się przesłać pliku. Sprawdź, czy ten typ pliku jest dozwolony, i spróbuj ponownie.",
  uploadFolder: "Prześlij folder",
  uploadingProgress: (done: number, total: number) => `Przesyłanie: ${done} z ${total} plików…`,
  folderUploaded: (n: number, folder: string | null) =>
    `Przesłano ${plural(n, "plik", "pliki", "plików")}${folder ? ` do folderu „${folder}”` : ""}.`,
  folderSkipped: (names: string[]) =>
    `Nie udało się przesłać ${names.length === 1 ? "1 pliku" : `${names.length} plików`}. Sprawdź, czy ten typ pliku jest dozwolony: ${names.join(", ")}.`,
  folderTooBig: (max: number) =>
    `Jednocześnie można przesłać najwyżej ${plural(max, "plik", "pliki", "plików")}. Podziel folder i prześlij go w kilku częściach.`,
  folderEmpty: "W folderze nie ma plików, które można przesłać.",
  createFolderFailed: "Nie udało się utworzyć folderu. Spróbuj innej nazwy.",
  noSearchMatch: "Żaden dokument nie pasuje do wyszukiwania",
  emptyFolder: "Folder jest pusty",
  noLooseFiles: "Brak plików poza folderami",
  noDocumentsYet: "Nie udostępniono jeszcze dokumentów",
  uploadFirst: "Prześlij pierwszy dokument, aby zacząć",
  fetching: "Wczytywanie...",
  showMoreDocuments: "Pokaż więcej dokumentów",
  documentCount: (n: number) => plural(n, "dokument", "dokumenty", "dokumentów"),

  documentNotFound: "Ten dokument nie istnieje.",
  documentNotFoundHelp: "Być może został usunięty albo należy do grupy, w której Cię nie ma.",
  openFile: "Otwórz plik",
  allDocumentsIn: (group: string) => `← Wszystkie dokumenty grupy ${group}`,

  addToDocumentsTitle: "Dodaj do dokumentów grupy",
  addToDocumentsAction: "Dodaj do dokumentów",
  pickFolderFor: (name: string) => `Wybierz folder dla pliku „${name}”.`,
  pickAnotherFile: "Wybierz inny plik",
  addedToDocuments: "Plik jest teraz w dokumentach grupy.",
  goToDocuments: "Przejdź do dokumentów",
  addToDocumentsFailed: "Nie udało się dodać pliku. Spróbuj ponownie.",
  pickFileToFile: "Wybierz plik do dodania.",
  alreadyInDocuments: "Ten plik jest już w dokumentach grupy.",
};

export default pl;
