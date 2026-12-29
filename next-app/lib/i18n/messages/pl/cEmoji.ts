import type { EmojiCategory } from "@/lib/emoji/categories";

const CATEGORIES_PL: Record<EmojiCategory, string> = {
  smileys: "Buźki",
  people: "Ludzie",
  nature: "Przyroda",
  food: "Jedzenie i picie",
  travel: "Podróże i miejsca",
  activities: "Aktywności",
  objects: "Przedmioty",
  symbols: "Symbole",
  flags: "Flagi",
};

const pl = {
  category: (key: EmojiCategory) => CATEGORIES_PL[key],
  categories: "Kategorie emoji",
  groupEmojis: "Emoji grupy",
  groupEmojisShort: "Emoji grupy",
  groupChip: "Grupa",
  standard: "Standardowe",
  noResults: "Brak wyników",
  loadingEmojis: "Wczytywanie emoji…",
  searchEmoji: "Szukaj emoji...",
  searchEmojiLabel: "Szukaj emoji",
  nameLabel: "Nazwa emoji",
  noEmojisAddFirst: "Nie ma jeszcze emoji. Dodaj pierwsze poniżej",
  noEmojisInGroup: "Ta grupa nie ma jeszcze emoji",
  shortcodeHint: "Wpisz :skrót: w tekście, aby wstawić emoji",
  addEmoji: "Dodaj emoji",
  customEmojis: "Własne emoji",
  uploadFailed: "Nie udało się przesłać",
  createFailed: "Nie udało się utworzyć. Sprawdź, czy nazwa jest unikalna",
  namePlaceholder: "nazwa",
  creatingDots: "Tworzenie...",
  cancel: "Anuluj",
  chooseEmoji: "Wybierz emoji",
  showAllEmojis: "Pokaż wszystkie emoji",
  chooseReaction: "Wybierz reakcję",
  frequentlyUsed: "Często używane",
};

export default pl;
