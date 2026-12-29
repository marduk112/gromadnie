const pl = {
  conflict: "Masz już zamówiony eksport. Wyślemy Ci e-mail, gdy będzie gotowy.",
  requestFailed: "Nie udało się zamówić eksportu. Spróbuj ponownie za chwilę.",
  heading: "Pobierz swoje dane",
  intro:
    "Plik zip z Twoimi postami, komentarzami, wiadomościami, grupami i innymi informacjami, które o Tobie przechowujemy, oraz z wybranymi poniżej plikami. Przygotujemy go w tle i wyślemy Ci e-mail, gdy będzie gotowy.",
  filesLegend: "Pliki w eksporcie",
  images: "Zdjęcia",
  videos: "Filmy",
  videoOriginals: "Oryginalne filmy w pełnej jakości",
  videoOriginalsHint: "Mogą zajmować kilka GB i długo się pobierać. W przeciwnym razie otrzymasz filmy w wersji odtwarzanej w Theta.",
  otherFiles: "Inne pliki",
  otherFilesHint: "Pliki PDF, dokumenty, nagrania audio itp.",
  requesting: "Zamawianie…",
  requestNew: "Zamów nowy",
  requestExport: "Zamów eksport",
  pending: "Przygotowujemy Twoje dane. Wyślemy Ci e-mail, gdy będą gotowe. Zwykle trwa to kilka minut.",
  ready: (size: string, until: string) => `Twój eksport jest gotowy${size}. Termin pobrania: do ${until}.`,
  sizeUnder1: " (poniżej 1 MB)",
  sizeMb: (mb: string) => ` (${mb} MB)`,
  download: "Pobierz plik zip",
  failed: "Ostatni eksport się nie powiódł. Spróbuj zamówić nowy.",
};

export default pl;
