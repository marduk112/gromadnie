import type { EventSort, TimeChoice } from "../../../events/filters";
import { plural } from "../../pl";

const pl = {
  place: "Miejsce",
  placeAround: (label: string, km: number) => `${label}, ${km} km`,
  placeName: (value: string) => `Miejsce: ${value}`,
  everywhere: "Wszędzie",
  profileArea: "Moja okolica",
  unplaced: "Bez miejsca",
  time: "Czas",
  timeName: (value: string) => `Czas: ${value}`,
  timeChoice: (key: TimeChoice): string =>
    ({ today: "Dzisiaj", weekend: "W ten weekend", week: "Najbliższe 7 dni", month: "Najbliższe 30 dni", upcoming: "Wszystkie nadchodzące", past: "Minione", dates: "Wybierz daty" })[key],
  dateSpan: (from: string, to: string) => (from === to ? from : `${from} – ${to}`),
  dateFrom: (from: string) => `Od ${from}`,
  fromDate: "Data od",
  toDate: "Data do",

  searchPlace: "Szukaj miejscowości lub adresu",
  searching: "Wyszukiwanie",
  noHits: "Nie znaleziono miejsc. Spróbuj wpisać nazwę miejscowości lub kod pocztowy.",
  hits: (n: number) => plural(n, "znalezione miejsce", "znalezione miejsca", "znalezionych miejsc"),
  addressesDown: "Wyszukiwanie adresów chwilowo nie działa. Wyszukaj miejscowość lub kod pocztowy.",
  distance: "Odległość",
  km: (n: number) => `${n} km`,
  searchEverywhere: "Szukaj wszędzie",

  sort: (key: EventSort): string => ({ soonest: "Najwcześniejsze", nearest: "Najbliższe" })[key],
  newestFirst: "Od najnowszych",
  sortName: (current: string) => `Sortowanie wydarzeń: ${current}`,
  unplacedNote: (n: number | string) => (n === 1 ? "1 wydarzenie bez miejsca nie zostało uwzględnione." : `Nieuwzględnione wydarzenia bez miejsca: ${n}.`),
  showThem: "Pokaż je",
  showThemName: "Pokaż wydarzenia bez miejsca",
  away: (distance: string) => `${distance} stąd`,
  veryNear: "mniej niż 100 m",

  noneWithin: (km: number) => `Brak wydarzeń w promieniu ${km} km`,
  tryWider: "Spróbuj zwiększyć odległość lub wybrać inny czas.",
  searchWithin: (km: number) => `Szukaj w promieniu ${km} km`,
  noneInTime: "Brak wydarzeń w tym okresie",
  tryOtherTime: "Spróbuj wybrać inny czas.",
  showUpcoming: "Pokaż wszystkie nadchodzące",
  noneMine: "Brak wydarzeń z Twoich grup",
  noneMineText: "Tutaj są wydarzenia z Twoich grup oraz te, przy których Twoja odpowiedź to „Wezmę udział” lub „Interesuje mnie”.",
  showAll: "Pokaż wszystkie",
  noneUnplaced: "Brak wydarzeń bez miejsca",
};

export default pl;
