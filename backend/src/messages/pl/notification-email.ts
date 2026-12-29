import { plural, pluralWord } from "../../lib/pl.ts";

const PL_MONTHS = [
  "sty", "lut", "mar", "kwi", "maj", "cze",
  "lip", "sie", "wrz", "paź", "lis", "gru",
];

/** "Ada", "Ada og Bo", "Ada, Bo og Cille", "Ada, Bo og 2 andre": a mail's list of who wrote. */
function nameList(names: string[], and: string, others: (n: number) => string): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length <= 3) return `${names.slice(0, -1).join(", ")} ${and} ${names[names.length - 1]}`;
  return `${names.slice(0, 2).join(", ")} ${and} ${others(names.length - 2)}`;
}

const pl = {
  seeInTheta: "Zobacz w Theta",
  bundleSubject: (n: number) => `Masz ${plural(n, "nowe powiadomienie", "nowe powiadomienia", "nowych powiadomień")}`,
  bundleIntro: "Oto co Cię ominęło.",
  seeAllNotifications: "Zobacz wszystkie powiadomienia",
  openTheta: "Otwórz Theta",
  openConversation: "Otwórz rozmowę",
  newMessagesFrom: (names: string[], n: number) =>
    `${nameList(names, "i", (k) => plural(k, "inna osoba", "inne osoby", "innych osób"))}: ${plural(n, "nowa wiadomość", "nowe wiadomości", "nowych wiadomości")}.`,
  moreComments: (n: number) => `+ jeszcze ${plural(n, "komentarz", "komentarze", "komentarzy")}`,
  newEvents: (n: number) => plural(n, "nowe wydarzenie", "nowe wydarzenia", "nowych wydarzeń"),
  newPosts: (n: number) => plural(n, "nowy post", "nowe posty", "nowych postów"),
  newComments: (n: number) => plural(n, "nowy komentarz", "nowe komentarze", "nowych komentarzy"),
  replyTo: (name: string, snippet: string) => `Odpowiedz: ${name} · ${snippet}`,
  digestSubject: (n: number) =>
    n === 1
      ? "Coś nowego w Twoich grupach"
      : `${plural(n, "nowość", "nowości", "nowości")} w Twoich grupach`,
  digestNewEvents: "Nowe wydarzenia",
  digestUpcomingEvents: "Nadchodzące wydarzenia",
  digestSomebody: "Ktoś",
  digestCommented: (author: string) => `${author} – komentarz`,
  digestWrote: (author: string) => `${author} – post`,
  digestPostOf: (name: string) => `Post – ${name}`,
  digestToday: (clock: string) => `dzisiaj ${clock}`,
  digestYesterday: (clock: string) => `wczoraj ${clock}`,
  digestTomorrow: (clock: string) => `jutro ${clock}`,
  digestClock: (hh: string, mm: string) => `${hh}:${mm}`,
  digestDate: (day: number, month: number, clock: string) => `${day} ${PL_MONTHS[month - 1]} ${clock}`,
  openInTheta: "Otwórz w Theta",
  images: (n: number) => plural(n, "zdjęcie", "zdjęcia", "zdjęć"),
  moreImages: (n: number) => `+${n} ${pluralWord(n, "kolejne zdjęcie", "kolejne zdjęcia", "kolejnych zdjęć")}`,
  comments: (n: number) => plural(n, "komentarz", "komentarze", "komentarzy"),
  reactions: (n: number) => plural(n, "reakcja", "reakcje", "reakcji"),
  videos: (n: number) => plural(n, "film", "filmy", "filmów"),
  audio: (n: number) => plural(n, "plik audio", "pliki audio", "plików audio"),
  newCommentsOn: (name: string) => `Nowe komentarze pod postem – ${name}`,
  imageAlt: "Zdjęcie z posta",
};

export default pl;
