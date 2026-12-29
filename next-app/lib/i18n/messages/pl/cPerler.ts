import type { ColourKey } from "../../../perler/board";

const COLOURS_PL: Record<ColourKey, string> = {
  white: "Biały",
  cream: "Kremowy",
  yellow: "Żółty",
  orange: "Pomarańczowy",
  red: "Czerwony",
  pink: "Różowy",
  rose: "Jasnoróżowy",
  purple: "Fioletowy",
  lavender: "Lawendowy",
  navy: "Granatowy",
  blue: "Niebieski",
  skyblue: "Błękitny",
  teal: "Turkusowy",
  darkgreen: "Ciemnozielony",
  green: "Zielony",
  lime: "Jasnozielony",
  brown: "Brązowy",
  tan: "Jasnobrązowy",
  grey: "Szary",
  black: "Czarny",
};

const pl = {
  makeWithBeads: "Ułóż z koralików",
  title: "Ułóż z koralików",
  colour: (key: ColourKey) => COLOURS_PL[key],
  palette: "Kolory koralików",
  board: "Podkładka, 16 na 16 pinów",
  boardHelp:
    "Strzałki przesuwają kursor. Spacja kładzie koralik lub zdejmuje koralik tego samego koloru. Klawisz I prasuje to miejsce, gdy żelazko jest włączone.",
  cell: (row: number, col: number, colour: string | null, ironed: boolean) =>
    `Wiersz ${row}, kolumna ${col}: ${colour === null ? "pusty pin" : `koralik, kolor: ${colour.toLowerCase()}${ironed ? ", zaprasowany" : ""}`}`,
  undo: "Cofnij",
  clear: "Wyczyść podkładkę",
  paperOn: "Połóż papier do pieczenia",
  paperOff: "Zdejmij papier do pieczenia",
  ironOn: "Włącz żelazko",
  ironOff: "Wyłącz żelazko",
  start: "Układaj koraliki na podkładce. Dotknij koralika tego samego koloru, aby go zdjąć.",
  heating: "Żelazko się nagrzewa …",
  hot: "Żelazko jest gorące. Przytrzymaj je i przeciągnij po podkładce.",
  stuck: "Ojej! Koraliki przykleiły się do żelazka. Najpierw połóż papier do pieczenia.",
  paperInTheWay: "Zdejmij papier do pieczenia, aby układać koraliki.",
  ironFirst: "Najpierw włącz żelazko.",
  use: "Użyj jako emoji",
  cancel: "Anuluj",
  making: "Tworzenie emoji …",
  failed: "Nie udało się utworzyć obrazka. Spróbuj ponownie.",
};

export default pl;
