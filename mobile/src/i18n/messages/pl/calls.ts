import { plural } from "../../pl";

/** As the web's (next-app/experiments/calls/messages.pl.ts). */
type Media = "audio" | "video";

/** "A", "A i B", "A, B i C", "A, B i 2 inne osoby": the first two names, the rest counted. */
function list(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} i ${names[1]}`;
  if (names.length === 3) return `${names[0]}, ${names[1]} i ${names[2]}`;
  return `${names[0]}, ${names[1]} i ${plural(names.length - 2, "inna osoba", "inne osoby", "innych osób")}`;
}

const plMedia = (media: Media) => (media === "video" ? "wideo" : "głosowe");

const pl = {
  voiceCall: "Połączenie głosowe",
  videoCall: "Połączenie wideo",
  join: "Dołącz",
  back: "Wstecz",
  alreadyInCall: "Trwa już inne Twoje połączenie",
  cannotCall: (name: string) => `Nie można teraz zadzwonić. Użytkownik: ${name}`,
  notAccepted: "Połączenia będą dostępne po zaakceptowaniu rozmowy",
  outgoing: (media: Media) => `Wychodzące połączenie ${plMedia(media)}`,
  incoming: (media: Media) => `Przychodzące połączenie ${plMedia(media)}`,
  unanswered: (media: Media) => `Połączenie ${plMedia(media)} bez odpowiedzi`,
  missed: (media: Media) => `Nieodebrane połączenie ${plMedia(media)}`,
  youDeclined: (media: Media) => `Odrzucone przez Ciebie połączenie ${plMedia(media)}`,
  groupEnded: "Połączenie grupowe zakończone",
  youStarted: "Połączenie rozpoczęte przez Ciebie",
  someoneStarted: (name: string) => `Połączenie rozpoczęte przez: ${name}`,
  inCallItem: (names: string[]) => `W rozmowie: ${list(names)}`,
  callBack: "Oddzwoń",
  callAgain: "Zadzwoń ponownie",
  callBackTitle: "Zadzwonić?",
  callBackBody: (name: string) => `Czy chcesz zadzwonić? Odbiorca: ${name}`,
  call: "Zadzwoń",
  cancel: "Anuluj",
  returnToCall: "Wróć do połączenia",
  missedPreview: "📞 Nieodebrane połączenie",
  unansweredPreview: "📞 Połączenie bez odpowiedzi",
  cardTitle: "Połączenia",
  cardIntro: "Dzwoń głosowo lub z wideo do osób, z którymi piszesz. Obie strony muszą mieć włączony ten eksperyment.",
  healthFsiTitle: "Włączyć powiadomienia pełnoekranowe?",
  healthFsiBody: "Dzięki temu Theta może pokazać połączenie na całym ekranie, także przy zablokowanym telefonie.",
  healthNotifTitle: "Włączyć powiadomienia o połączeniach?",
  healthNotifBody: "Inaczej Theta nie zadzwoni, gdy ktoś do Ciebie dzwoni.",
  turnOn: "Włącz",
  notNow: "Nie teraz",
  healthLine: "Ten telefon nie zadzwoni przy połączeniu. Dotknij, aby to naprawić.",
  feedbackTitle: "Jak przebiegło połączenie?",
  feedbackGood: "Dobrze",
  feedbackBad: "Źle",
  reasonAudio: "Dźwięk",
  reasonVideo: "Obraz",
  reasonDropped: "Połączenie zostało przerwane",
  reasonOther: "Coś innego",
  feedbackComment: "Chcesz napisać więcej? (opcjonalnie)",
  feedbackSend: "Wyślij",
  feedbackThanks: "Dzięki za opinię",
};

export default pl;
