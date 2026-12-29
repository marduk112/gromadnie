import { type Category, type CategoryCounts } from "../../../changelogCategories";
import { plural, pluralWord } from "../../pl";
import type { ReactNode } from "react";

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

const TALLY_WORD_PL: Record<Category, [string, string, string]> = {
  tilfoejet: ["nowość", "nowości", "nowości"],
  aendret: ["zmiana", "zmiany", "zmian"],
  fikset: ["poprawka", "poprawki", "poprawek"],
};

const pl = {
  tagline: "Znajdź swoją społeczność",
  title: "O Thecie",
  description:
    "Czym jest Theta, kto za nią stoi i odpowiedzi na najczęściej zadawane nam pytania.",
  heading: "O Thecie",
  platformHeading: "Platforma Theta",
  lastUpdated: (when: string) => `Ostatnia aktualizacja: ${when}`,
  platformMission:
    "Theta to niekomercyjna, demokratycznie zarządzana platforma dla cyfrowych społeczności i debaty publicznej: miejsce bez fałszywych profili i uzależniających algorytmów. Mamy nadzieję, że z czasem Theta zastąpi platformy big techów jako główne miejsce, w którym Duńczycy się organizują.",
  platformFeatures:
    "W Theta spotykamy się w grupach, które mogą być publiczne, prywatne lub ukryte, i dzielimy się postami, komentarzami i dokumentami. Tworzymy wydarzenia i spotykamy się z dala od ekranu, a także wysyłamy sobie prywatne wiadomości. Aktualności pokazują, co dzieje się w Twoich grupach, bez zarabiania na Twojej uwadze, a weryfikacja profili daje pewność, że każdy w Theta jest człowiekiem.",
  beta: "Theta nie jest jeszcze skończona. To, co tu widzisz, to pierwsza wersja. Nazywamy ją Theta Beta. Teraz będziemy ją dalej rozwijać razem z fundacjami, stowarzyszeniami, cyfrowymi wolontariuszami i wszystkimi, którzy korzystają z platformy.",
  guideLink: "Przewodnik użytkownika: Pierwsze kroki",
  newsLink: "Przeczytaj wiadomości od zespołu tworzącego Thetę",
  privacyLink: "Zobacz, jak obchodzimy się z Twoimi danymi",
  termsLink: "Przeczytaj regulamin (po duńsku)",
  accessibilityLink: "Śledź nasze prace nad dostępnością",
  projectHeading: "Projekt Theta",
  projectOwners:
    "Właścicielem Thety jest Foreningen Theta (Stowarzyszenie Theta), w którego zarządzie zasiadają Duński Czerwony Krzyż, Save the Children Denmark i DGI. W 2028 roku krąg właścicieli ma liczyć co najmniej 50 organizacji.",
  projectStart:
    "Projekt zapoczątkowała firma Os & Data, która przez pierwsze lata prowadzi i rozwija Thetę, we współpracy z CAISA, Narodowym Centrum Sztucznej Inteligencji w Społeczeństwie na Uniwersytecie Kopenhaskim. Pierwszy etap, od grudnia 2026 do grudnia 2028 roku, finansują duńskie fundacje.",
  linkDescription: "Przeczytaj opis projektu (po duńsku)",
  linkTeam: "Poznaj zespół tworzący Thetę (po duńsku)",
  linkSupport: "Zobacz listę wspierających (po duńsku)",
  linkInterop: "Przeczytaj o interoperacyjności (po duńsku)",
  appHeading: "Pobierz aplikację",
  appButton: "Jak zdobyć aplikację Theta",
  versionHeading: "Wersja",
  versionWeb: "Strona",
  versionServer: "Serwer",
  versionIphone: "iPhone",
  versionAndroid: "Android",
  yourApp: "Twoja aplikacja",
  updated: (when: string) => `aktualizacja: ${when}`,
  whatsNew: "Zobacz najnowsze zmiany w Theta",
  helpHeading: "Potrzebujesz pomocy?",
  helpBulb: (bulb: ReactNode) => (
    <>
      Coś nie działa? Kliknij lampkę {bulb} w prawym górnym rogu i napisz, co
      poszło nie tak. Trafi to prosto do zespołu tworzącego Thetę.
    </>
  ),
  mailUs: "Napisz do nas e-mail:",
  getStarted: "Zacznij:",
  guideShort: "Przewodnik użytkownika",
  askUsers: "Zapytaj użytkowników:",
  press: "Dla mediów:",
  news: "Wszystkie zmiany",
  newsDescription: "Co zmienia się w Theta, dzień po dniu.",
  newsIntro: "Najnowsze zmiany na platformie",
  changelogInDanish: "Lista zmian jest pisana po duńsku.",
  dayHeading: (day: number, month: string, year: number) => `${day} ${MONTH_GENITIVE_PL[month.toLowerCase()] ?? month} ${year}`,
  category: (c: Category) =>
    ({ tilfoejet: "Dodano", aendret: "Zmieniono", fikset: "Naprawiono" })[c],
  tally: (counts: CategoryCounts) => {
    const parts = (Object.keys(TALLY_WORD_PL) as Category[])
      .filter((c) => counts[c] > 0)
      .map((c) => plural(counts[c], ...TALLY_WORD_PL[c]));
    if (parts.length <= 1) return parts[0] ?? "";
    return `${parts.slice(0, -1).join(", ")} i ${parts[parts.length - 1]}`;
  },
  showOlder: (days: number) =>
    `Pokaż starsze zmiany (${days} ${pluralWord(days, "dzień", "dni", "dni")})`,
  hideOlder: "Ukryj starsze zmiany",
  unknown: "nieznana",
  builtAt: (when: string) => `Zbudowano: ${when}`,
};

export default pl;
