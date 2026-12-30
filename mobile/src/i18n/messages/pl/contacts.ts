import { plural } from "../../pl";

const pl = {
  title: "Kontakty",
  contactCount: (n: number) => plural(n, "kontakt", "kontakty", "kontaktów"),
  requestCount: (n: number) => plural(n, "prośba", "prośby", "próśb"),
  noneYet: "Nie masz jeszcze kontaktów",
  // The sheet.
  loading: "Wczytywanie kontaktów",
  loadFailed: "Nie udało się wczytać kontaktów",
  emptyTitle: "Nie masz jeszcze kontaktów",
  emptyText: "Twoje kontakty widzisz tylko Ty. Dodaj kogoś przyciskiem „Dodaj do kontaktów” na jego profilu albo wyślij mu swój profil przyciskiem udostępniania na profilu.",
  profileTitle: "Udostępnij swój profil",
  share: "Udostępnij",
  shareTitle: (name: string) => `${name} w Theta`,
  copied: "Skopiowano link",
  copyFailed: "Nie udało się skopiować linku.",
  qrName: "Twój profil",
  qrTitle: "Kod QR do Twojego profilu",
  qrHelp: "Kto zeskanuje kod, trafi na Twój profil.",
  // Requests to you.
  requests: "Prośby",
  wantsYou: (name: string) => `${name}: prośba o dodanie do kontaktów`,
  accept: "Przyjmij",
  acceptFor: (name: string) => `Przyjmij: ${name}`,
  decline: "Odrzuć",
  declineFor: (name: string) => `Odrzuć: ${name}`,
  nowContact: (name: string) => `Masz nowy kontakt: ${name}`,
  declined: "Odrzucono",
  nowContacts: "Macie się teraz w kontaktach",
  // Your contacts.
  yourContacts: "Twoje kontakty",
  search: "Szukaj w kontaktach",
  noMatch: (q: string) => `Żaden z Twoich kontaktów nie nazywa się „${q}”`,
  showAll: (n: number) => `Pokaż wszystkie (${n})`,
  moreFor: (name: string) => `Więcej opcji: ${name}`,
  sendMessage: "Wyślij wiadomość",
  remove: "Usuń z kontaktów",
  removeTitle: (name: string) => `Usunąć z kontaktów: ${name}?`,
  removeBody: "Znikniecie ze swoich list kontaktów. Nikt z Was nie dostanie o tym informacji.",
  removed: "Usunięto z kontaktów",
  // Your own requests.
  sent: "Wysłane",
  withdraw: "Wycofaj",
  withdrawFor: (name: string) => `Wycofaj prośbę do: ${name}`,
  withdrawn: "Prośba została wycofana",
  failed: "Nie udało się. Spróbuj ponownie.",
  // The profile's button.
  add: "Dodaj do kontaktów",
  requestSent: "Prośba wysłana",
  requestSentHint: "Otwiera opcje prośby",
  acceptRequest: "Przyjmij prośbę",
  isContact: "Kontakt ✓",
  isContactLabel: "Kontakt",
  isContactHint: "Otwiera opcje kontaktu",
  // A picker's row and section.
  contactTag: "Kontakt",
};

export default pl;
