import { plural } from "../../pl";
import type { ReactNode } from "react";

const pl = {
  inboxTitle: "Wiadomości",
  conversationTitle: "Rozmowa",
  conversationWith: (names: string) => `Wiadomości — ${names}`,

  unknownPerson: "Nieznana osoba",
  noParticipants: "Brak uczestników",
  deletedPerson: "Usunięte konto",
  newGroupChat: "Nowy czat grupowy",
  yourself: (name: string) => `${name} (Ty)`,

  heading: "Wiadomości",
  newMessage: "Nowa wiadomość",
  inboxFailed: "Nie udało się wczytać wiadomości. Spróbuj ponownie.",
  noMessagesYet: "Nie ma jeszcze wiadomości",
  newMessagesArrived: (n: number) => plural(n, "nowa wiadomość", "nowe wiadomości", "nowych wiadomości"),
  searchLabel: "Szukaj w wiadomościach",
  searchNamesLabel: "Wyszukaj osobę lub rozmowę",
  searchPeople: "Osoby",
  searchMessages: "Wiadomości",
  searchFurther: "Szukaj dalej wstecz",
  searchingMessages: "Przeszukiwanie wiadomości…",
  searchFailed: "Nie udało się przeszukać wiadomości",
  messageHits: (n: number, more: boolean) => (more ? `Ponad ${n} wiadomości` : plural(n, "wiadomość", "wiadomości", "wiadomości")),
  messageGone: "Tej wiadomości już nie ma",
  showLabel: "Pokaż rozmowy",
  noMatches: "Brak pasujących rozmów",
  noUnread: "Brak nieprzeczytanych wiadomości",
  conversationCount: (n: number, more: boolean) => (more ? `Ponad ${n} rozmów` : plural(n, "rozmowa", "rozmowy", "rozmów")),
  loading: "Wczytywanie…",
  pickConversation: "Wybierz rozmowę, aby ją przeczytać",
  aboutConversation: "O rozmowie",
  closeAboutConversation: "Zamknij panel „O rozmowie”",
  requestExcerpt: "Nowa wiadomość · otwórz, aby przyjąć",
  mineExcerpt: (excerpt: ReactNode) => <>Ty: {excerpt}</>,
  attachmentKind: (kind: "image" | "video" | "audio" | "file") => ({ image: "Zdjęcie", video: "Film", audio: "Nagranie", file: "Plik" })[kind],
  noMessages: "Brak wiadomości",
  muted: "Powiadomienia wyłączone",

  blockedPeople: (listed: number, more: boolean) => `Zablokowane osoby (${listed}${more ? "+" : ""})`,
  unblock: "Odblokuj",
  unblockFailed: "Nie udało się odblokować. Spróbuj ponownie.",
  fetching: "Wczytywanie…",

  backToInbox: "Wróć do wiadomości",
  loadingConversation: "Wczytywanie rozmowy...",
  participantCount: (n: number) => plural(n, "uczestnik", "uczestników", "uczestników"),
  groupChatFor: (group: ReactNode) => <>Czat grupowy dla członków grupy {group}</>,
  youParticipant: "Ty",
  andMoreMembers: (n: number) => `i jeszcze ${plural(n, "członek", "członków", "członków")} — zobacz wszystkich`,
  participantsAndYou: (names: string) => `Uczestnicy: ${names} i Ty`,
  allLeft: "Wszyscy opuścili rozmowę",

  tenureMember: "Członek",
  tenureToday: "Członkostwo od dziś",
  tenureDays: (n: number) => `Członkostwo od ${plural(n, "dnia", "dni", "dni")}`,
  tenureWeeks: (n: number) => `Członkostwo od ${plural(n, "tygodnia", "tygodni", "tygodni")}`,
  tenureMonths: (n: number) => `Członkostwo od ${plural(n, "miesiąca", "miesięcy", "miesięcy")}`,
  tenureYears: (years: number, months: number) => {
    const y = plural(years, "roku", "lat", "lat");
    return months === 0
      ? `Członkostwo od ${y}`
      : `Członkostwo od ${y} i ${plural(months, "miesiąca", "miesięcy", "miesięcy")}`;
  },
  bothMembersOf: "Wasze wspólne grupy: ",
  allMembersOf: "Wasze wspólne grupy: ",
  listSeparator: (i: number, n: number) => (i === 0 ? "" : i === n - 1 ? " i " : ", "),
  participantsHeading: "Uczestnicy",
  noSharedGroupsWithYou: "Brak wspólnych grup z Tobą",

  bothMembersOfGroup: (group: string) => `Wasza wspólna grupa: ${group}`,
  noSharedGroups: "Brak wspólnych grup",

  requestFrom: (name: ReactNode, isGroup: boolean) => (
    <>
      {name} {isGroup ? "chce rozpocząć z Tobą rozmowę grupową" : "pisze do Ciebie"}
    </>
  ),
  moreWaiting: (n: number) => `+${plural(n, "kolejna wiadomość czeka", "kolejne wiadomości czekają", "kolejnych wiadomości czeka")}`,
  requestNotTold: (firstName: string) =>
    `${firstName} nie dostanie informacji o przyjęciu ani odrzuceniu prośby. Po odrzuceniu rozmowa znika na zawsze.`,
  accept: "Przyjmij",
  accepting: "Przyjmowanie…",
  acceptFailed: "Nie udało się przyjąć prośby. Spróbuj ponownie.",
  decline: "Odrzuć",
  declining: "Odrzucanie…",
  declineConfirm: "Odrzucić prośbę? Nie będzie można jej ponownie zobaczyć.",
  declineFailed: "Nie udało się odrzucić prośby. Spróbuj ponownie.",
  report: "Zgłoś",

  olderFailed: "Nie udało się wczytać starszych wiadomości. Spróbuj ponownie.",
  notFound: "Ta rozmowa nie istnieje",
  threadFailed: "Nie udało się wczytać rozmowy. Spróbuj ponownie.",
  joinGroupChat: "Dołącz do czatu",
  joinGroupChatIntro: "Możesz czytać. Dołącz, aby także pisać i dowiadywać się o nowościach.",
  previewEmpty: "Nikt jeszcze nic nie napisał. Dołącz i napisz pierwszą wiadomość.",
  joinGroupChatFailed: "Nie udało się dołączyć do czatu. Spróbuj ponownie.",
  joinedGroupChat: "Jesteś na czacie",
  leftGroupChat: "Czat opuszczony",
  loadOlder: "Wczytaj starsze wiadomości",
  loadNewer: "Wczytaj nowsze wiadomości",

  replyingTo: (name: string) => `Odpowiedź dla: ${name}`,
  replyingToSelf: "Odpowiadasz sobie",
  cancelReply: "Anuluj odpowiedź",
  quoteGone: "Ta wiadomość została usunięta",
  quoteNoWords: "Załącznik",
  repliedYouTo: (to: string) => `Twoja odpowiedź dla: ${to}`,
  repliedToYou: (from: string) => `${from} odpowiada na Twoją wiadomość`,
  repliedTo: (from: string, to: string) => `${from} odpowiada na wiadomość od: ${to}`,
  repliedYouSelf: "Odpowiadasz na własną wiadomość",
  repliedSelf: (from: string) => `${from} odpowiada na własną wiadomość`,
  repliedGoneYou: "Odpowiadasz na wiadomość",
  repliedGone: (from: string) => `${from} odpowiada na wiadomość`,
  quoteLabel: (to: string, text: string) => `Odpowiedź na wiadomość od: ${to}: ${text}`,
  quoteLabelYou: (text: string) => `Odpowiedź na Twoją wiadomość: ${text}`,

  composerPlaceholder: "Napisz wiadomość…",
  composerLabel: "Napisz wiadomość",
  sendFailed: "Nie udało się wysłać wiadomości. Spróbuj ponownie.",
  attachFile: "Dołącz plik",
  sendMessage: "Wyślij wiadomość",
};

export default pl;
