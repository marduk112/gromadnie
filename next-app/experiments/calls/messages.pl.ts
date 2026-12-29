import type { Device } from "./media";
import type { Browser, Os } from "./browser";
import { plural } from "../../lib/i18n/pl";

/**
 * Calls (OSO-1656): every user-visible string of the experiment.
 * Greenlandic is not reviewed: every key is on `klPending`, `kl` is Danish.
 */

/** "A", "A og B", "A, B og C", "A, B og 2 andre": the first two names, the rest counted (spec §7.1). */
function list(names: string[], and: string, others: (n: number) => string): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} ${and} ${names[1]}`;
  if (names.length === 3) return `${names[0]}, ${names[1]} ${and} ${names[2]}`;
  return `${names[0]}, ${names[1]} ${and} ${others(names.length - 2)}`;
}

const browserName = (b: Browser, unknown = "browseren") =>
  b === "chrome" ? "Chrome" : b === "edge" ? "Edge" : b === "firefox" ? "Firefox" : b === "safari-mac" ? "Safari" : unknown;

/** A terminal command, in backticks (the sheet sets those in `<code>`). */
const snapCommand = (snap: "firefox" | "chromium", d: Device) => `\`snap connect ${snap}:${d === "camera" ? "camera" : "audio-record"}\``;

const plMedia = (media: "audio" | "video") => (media === "video" ? "wideo" : "głosowe");

const plList = (names: string[]) => list(names, "i", (n) => plural(n, "inna osoba", "inne osoby", "innych osób"));

const plDevice = (d: Device) =>
  d === "camera"
    ? { nom: "kamera", acc: "kamerę", gen: "kamery", crossed: "przekreślonej kamery", label: "Kamera" }
    : { nom: "mikrofon", acc: "mikrofon", gen: "mikrofonu", crossed: "przekreślonego mikrofonu", label: "Mikrofon" };

const pl = {
connecting: "Łączenie…",
ringing: "Dzwonienie…",
busy: "Zajęte",
noAnswer: "Brak odpowiedzi",
ended: "Połączenie zakończone",
failed: "Połączenie nieudane",
reconnecting: "Ponowne łączenie…",
answeredElsewhere: "Odebrano na innym urządzeniu",
declinedElsewhere: "Odrzucono na innym urządzeniu",
voiceCallIncoming: "Połączenie głosowe…",
videoCallIncoming: "Połączenie wideo…",
answer: "Odbierz",
decline: "Odrzuć",
answerWithoutVideo: "Odbierz bez wideo",
hangUp: "Rozłącz",
minimise: "Zminimalizuj",
returnToCall: "Wróć do połączenia",
voiceCall: "Połączenie głosowe",
videoCall: "Połączenie wideo",
join: "Dołącz",
back: "Wstecz",
alreadyInCall: "Trwa już inne Twoje połączenie",
cannotCall: (name: string) => `Nie można teraz zadzwonić. Użytkownik: ${name}`,
notAccepted: "Połączenia będą dostępne po zaakceptowaniu rozmowy",
micOff: "Mikrofon wyłączony",
micOn: "Mikrofon włączony",
cameraOff: "Kamera wyłączona",
cameraOn: "Kamera włączona",
audioOutput: "Wyjście dźwięku",
flipCamera: "Przełącz kamerę",
enableSound: "Dotknij, aby włączyć dźwięk",
micDeniedTitle: "Theta nie ma dostępu do mikrofonu",
cameraDeniedTitle: "Theta nie ma dostępu do kamery",
deniedBody: "Zezwól na dostęp w ustawieniach przeglądarki dla tej witryny i spróbuj ponownie.",
micMissingTitle: "Theta nie może znaleźć mikrofonu",
cameraMissingTitle: "Theta nie może znaleźć kamery",
micBusyTitle: "Mikrofon jest zajęty",
cameraBusyTitle: "Kamera jest zajęta",
micSystemTitle: "Komputer nie daje przeglądarce dostępu do mikrofonu",
cameraSystemTitle: "Komputer nie daje przeglądarce dostępu do kamery",
dismissedBody: "Pytanie przeglądarki zostało zamknięte. Naciśnij „Spróbuj ponownie” i wybierz „Zezwól”.",
missingBody: (device: Device) => (device === "camera" ? "Podłącz kamerę i spróbuj ponownie." : "Podłącz mikrofon i spróbuj ponownie."),
busyBody: "Korzysta z niego inny program. Zamknij ten program i spróbuj ponownie.",
busyLinux: "W systemie Linux może to również oznaczać, że system dźwięku nie może go otworzyć.",
grantedBody: "Theta ma już dostęp.",
osHint: (device: Device) => `Jeśli nadal nie działa, sprawdź, czy system operacyjny daje przeglądarce dostęp do ${plDevice(device).gen}.`,
blockedSteps: (browser: Exclude<Browser, "other">, device: Device, host: string) => {
  const d = plDevice(device);
  switch (browser) {
    case "chrome":
    case "edge":
      return ["Kliknij ikonę po lewej stronie adresu.", `Włącz ${d.acc}.`, "Spróbuj ponownie."];
    case "firefox":
      return [`Kliknij ikonę ${d.crossed} na pasku adresu.`, "Usuń blokadę.", "Spróbuj ponownie."];
    case "safari-mac":
      return [`Wybierz Safari > Ustawienia dla ${host}.`, `Przy pozycji „${d.label}” wybierz „Pozwalaj”.`, "Spróbuj ponownie."];
    case "safari-ios":
      return ["Dotknij aA na pasku adresu.", "Wybierz „Ustawienia witryny”.", `Przy pozycji „${d.label}” wybierz „Pozwalaj”.`, "Spróbuj ponownie."];
    case "chrome-android":
      return ["Dotknij ikony po lewej stronie adresu.", "Wybierz „Uprawnienia”.", `Włącz ${d.acc}.`, "Spróbuj ponownie."];
  }
},
systemSteps: (os: Os, browser: Browser, device: Device) => {
  const d = plDevice(device);
  const name = browserName(browser, "");
  const openBrowser = name ? `przeglądarkę ${name}` : "przeglądarkę";
  const ofBrowser = name ? `przeglądarki ${name}` : "przeglądarki";
  if (os === "mac") return [`Otwórz Ustawienia systemowe > Prywatność i ochrona > ${d.label}.`, `Włącz dostęp dla ${ofBrowser}.`, `Uruchom ponownie ${openBrowser} i spróbuj jeszcze raz.`];
  if (os === "windows") return [`Otwórz Ustawienia > Prywatność i zabezpieczenia > ${d.label}.`, `Włącz dostęp do ${d.gen} i zezwól na niego aplikacjom klasycznym.`, "Spróbuj ponownie."];
  if (os === "linux" && (browser === "firefox" || browser === "chrome")) {
    const snap = browser === "firefox" ? "firefox" : "chromium";
    const steps = [
      `Jeśli przeglądarka jest zainstalowana jako snap (w Ubuntu to domyślne dla Firefoksa i Chromium), nadaj jej dostęp w oknie terminala: ${snapCommand(snap, device)}`,
      "Uruchom ponownie przeglądarkę i spróbuj jeszcze raz.",
    ];
    if (browser === "chrome") steps.push(device === "camera" ? "Jeśli to nie pomoże, sprawdź, czy kamera jest podłączona." : "Jeśli to nie pomoże, sprawdź, czy mikrofon jest wybrany w Ustawieniach w sekcji „Dźwięk”.");
    return steps;
  }
  if (os === "linux" && browser === "edge") {
    return [device === "camera" ? "Sprawdź, czy kamera jest podłączona, i spróbuj ponownie." : "Sprawdź, czy mikrofon jest wybrany w Ustawieniach w sekcji „Dźwięk”, i spróbuj ponownie."];
  }
  return [`Daj przeglądarce dostęp do ${d.gen} w ustawieniach komputera i spróbuj ponownie.`];
},
noMicrophone: "Brak mikrofonu",
noMicNotice: "Theta nie może znaleźć mikrofonu. Możesz słuchać, ale nie możesz mówić.",
technical: "Szczegóły techniczne:",
retry: "Spróbuj ponownie",
close: "Zamknij",
tabRinging: (name: string) => `📞 ${name} dzwoni`,
ringingAll: (names: string[]) => `Theta dzwoni do: ${plList(names)}`,
notified: (names: string[]) => `Powiadomienie dla: ${plList(names)}`,
inCall: (names: string[]) => `W rozmowie: ${plList(names)}`,
startCall: "Rozpocznij połączenie",
callFull: "Brak miejsc w rozmowie",
callFullToast: (n: number) => `Limit uczestników rozmowy: ${n}. Spróbuj ponownie później.`,
ringOn: "Dzwoni do wszystkich",
ringOff: "Bez dzwonienia",
groupTooBig: "Grupa jest zbyt duża, aby dzwonić do wszystkich",
cameraIsOff: "Twoja kamera jest wyłączona",
ringingGroup: (names: string[]) => `Dzwonienie do: ${plList(names)}`,
groupCalling: (name: string) => `${name} dzwoni do grupy`,
joinedBanner: (names: string[]) => `${plList(names)} ${names.length === 1 ? "dołącza" : "dołączają"}`,
leftBanner: (names: string[]) => `${plList(names)} ${names.length === 1 ? "opuszcza" : "opuszczają"} rozmowę`,
participants: "Uczestnicy",
inCallCount: (n: number) => `W rozmowie (${n})`,
done: "Gotowe",
noMedia: (name: string) => `Brak dźwięku i obrazu od: ${name}`,
swipeHint: "Przesuń w górę, aby zmienić widok",
connectionLost: "Utracono połączenie z rozmową. Sprawdź połączenie z siecią i spróbuj ponownie.",
outgoing: (media: "audio" | "video") => `Wychodzące połączenie ${plMedia(media)}`,
incoming: (media: "audio" | "video") => `Przychodzące połączenie ${plMedia(media)}`,
unanswered: (media: "audio" | "video") => `Połączenie ${plMedia(media)} bez odpowiedzi`,
missed: (media: "audio" | "video") => `Nieodebrane połączenie ${plMedia(media)}`,
youDeclined: (media: "audio" | "video") => `Odrzucone przez Ciebie połączenie ${plMedia(media)}`,
groupEnded: "Połączenie grupowe zakończone",
youStarted: "Połączenie rozpoczęte przez Ciebie",
someoneStarted: (name: string) => `Połączenie rozpoczęte przez: ${name}`,
inCallItem: (names: string[]) => `W rozmowie: ${plList(names)}`,
callBack: "Oddzwoń",
callAgain: "Zadzwoń ponownie",
callBackTitle: "Zadzwonić?",
callBackBody: (name: string) => `Czy chcesz zadzwonić? Odbiorca: ${name}`,
call: "Zadzwoń",
cancel: "Anuluj",
missedPreview: "📞 Nieodebrane połączenie",
unansweredPreview: "📞 Połączenie bez odpowiedzi",
cardTitle: "Połączenia",
cardIntro: "Dzwoń głosowo lub z wideo do osób, z którymi piszesz. Obie strony muszą mieć włączony ten eksperyment.",
};

export default pl;
