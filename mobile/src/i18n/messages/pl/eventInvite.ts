import { plural } from "../../pl";

const pl = {
  title: "Zaproś osoby",
  help: (inviteOnly: boolean): string =>
    inviteOnly
      ? "Zaproszone osoby mogą się zapisać, mimo że wydarzenie jest tylko na zaproszenie. Każda osoba dostaje tylko jedno powiadomienie, nawet jeśli zaprosisz ją ponownie."
      : "Każda osoba dostaje tylko jedno powiadomienie, nawet jeśli zaprosisz ją ponownie.",
  invite: "Zaproś",
  inviteCount: (n: number) => `Zaproś ${plural(n, "osobę", "osoby", "osób")}`,
  maxPicked: (max: number) => `Jednocześnie możesz zaprosić najwyżej ${plural(max, "osobę", "osoby", "osób")}.`,
  invited: (n: number) => (n === 0 ? "Nikogo nie zaproszono." : `Zaproszone osoby: ${n}.`),
  notInvited: (n: number) => `Nie udało się zaprosić osób: ${n}.`,
  autoApproved: (n: number) => `Zatwierdzone oczekujące prośby: ${n}.`,
  inviteFailed: "Nie udało się wysłać zaproszeń. Spróbuj ponownie.",
  listHeading: "Zaproszeni imiennie",
  loadingList: "Wczytywanie zaproszonych",
  listFailed: "Nie udało się wczytać listy zaproszonych.",
  noneYet: "Nikt nie ma jeszcze imiennego zaproszenia.",
  remove: "Usuń",
  removeFor: (name: string) => `Usuń zaproszenie dla: ${name}`,
  removed: (name: string) => `Usunięto zaproszenie dla: ${name}.`,
  removeFailed: "Nie udało się usunąć zaproszenia. Spróbuj ponownie.",
};

export default pl;
