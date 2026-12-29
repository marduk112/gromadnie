import { plural } from "../../pl";

const pl = {
  heading: "Linki",
  intro: (n: number) => `Możesz dodać do ${plural(n, "linku", "linków", "linków")} prowadzących do innych miejsc, w których można Cię znaleźć.`,
  urlOf: (n: number) => `Adres linku ${n}`,
  labelOf: (n: number) => `Tytuł linku ${n}`,
  urlPlaceholder: "example.com",
  labelPlaceholder: "np. Mój blog",
  labelColumn: "Tytuł (opcjonalnie)",
  urlColumn: "Adres",
  add: "+ Dodaj link",
  remove: (n: number) => `Usuń link ${n}`,
  invalid: "Wpisz adres strony, np. example.com.",
  missing: "Wpisz adres tego linku.",
  tooLong: "Adres jest za długi.",
};

export default pl;
