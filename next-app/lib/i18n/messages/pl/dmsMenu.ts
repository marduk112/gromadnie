import { plural } from "../../pl";
import { joinList } from "../../../joinList";

const pl = {
  menuLabel: "Ustawienia rozmowy",
  aboutConversation: "O rozmowie",
  muteFailed: "Nie udało się zapisać ustawienia. Spróbuj ponownie.",
  unblockFailed: "Nie udało się odblokować. Spróbuj ponownie.",
  leaveFailed: "Nie udało się opuścić rozmowy. Spróbuj ponownie.",
  blockFailed: "Nie udało się zablokować tej osoby. Spróbuj ponownie.",
  renameFailed: "Nie udało się zapisać nazwy. Spróbuj ponownie.",
  addFailed: "Nie udało się dodać uczestników. Spróbuj ponownie.",

  whomToReport: "Kogo chcesz zgłosić?",
  unmute: "Wyłącz wyciszenie",
  mute: "Wycisz",
  unmuteUntil: (time: string, weekday: string | null) => `Wyłącz wyciszenie (koniec: ${weekday ? `${weekday} ` : ""}${time})`,
  muteFor: (hours: number | null) =>
    hours === null ? "Do ponownego włączenia" : `Na ${plural(hours, "godzinę", "godziny", "godzin")}`,
  rowActions: (title: string) => `Działania dla rozmowy: ${title}`,
  chatNotifications: "Powiadomienia z czatu",
  chatMutedUntil: (time: string, weekday: string | null) => `Wyciszone, koniec: ${weekday ? `${weekday} ` : ""}${time}`,
  postCardPush: "Powiadomienia o postach udostępnionych na czacie",
  postCardPushNotInEffect: "Działa, gdy powiadomienia z czatu są włączone.",
  rename: "Zmień nazwę rozmowy",
  giveName: "Nazwij rozmowę",
  addParticipants: "Dodaj uczestników",
  startGroup: "Utwórz grupę",
  startGroupIntro: (name: string) => `Wybierz osoby do nowej rozmowy grupowej, w której będziesz Ty i ${name}.`,
  unblock: "Odblokuj",
  blockUser: "Zablokuj użytkownika",
  reportParticipant: "Zgłoś uczestnika",
  reportSpam: "Zgłoś jako spam",
  leaveConversation: "Opuść rozmowę",
  leaveGroupChat: "Opuść czat",

  nameDialog: "Nazwij rozmowę",
  nameIntro: "Nazwę widzą wszyscy uczestnicy rozmowy. Zostaw pole puste, aby znów używać imion uczestników.",
  nameField: "Nazwa rozmowy",
  adding: "Dodawanie…",
  selectAllFrom: (group: string) => `Zaznacz wszystkich z grupy ${group}`,
  nobodyNewIn: (group: string) => `W grupie ${group} nie ma nikogo nowego do dodania`,
  addSeesHistory: (names: string[]) =>
    `${joinList(names, "i")} ${names.length === 1 ? "zobaczy" : "zobaczą"} wszystkie wcześniejsze wiadomości w rozmowie.`,
  addAnyway: "Dodaj mimo to",
  newGroupChatInstead: "Zamiast tego utwórz nowy czat grupowy",
  addAsRequest: (names: string[]) =>
    `${joinList(names, "i")} ${names.length === 1 ? "otrzyma" : "otrzymają"} rozmowę jako prośbę, bo nie ma jeszcze między wami wcześniejszych wiadomości.`,

  blockTitle: (name: string | null) => (name ? `Zablokować użytkownika ${name}?` : "Zablokować tę osobę?"),
  blockBody: (name: string | null) =>
    `${name ?? "Ta osoba"} nie będzie mieć już możliwości wysyłania Ci wiadomości, a rozmowa zniknie z Twojej skrzynki. Jeśli macie się nawzajem w kontaktach, zostaniecie z nich usunięci. Blokadę można cofnąć w tym menu.`,
  leaveTitle: "Opuścić rozmowę?",
  leaveBody:
    "Rozmowa zniknie z Twoich wiadomości i nie będzie już z niej powiadomień. Jeśli zechcesz napisać do tych samych osób, wrócisz do tej rozmowy.",
  leaveBodyDirect:
    "Rozmowa zniknie z Twoich wiadomości i nie będzie już z niej powiadomień. Jeśli zechcesz napisać do tej osoby, wrócisz do tej rozmowy.",
  block: "Zablokuj",
  leave: "Opuść",
  blocking: "Blokowanie…",
  leaving: "Opuszczanie…",
};

export default pl;
