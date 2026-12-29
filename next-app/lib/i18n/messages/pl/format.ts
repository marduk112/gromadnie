import { pluralWord } from "../../pl";

const MONTHS_PL = [
  "styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec",
  "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień",
];

/** The month after a day number is in the genitive: "5 maja". */
const MONTH_GENITIVE_PL: Record<string, string> = {
  styczeń: "stycznia",
  luty: "lutego",
  marzec: "marca",
  kwiecień: "kwietnia",
  maj: "maja",
  czerwiec: "czerwca",
  lipiec: "lipca",
  sierpień: "sierpnia",
  wrzesień: "września",
  październik: "października",
  listopad: "listopada",
  grudzień: "grudnia",
};

const DAYS_PL = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];

const pl = {
  month: (month: number) => MONTHS_PL[month - 1],
  weekday: (day: number) => DAYS_PL[day],
  fullDate: (weekday: string, day: number, month: string, year: number) => `${weekday}, ${day} ${MONTH_GENITIVE_PL[month] ?? month} ${year}`,
  dateAtTime: (date: string, time: string) => `${date} o ${time}`,
  monthYear: (month: number, year: number) => `${MONTHS_PL[month - 1]} ${year}`,
  count: (n: string, word: string) => `${n} ${word}`,
  member: (n: number) => pluralWord(n, "członek", "członków", "członków"),
  attendee: (n: number) => pluralWord(n, "uczestnik", "uczestników", "uczestników"),
  interested: (n: number) => pluralWord(n, "zainteresowana osoba", "zainteresowane osoby", "zainteresowanych osób"),
  subGroup: (n: number) => pluralWord(n, "podgrupa", "podgrupy", "podgrup"),
  comment: (n: number) => pluralWord(n, "komentarz", "komentarze", "komentarzy"),
  reaction: (n: number) => pluralWord(n, "reakcja", "reakcje", "reakcji"),
  imageTooLarge: "Zdjęcie jest za duże",
  videoTooLarge: "Film jest za duży",
  fileTooLarge: "Plik jest za duży",
  tooLarge: (noun: string, size: string, limitMb: number) => `${noun} (${size}). Limit to ${limitMb} MB.`,
  wholeCountry: "Cała Dania",
  greenland: "Grenlandia",
  faroeIslands: "Wyspy Owcze",
  municipality: (name: string) => `Gmina ${name}`,
  tierCountry: "Cały kraj",
  tierRegion: "Region",
  tierMunicipality: "Gmina",
  tierPostcode: "Kod pocztowy",
};

export default pl;
