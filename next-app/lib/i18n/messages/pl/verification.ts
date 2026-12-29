const pl = {
  requiresTitle: (shortName: string) => `Ta grupa wymaga członkostwa w organizacji ${shortName}`,
  requiresBody: (provider: string) =>
    `Potwierdź członkostwo przez ${provider}, a od razu dołączysz do grupy. Nie masz jeszcze członkostwa? Możesz je uzyskać po drodze.`,
  verifiedAs: (shortName: string) => `Masz teraz potwierdzone członkostwo w organizacji ${shortName}`,
  andJoined: (groups: string) => ` oraz dostęp do: ${groups}`,
  and: "i",
  failedCancelled: "Potwierdzenie zostało anulowane. Możesz spróbować ponownie, kiedy chcesz.",
  failedTaken: "To członkostwo jest już połączone z innym kontem Theta.",
  failedOther: "Potwierdzenie się nie udało. Spróbuj ponownie za chwilę.",
  dismiss: "Zamknij komunikat",
  badgeTitle: (shortName: string) => `Potwierdzone przez ${shortName}`,
  sectionHeading: "Członkostwa",
  sectionIntro:
    "Potwierdź swoje członkostwo w stowarzyszeniu. Potem można Cię dodać do jego grup, a inni zobaczą Twoje członkostwo obok imienia i nazwiska.",
  verifiedOn: (date: string) => `Potwierdzono ${date}`,
  memberOf: (groups: string) => `Dzięki temu członkostwu należysz do: ${groups}`,
  remove: "Usuń",
  removing: "Usuwanie …",
  removeConfirmTitle: (provider: string) => `Usunąć członkostwo (${provider})?`,
  removeConfirmBody:
    "Potwierdzenie zniknie z Twojego profilu i opuścisz grupy dodane dzięki temu członkostwu. Grupy, do których dołączasz samodzielnie, zostają.",
  removeFailed: "Nie udało się usunąć członkostwa. Spróbuj ponownie.",
  loadFailed: "Nie udało się wczytać członkostw.",
};

export default pl;
