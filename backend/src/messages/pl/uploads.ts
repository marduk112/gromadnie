import { plural } from "../../lib/pl.ts";

const pl = {
  sha1Format: "sha1 musi mieć 40 znaków szesnastkowych",
  videoGoesElsewhere: "Filmy przesyła się w inne miejsce. Spróbuj ponownie z edytora.",
  fileTooLarge: (mb: number) => `Plik jest za duży. Limit to ${mb} MB.`,
  expectedFile: "Oczekiwano pliku (multipart/form-data).",
  noFileSent: "Nie przesłano żadnego pliku.",
  onlyVideos: "Tutaj można przesyłać tylko pliki wideo.",
  videoTooLarge: (mb: number) => `Film jest za duży. Limit to ${mb} MB.`,
  videoInFlight: "Film jest już tworzony. Spróbuj ponownie.",
  noSmallerRendition: "Ten plik nie ma mniejszej wersji.",
  onlyFullRendition:
    "Dla plików, które nie są obrazami, istnieje tylko `full`. " +
    "Właśnie dla nich `renditions` w zasobie ma wartość `null`.",
  scopeRefused: "Nie możesz tutaj przesyłać plików.",
  scopeMissing: "Brakuje pola `scope`.",
  scopeHint: 'Określ, do czego służy plik, np. {"type":"group","id":1487}.',
  scopeNotJson: "Pole `scope` nie jest poprawnym JSON-em.",
  invalidJson: "Nieprawidłowy JSON.",
  scopeInvalid: "Pole `scope` jest nieprawidłowe.",
  squareAtInvalid: "Pole `squareAt` musi być liczbą całkowitą od 0 do 100.",

  noExtension: "Plik nie ma rozszerzenia i nie można go przesłać.",
  extensionNotAllowed: (extension: string) => `Typ pliku .${extension} nie jest dozwolony.`,
  fileEmpty: "Plik jest pusty.",
  imageUnreadable: "Nie udało się odczytać obrazu.",
  imageTooManyPixels: (megapixels: string, max: number) =>
    `Obraz jest za duży (${megapixels} megapikseli). ` +
    `Limit to ${plural(max, "megapiksel", "megapiksele", "megapikseli")}.`,
  imageUnprocessable: "Nie udało się przetworzyć obrazu.",

  notUploadedAsAvatar: "Plik nie został przesłany jako zdjęcie profilowe.",

  cannotAddEmoji: "Nie możesz dodawać emoji w tej grupie.",
  shortcodeReserved: "Ten skrót jest zarezerwowany dla standardowego emoji",
  shortcodeFormat:
    "Skrót może zawierać tylko małe litery, cyfry, myślniki i znaki podkreślenia (2-50 znaków)",
  shortcodeExists: "Ten skrót już istnieje w grupie",
  cannotRemoveEmoji:
    "Usunąć emoji może tylko aktywny członek, który sam je dodał, albo administrator grupy.",
  cannotUseFilesInGroup: "Nie możesz używać plików w tej grupie.",
  emojiUploadNotOwned: "uploadId nie istnieje albo plik należy do innej osoby.",
  emojiFileNotOwned: "Plik nie istnieje albo należy do innej osoby.",
  notUploadedAsEmoji: "Plik nie został przesłany jako emoji w tej grupie.",
  emojiSourceNotFound: "To emoji nie istnieje albo nie jest Twoje.",
  emojiMustBeImage: "Emoji musi być obrazem (PNG, JPG, GIF, WebP).",
  emojiTooLarge: "Obraz jest za duży na emoji. Maksymalnie 2 MB.",
};

export default pl;
