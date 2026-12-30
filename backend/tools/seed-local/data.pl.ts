/**
 * OURS: the fake world of the Polish demo (`scripts/e2e-own.sh --demo`), in the shape of `data.ts`.
 * A neighbourhood association; every person, place and matter is made up.
 *
 * Halina chairs it and is who the demo logs in as. The surprise for her is a hidden group of its
 * own, not a sub-group: a sub-group could be seen by the admin of its parent.
 */
import type { ConversationSeed, EventSeed, GroupSeed, PostSeed, UserKey } from "./data.ts";

export const PASSWORD = "gromadnie-demo-1234";

export const USERS = {
  halina: { first: "Halina", last: "Wróbel", email: "halina@gromadnie.test" },
  tomek: { first: "Tomasz", last: "Kaczmarek", email: "tomek@gromadnie.test" },
  kasia: { first: "Katarzyna", last: "Zielińska", email: "kasia@gromadnie.test" },
  marek: { first: "Marek", last: "Dudek", email: "marek@gromadnie.test" },
  ewa: { first: "Ewa", last: "Sikora", email: "ewa@gromadnie.test" },
  piotr: { first: "Piotr", last: "Lis", email: "piotr@gromadnie.test" },
  basia: { first: "Barbara", last: "Mazur", email: "basia@gromadnie.test" },
  janek: { first: "Jan", last: "Pawlak", email: "janek@gromadnie.test" },
  ola: { first: "Aleksandra", last: "Krawczyk", email: "ola@gromadnie.test" },
} as const;

type Key = keyof typeof USERS;
/** A shape of `data.ts`, with these people in place of upstream's. */
type Ours<T> = T extends UserKey ? Key : T extends object ? { [P in keyof T]: Ours<T[P]> } : T;

export const GROUPS: Record<string, Ours<GroupSeed>> = {
  lipki: {
    name: "Stowarzyszenie Sąsiedzkie Lipki",
    description:
      "Dbamy o podwórko, organizujemy sąsiedzkie spotkania i załatwiamy wspólne sprawy osiedla. " +
      "Zapraszamy wszystkich mieszkańców.",
    privacy: "public_group",
    creator: "halina",
    members: ["tomek", "kasia", "marek", "ewa", "piotr", "basia", "janek", "ola"],
  },
  zarzad: {
    name: "Zarząd Lipek",
    description: "Sprawy zarządu: protokoły, budżet i uchwały.",
    privacy: "private_group",
    creator: "halina",
    parent: "lipki",
    members: ["marek", "ewa"],
  },
  zbiorka: {
    name: "Wolontariusze zbiórki zimowej",
    description: "Koordynacja zbiórki ciepłych ubrań i żywności: dyżury, transport, punkt odbioru.",
    privacy: "private_group",
    creator: "kasia",
    members: ["halina", "tomek", "ola", "janek"],
  },
  seniorzy: {
    name: "Klub seniora „Pod Lipą”",
    description: "Środowe spotkania przy herbacie, spacery i wspólne granie. Każdy jest mile widziany.",
    privacy: "public_group",
    creator: "basia",
    members: ["halina", "piotr"],
  },
  niespodzianka: {
    name: "Niespodzianka dla pani Haliny",
    description: "Ukryta grupa: w lutym mija dziesięć lat, odkąd Halina prowadzi stowarzyszenie. Ani słowa!",
    privacy: "secret_group",
    creator: "kasia",
    members: ["tomek", "marek", "basia"],
  },
};

export const POSTS: Ours<PostSeed>[] = [
  {
    group: "lipki",
    author: "halina",
    ago: 3,
    title: "Walne zebranie członków: wybierzmy termin",
    body:
      "Dzień dobry wszystkim!\n\nZbliża się roczne walne zebranie. W porządku obrad:\n\n" +
      "- sprawozdanie zarządu i finansowe\n- plan remontu altany\n- wysokość składki na nowy rok\n\n" +
      "Spotykamy się w świetlicy przy Lipowej. Zagłosujcie, który termin wam pasuje.",
    poll: { name: "Który termin?", options: ["Sobota, 11:00", "Niedziela, 16:00", "Czwartek, 18:00"] },
    reactions: [["tomek", "👍"], ["ewa", "👍"], ["basia", "❤️"], ["piotr", "👍"]],
    comments: [
      {
        author: "piotr",
        body: "W czwartki pracuję do późna, głosuję na sobotę. Czy można przyjść z dziećmi?",
        ago: 2.5,
        replies: [{ author: "halina", body: "Oczywiście, w sali obok będzie kącik z kredkami.", ago: 2 }],
      },
      { author: "basia", body: "Upiekę sernik na przerwę.", ago: 1, reactions: [["halina", "❤️"], ["ola", "😍"]] },
    ],
  },
  {
    group: "lipki",
    author: "marek",
    ago: 22,
    title: "Składki za nowy rok",
    body:
      "Przypominam o składkach: 60 zł za rok, przelewem albo gotówką u mnie we wtorki w świetlicy. " +
      "Kto ma trudniejszy czas, niech da znać prywatnie, coś ustalimy. " +
      "@{halina}, listę wpłat przyniosę na zebranie.",
    reactions: [["halina", "👍"], ["kasia", "👍"]],
    comments: [{ author: "ewa", body: "Wpłacone. Dzięki za przypomnienie!", ago: 20 }],
  },
  {
    group: "lipki",
    author: "janek",
    ago: 45,
    body: "Ktoś zostawił przy śmietniku sprawną kosiarkę ręczną. Przyda się na nasz trawnik? Na razie stoi w piwnicy.",
    reactions: [["halina", "😂"], ["tomek", "👍"]],
    comments: [{ author: "tomek", body: "Bierzemy. W sobotę ją naostrzę.", ago: 43 }],
  },
  {
    group: "zarzad",
    author: "ewa",
    ago: 28,
    title: "Protokół z posiedzenia zarządu",
    body:
      "Najważniejsze ustalenia:\n\n1. Przyjęliśmy plan wydatków na altanę.\n" +
      "2. Składamy wniosek o mały grant z budżetu obywatelskiego.\n3. Termin walnego wybierają członkowie w ankiecie.\n\n" +
      "Uwagi proszę zgłaszać w komentarzach.",
    comments: [{ author: "marek", body: "Bez uwag. Wycenę drewna dorzucę w przyszłym tygodniu.", ago: 26 }],
  },
  {
    group: "zbiorka",
    author: "kasia",
    ago: 6,
    title: "Dyżury w punkcie zbiórki",
    body:
      "Potrzebuję jeszcze dwóch osób na sobotę: jedna na 10:00–13:00, druga na 13:00–16:00. " +
      "Najbardziej brakuje kurtek dziecięcych i konserw.",
    reactions: [["halina", "👍"], ["ola", "💪"]],
    comments: [
      { author: "ola", body: "Biorę pierwszą zmianę.", ago: 5 },
      { author: "tomek", body: "Drugą mogę ja, przy okazji przewiozę pudła.", ago: 4, reactions: [["kasia", "🎉"]] },
    ],
  },
  {
    group: "seniorzy",
    author: "basia",
    ago: 16,
    body: "W środę gramy w remika, a pan Piotr obiecał opowiedzieć, jak wyglądało osiedle pięćdziesiąt lat temu.",
    reactions: [["halina", "❤️"], ["piotr", "👍"]],
  },
  {
    group: "niespodzianka",
    author: "kasia",
    ago: 9,
    title: "Kto co przygotowuje?",
    body: "Potrzebujemy albumu ze zdjęciami, tortu i kilku słów od sąsiadów. Kto bierze co?",
    comments: [
      { author: "basia", body: "Tort jest mój.", ago: 8 },
      { author: "marek", body: "Zeskanuję stare zdjęcia z festynów.", ago: 7 },
    ],
  },
];

export const EVENTS: Ours<EventSeed>[] = [
  {
    group: "lipki",
    creator: "halina",
    title: "Sprzątanie i porządki na podwórku",
    description: "Grabimy, naprawiamy ławki i przygotowujemy miejsce pod altanę. Rękawice i worki zapewniamy.",
    location: "Podwórko przy ul. Lipowej 4",
    inDays: 5,
    hour: 10,
    durationHours: 3,
    rsvps: [["halina", "going"], ["tomek", "going"], ["janek", "going"], ["ewa", "interested"]],
  },
  {
    group: "zbiorka",
    creator: "kasia",
    title: "Zbiórka zimowa: dzień odbioru",
    description: "Przyjmujemy ciepłe ubrania w dobrym stanie i żywność z długim terminem.",
    location: "Świetlica przy ul. Lipowej",
    inDays: 3,
    hour: 10,
    durationHours: 6,
    rsvps: [["ola", "going"], ["tomek", "going"], ["halina", "interested"]],
  },
  {
    group: "seniorzy",
    creator: "basia",
    title: "Środa przy herbacie",
    description: "Remik, rozmowy i coś słodkiego.",
    location: "Świetlica przy ul. Lipowej",
    inDays: 8,
    hour: 16,
    durationHours: 2,
    rsvps: [["basia", "going"], ["piotr", "going"], ["halina", "interested"]],
  },
];

export const CONVERSATIONS: Ours<ConversationSeed>[] = [
  {
    from: "marek",
    to: ["halina"],
    messages: [
      ["marek", "Pani Halino, bank prosi o aktualny wypis z KRS. Ma pani pod ręką?"],
      ["halina", "Mam w teczce. Przyniosę we wtorek do świetlicy."],
      ["marek", "Świetnie, dziękuję."],
    ],
  },
  {
    from: "kasia",
    to: ["halina", "tomek"],
    messages: [
      ["kasia", "Macie wolne auto w sobotę po południu? Trzeba zawieźć paczki do magazynu."],
      ["tomek", "Ja mam, podjadę o 16."],
    ],
  },
];
