import { pluralWord, plural } from "../../lib/pl.ts";

/** "Anna", "Anna og Bo", "Anna, Bo og Cecilie" — the web's `joinList`. */
function join(names: string[], and: string): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} ${and} ${names[names.length - 1]}`;
}

const pl = {
  noSharedGroup: "Możesz pisać tylko do osób ze wspólnej grupy",
  recipientSharedGroupsOnly: "Ta osoba przyjmuje wiadomości tylko od swoich kontaktów i osób ze wspólnej grupy",
  recipientContactsOnly: "Ta osoba przyjmuje wiadomości tylko od swoich kontaktów",
  recipientsSharedGroupsOnly: (names: string[]) =>
    `${join(names, "i")} ${names.length === 1 ? "przyjmuje" : "przyjmują"} wiadomości tylko od swoich kontaktów i osób ze wspólnej grupy`,
  recipientsContactsOnly: (names: string[]) =>
    `${join(names, "i")} ${names.length === 1 ? "przyjmuje" : "przyjmują"} wiadomości tylko od swoich kontaktów`,
  noSharedGroupWith: (names: string[]) => `Do tych osób możesz pisać tylko ze wspólnej grupy: ${join(names, "i")}`,
  tooManyParticipants: (max: number) => `Maksymalna liczba uczestników rozmowy: ${max}`,
  noRecipient: "Wybierz co najmniej jednego adresata",
  noPostParticipants: "Pod tym postem nie ma nikogo innego, do kogo możesz napisać",
  acceptBeforeAdding: "Zaakceptuj rozmowę, zanim dodasz uczestników",
  oneToOneStartsGroup: "Do rozmowy dwóch osób nie można dodać nikogo więcej. Załóż rozmowę grupową.",
  onlyGroupsNamed: "Nazwę mogą mieć tylko rozmowy z kilkoma uczestnikami",
  notAGroupChat: "Dołączyć można tylko do czatu grupy.",
  selfCannotBeLeft: "Nie można opuścić notatek do siebie.",
  inviteLinkOnlyGroups: "Link z zaproszeniem mogą mieć tylko rozmowy grupowe",
  inviteLinkNotAllowed: "Nie możesz utworzyć linku z zaproszeniem do tej rozmowy",
  cannotRemoveHere: "Nie możesz usuwać uczestników z tej rozmowy",
  cannotRemoveSelf: "Nie możesz usunąć z rozmowy siebie. Zamiast tego ją opuść.",
  unnamedGroupConversation: "rozmowa grupowa",
  silentGroupNeedsMessage: (names: string) =>
    `Nie ma jeszcze Waszej korespondencji (${names}). Napisz pierwszą wiadomość, aby rozpocząć rozmowę.`,
  reportNoTarget: "Wybierz, kogo chcesz zgłosić",
  reportSelf: "Nie możesz zgłosić siebie",
  reportDuplicate: "Ta osoba ma już Twoje zgłoszenie w tej rozmowie",
  reportUnsharedGroup: "Ta grupa nie jest wspólna dla Ciebie i tej osoby",
  reportChooseGroup: "Wybierz jedną z Waszych wspólnych grup",
  reportIllegalNoGroup: "Zgłoszenie nielegalnych treści trafia do Theta, a nie do grupy",
  reportIllegalOtherNeedsText: "Gdy wybierasz „Inne nielegalne treści”, napisz krótko, co jest nielegalne",
  reportNoEvidence: "Możesz zgłosić tylko osobę, która coś napisała w tej rozmowie",
  oneCursor: "Użyj tylko jednego z parametrów ?cursor=, ?before= lub ?after=.",
  searchTooShort: "Wpisz co najmniej dwa znaki, aby wyszukać.",
  attachmentNotHere:
    "Plik nie istnieje, należy do innej osoby albo został przesłany w inne miejsce.",
  noBody: "Napisz wiadomość",
  bodyTooLong: (n: number) =>
    `Wiadomość może mieć maksymalnie ${n.toLocaleString("pl-PL")} ${pluralWord(n, "znak", "znaki", "znaków")}.`,
  cannotMarkUnread: "Tej wiadomości nie można oznaczyć jako nieprzeczytanej.",
  deleteOwnOnly: "Możesz usuwać tylko własne wiadomości.",
  editOwnOnly: "Możesz edytować tylko własne wiadomości.",
  notSentYet: "Wiadomość nie została jeszcze wysłana. Usuń ją i wyślij ponownie.",
  emojiNotShared: "To emoji nie jest dostępne w Waszych wspólnych grupach",
  reportAlreadyResolved: "To zgłoszenie jest już rozpatrzone.",
  onlyAdminsHandleReports: "Zgłoszenia mogą rozpatrywać tylko administratorzy grupy.",
  conversationsPerDay: (n: number) =>
    `Dziennie możesz rozpocząć maksymalnie ${plural(n, "rozmowę", "rozmowy", "rozmów")}. Spróbuj ponownie później.`,
  reportsPerDay: (n: number) =>
    `Dziennie możesz wysłać maksymalnie ${plural(n, "zgłoszenie", "zgłoszenia", "zgłoszeń")}. Spróbuj ponownie później.`,
  postCardFallback: (group: string) => `Nowy post w grupie ${group}`,
  postCardSharedFallback: (name: string, group: string) => `${name} udostępnia post w grupie ${group}`,
  eventCardFallback: (group: string) => `Nowe wydarzenie w grupie ${group}`,
  lastPostBy: (name: string) => `${name}: nowy post`,
  lastPostSharedBy: (name: string) => `${name}: udostępniony post`,
  lastPost: "Nowy post",
  lastEvent: "Nowe wydarzenie",
  postCardPushOnlyGroupChat: "Powiadomienia o nowych postach ma tylko czat grupy",
  mutedUntilOutOfRange: (days: number) =>
    `Rozmowę można wyciszyć do chwili w przyszłości, najdalej za ${plural(days, "dzień", "dni", "dni")}`,
};

export default pl;
