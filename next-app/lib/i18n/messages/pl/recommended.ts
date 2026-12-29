import type { components } from "@theta/api-client";

/** The tuneable factors `/meta` publishes (`policy.groupRank.weights`), one name each. */
type GroupRankWeight = keyof components["schemas"]["GroupRankPolicy"]["weights"];

/**
 * A factor's name, or `undefined` for one the server added after this was
 * written: the page shows its key under the name either way, so it is never blank.
 */
const nameOf = (names: Record<GroupRankWeight, string>, key: string): string | undefined =>
  names[key as GroupRankWeight] as string | undefined;

const WEIGHTS_PL: Record<GroupRankWeight, string> = {
  sizeWeight: "Waga liczby członków",
  activePeopleWeight: "Waga osób, które coś napisały",
  joinsWeight: "Waga nowych członków",
  windowDays: "Dni liczone dla aktywności i nowych członków",
  dormantDays: "Dni bez postów i komentarzy, po których grupa uchodzi za cichą",
  dormantMultiplier: "Mnożnik dla cichej grupy",
  subgroupMultiplier: "Mnożnik dla podgrupy",
  nearPostnummer: "Premia za ten sam kod pocztowy",
  nearKommune: "Premia za tę samą gminę",
  nearRegion: "Premia za ten sam region",
  peopleYouKnowWeight: "Waga osób, które znasz",
  knownGroupMaxMembers: "Największa grupa, w której uznaje się, że ludzie się znają",
};

const pl = {
  title: "Jak działa sortowanie „Polecane”",
  intro:
    "„Polecane” to kolejność grup po otwarciu przeglądania grup. Ma pomóc Ci znaleźć grupy, w których coś się dzieje. Nie zgaduje, co Cię interesuje. Bierze pod uwagę, ile osób należy do grupy i w niej uczestniczy, czy jest blisko Ciebie i czy są w niej osoby, które znasz.",
  liftsHeading: "Co przesuwa grupę w górę",
  liftActive: (days: string) =>
    `Wiele różnych osób napisało w niej post lub komentarz w ciągu ostatnich ${days} dni. Liczy się liczba osób, a nie to, ile pisze jedna z nich.`,
  liftJoins: (days: string) => `Zyskała nowych członków w ciągu ostatnich ${days} dni.`,
  liftNear:
    "Jest blisko Ciebie: w Twoim kodzie pocztowym, gminie lub regionie. Wynika to z okolicy wybranej w Twoim profilu.",
  liftKnown: (max: string) =>
    `Są w niej osoby, które znasz. To osoby, z którymi łączy Cię grupa mająca mniej niż ${max} członków. Liczy się to tylko dla grup publicznych, więc nikt nie może odgadnąć, kto jest w grupie prywatnej.`,
  lowersHeading: "Co przesuwa grupę w dół",
  lowerFew: "Ma bardzo mało członków.",
  lowerSubgroup: "Jest podgrupą grupy, do której nie należysz.",
  lowerDormant: (days: string) => `Od ${days} dni nikt nie napisał w niej posta ani komentarza.`,
  goodToKnowHeading: "Warto wiedzieć",
  neverHidden: "Żadna grupa nie jest nigdy ukrywana. „Polecane” decyduje tylko o kolejności.",
  privateSame:
    "Grupa prywatna dostaje punkty za członków, aktywność i bliskość tak samo jak publiczna. Jedynie osoby, które znasz, nie liczą się w grupach prywatnych.",
  ownLast: "Twoje własne grupy są na końcu, więc najpierw widzisz te, których jeszcze nie znasz.",
  search:
    "Podczas wyszukiwania najpierw pojawiają się grupy, których nazwa zaczyna się od wpisanego tekstu. Następnie te, w których zaczyna się od niego któreś słowo w nazwie albo występuje on w innym miejscu nazwy. Na końcu te, w których jest tylko w opisie lub miejscu. W każdej z tych trzech części o kolejności decydują punkty. Twoje własne grupy nadal są na końcu, także podczas wyszukiwania.",
  signedOut: "Bez zalogowania liczy się tylko to, co dotyczy samej grupy.",
  formulaSummary: "Zobacz wzór",
  formulaGroupHeading: "Punkty grupy",
  formulaYouHeading: "Miejsce grupy na Twojej liście",
  formulaWhere: "Co oznaczają litery",
  condDormant: "jeśli cicha",
  condSubgroup: "jeśli podgrupa",
  condPostnummer: "ten sam kod pocztowy",
  condKommune: "ta sama gmina",
  condRegion: "ten sam region",
  condOtherwise: "w innym przypadku",
  legendP: "punkty grupy",
  legendS: "miejsce grupy na Twojej liście",
  legendM: "liczba członków",
  legendA: (days: string) => `liczba różnych osób, które napisały post lub komentarz w ciągu ostatnich ${days} dni`,
  legendJ: (days: string) => `liczba nowych członków w ciągu ostatnich ${days} dni`,
  legendK: (max: string) =>
    `liczba znanych Ci osób w grupie: osób, z którymi łączy Cię grupa mająca poniżej ${max} członków. W grupie prywatnej zawsze 0`,
  legendDormant: (days: string) => `„Cicha” oznacza, że od ${days} dni nikt nie napisał posta ani komentarza.`,
  legendSubgroup: "„Podgrupa” oznacza podgrupę grupy, do której nie należysz.",
  formulaLog:
    "log₂(1 + liczba) rośnie powoli: 1 daje 1, 3 daje 2, 7 daje 3, a 15 daje 4. Każde podwojenie daje o jeden punkt więcej, więc bardzo duża grupa nie wypycha wszystkich pozostałych.",
  formulaEnd: "Najpierw grupy z największą liczbą punktów.",
  factorsHeading: "Liczby we wzorze",
  factorsIntro: "Te liczby można regulować. Oto obecnie używane.",
  factor: "Co",
  value: "Wartość",
  weight: (key: string) => nameOf(WEIGHTS_PL, key),
  loadFailed: "Nie udało się wczytać strony.",
};

export default pl;
