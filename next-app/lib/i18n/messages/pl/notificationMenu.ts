const pl = {
  actions: (row: string) => `Działania dla powiadomienia: ${row}`,
  showLess: "Pokazuj mniej takich",
  deleted: "Powiadomienie zostało usunięte.",
  deleteFailed: "Nie udało się usunąć powiadomienia. Spróbuj ponownie.",
  futureOnly: "Dotyczy to powiadomień otrzymywanych od teraz.",
  categoryEverywhere: (type: string) => `${type} (wszędzie)`,
  turnOffFor: "Wyłącz dla",
  push: "Push",
  inApp: "W aplikacji",
  email: "E-mail",
  thisPost: (excerpt: string | null) => (excerpt ? `Ten post: „${excerpt}”` : "Ten post"),
  theEvent: (title: string) => `Wydarzenie: ${title}`,
  theGroup: (name: string) => `Grupa: ${name}`,
  saved: "Zapisano.",
  seeAllSettings: "Zobacz wszystkie ustawienia powiadomień",
  saveFailed: "Nie udało się zapisać ustawień. Spróbuj ponownie.",
  loadFailed: "Nie udało się wczytać ustawień.",
  nothingOffered: "Dla tego powiadomienia nie ma już nic do wyłączenia.",
};

export default pl;
