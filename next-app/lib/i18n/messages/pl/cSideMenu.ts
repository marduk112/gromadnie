const pl = {
  invitationTo: (name: string) => `Zaproszenie: ${name}`,
  acceptInvite: "Przyjmij",
  declineInvite: "Odrzuć",
  inviteFailed: "Nie udało się. Spróbuj ponownie.",
  mainMenu: "Menu główne",
  allGroups: "Przeglądaj grupy",
  allEvents: "Przeglądaj wydarzenia",
  admin: "Administracja",
  manageGroup: (name: string) => `Zarządzaj: ${name}`,
  manageGroupWaiting: (name: string, n: number) => `Zarządzaj: ${name}, oczekuje: ${n}`,
  unread: (n: number) => `Nieprzeczytane: ${n}`,
  reorder: "Zmień kolejność",
  reorderDone: "Gotowe",
  moveGroup: (name: string) => `Przenieś: ${name}`,
  moveHint: "Przeciągnij, aby przenieść, lub kliknij, aby zobaczyć więcej opcji",
  moveTop: "Na początek",
  moveUp: "W górę",
  moveDown: "W dół",
  moveBottom: "Na koniec",
  moved: (name: string, place: number, of: number) => `${name}: nowe miejsce ${place} z ${of}`,
};

export default pl;
