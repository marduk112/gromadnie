import { plural } from "../../pl";

const pl = {
  shareLink: "Udostępnij link",
  shareLinkIntro: "Każdy, kto ma link, może dołączyć do rozmowy i przeczytać to, co zostało napisane. Także osoby, które nie mają jeszcze konta w Theta.",
  addPeopleOnTheta: "Dodaj osoby z Theta",
  linkLabel: "Link do rozmowy",
  joinCount: (n: number) => `Osoby, które dołączyły przez link: ${n}.`,
  newLink: "Zastąp link z zaproszeniem",
  newLinkTitle: "Zastąpić link z zaproszeniem?",
  downloadQr: "Pobierz kod QR",
  newLinkBody: "Stary link i jego kod QR przestaną działać. Osoby, które już dołączyły, pozostają w rozmowie.",
  newLinkMade: "Utworzono nowy link. Stary już nie działa.",
  goToConversation: "Przejdź do rozmowy",
  revokeLink: "Wyłącz link z zaproszeniem",
  revokeTitle: "Wyłączyć link z zaproszeniem?",
  revokeBody: "Link i jego kod QR przestaną działać. Osoby, które już dołączyły, pozostają w rozmowie.",
  revoked: "Link z zaproszeniem jest wyłączony.",
  revokeFailed: "Nie udało się wyłączyć linku. Spróbuj ponownie.",

  removeFromConversation: "Usuń z rozmowy",
  removePerson: (name: string) => `Usuń z rozmowy: ${name}`,
  removeTitle: (name: string) => `Usunąć z rozmowy: ${name}?`,
  removeBody: (name: string) =>
    `Usuwasz z rozmowy: ${name}. Wszyscy w rozmowie to zobaczą. Ta osoba nie może wrócić przez link z zaproszeniem, ale można ją dodać ponownie.`,
  remove: "Usuń",
  removing: "Usuwanie…",
  removeFailed: "Nie udało się usunąć tej osoby. Spróbuj ponownie.",

  newGroupTitle: "Chcesz pisać z kimś, kto nie ma jeszcze konta w Theta?",
  newGroupBody: "Rozpocznij rozmowę i zaproś tę osobę linkiem lub kodem QR. Jeśli ma już konto w Theta, po prostu dołączy z niego. Możesz też nadać rozmowie nazwę.",
  newGroupName: "Nazwa rozmowy (opcjonalnie)",
  linkStartsNewChat: (name: string) =>
    `Link tworzy nowy czat grupowy, w którym będziesz Ty i ${name}. Wasza dotychczasowa rozmowa pozostaje prywatna.`,
  newGroupCreate: "Utwórz i zaproś",
  newGroupCreating: "Tworzenie…",
  newGroupFailed: "Nie udało się utworzyć rozmowy. Spróbuj ponownie.",

  pageTitle: "Zaproszenie do rozmowy grupowej",
  aGroupChat: "rozmowa grupowa",
  theGroupChat: (name: string) => `rozmowa grupowa „${name}”`,
  invitedToChat: (inviter: string | null, chat: string | null) =>
    `${inviter ? `${inviter} zaprasza Cię` : "Masz zaproszenie"} do ${chat ? `rozmowy grupowej „${chat}”` : "rozmowy grupowej"}`,
  peopleIn: (n: number) => `${plural(n, "osoba", "osoby", "osób")} w rozmowie.`,
  join: "Dołącz do rozmowy",
  opening: "Otwieranie rozmowy…",
  fullHeading: "Rozmowa jest pełna",
  fullBody: "W tej chwili nie możesz dołączyć. Napisz do osoby, od której masz zaproszenie.",
  mitidRequiredTitle: "Ta rozmowa wymaga weryfikacji",
  heldTitle: "Twoje miejsce w rozmowie czeka",
  heldBody: "Dołączysz do rozmowy, gdy tylko przejdziesz weryfikację przez MitID.",
  ogDescription: "Otwórz link, aby dołączyć do rozmowy w Theta.",

  heldConversationsIntro: "Dołączysz do tych rozmów, gdy tylko przejdziesz weryfikację:",
  joinedConversations: "Jesteś już w:",
  withdrawConversation: (chat: string) => `Cofnij dołączenie: ${chat}`,
  signupKeptConversations: (chats: string, n: number) =>
    n === 1
      ? `Czeka na Ciebie: ${chats}. Dołączysz do rozmowy, gdy tylko przejdziesz weryfikację.`
      : `Czekają na Ciebie: ${chats}. Dołączysz do tych rozmów, gdy tylko przejdziesz weryfikację.`,
};

export default pl;
