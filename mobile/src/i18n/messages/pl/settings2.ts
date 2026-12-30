const pl = {
  downloadHeading: "Pobierz swoje dane",
  downloadIntro:
    "Plik zip z Twoimi postami, komentarzami, wiadomościami, grupami i innymi informacjami, które o Tobie przechowujemy, oraz z wybranymi poniżej plikami. Przygotujemy go w tle i wyślemy Ci e-mail, gdy będzie gotowy.",
  images: "Zdjęcia",
  videos: "Filmy",
  videoOriginals: "Oryginalne filmy w pełnej jakości",
  videoOriginalsHint: "Mogą zajmować kilka GB i długo się pobierać. W przeciwnym razie otrzymasz filmy w wersji odtwarzanej w Theta.",
  otherFiles: "Inne pliki",
  otherFilesHint: "Pliki PDF, dokumenty, nagrania audio itp.",
  requesting: "Zamawianie…",
  requestNew: "Zamów nowy",
  requestExport: "Zamów eksport",
  conflict: "Masz już zamówiony eksport. Wyślemy Ci e-mail, gdy będzie gotowy.",
  requestFailed: "Nie udało się zamówić eksportu. Spróbuj ponownie za chwilę.",
  pending: "Przygotowujemy Twoje dane. Wyślemy Ci e-mail, gdy będą gotowe. Zwykle trwa to kilka minut.",
  failed: "Ostatni eksport się nie powiódł. Spróbuj zamówić nowy.",
  ready: (size: string, until: string) => `Twój eksport jest gotowy${size}. Termin pobrania: do ${until}.`,
  download: "Pobierz plik zip",
  expired: "Eksport nie jest już dostępny. Zamów nowy.",
  downloadFailed: "Nie udało się pobrać eksportu. Spróbuj ponownie.",
};

export default pl;
