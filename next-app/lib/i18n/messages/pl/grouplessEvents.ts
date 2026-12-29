const pl = {
  eventType: "Rodzaj wydarzenia",
  personal: "Osobiste",
  groupEvent: "Wydarzenie grupy",
  eventTypeInfo: "Jaka jest różnica?",
  personalExplained:
    "Osobiste: organizatorem jesteś Ty, a wydarzenie nie należy do żadnej grupy. Każdy, kto ma link, może je zobaczyć i się zapisać, a Ty wybierasz, czy ma być też widoczne w Theta.",
  groupEventExplained:
    "Wydarzenie grupy: należy do jednej z Twoich grup, a jej członkowie mogą je zobaczyć i się zapisać.",
  groupSearch: "Szukaj grupy",
  visibility: "Kto może je znaleźć?",
  linkOnly: "Tylko osoby z linkiem",
  showOnTheta: "Pokaż w Theta",
  visibilityNote: "Wydarzenie znajdą tylko osoby z linkiem, chyba że pokażesz je w Theta.",
  removeFromEvent: "Usuń z wydarzenia",
  removeNamed: (name: string) => `Usuń z wydarzenia: ${name}`,
  removeTitle: (name: string) => `Usunąć z wydarzenia: ${name}?`,
  removeBody: "Ta osoba nie będzie mogła zapisać się ponownie ani brać udziału w dyskusji. Możesz to cofnąć w sekcji „Usunięci”.",
  removing: "Usuwanie...",
  removedTab: "Usunięci",
  noneRemoved: "Nie masz tu żadnych usuniętych osób.",
  undo: "Cofnij",
  undoNamed: (name: string) => `Cofnij usunięcie: ${name}`,
  failed: "Nie udało się. Spróbuj ponownie.",
  youWereRemoved: "Po decyzji organizatorów nie ma Cię już na liście tego wydarzenia, więc nie możesz się zapisać.",
  findAttendee: "Znajdź uczestnika",
  moveNote:
    "Tego nie da się cofnąć. Wydarzenie i dyskusja przejdą do grupy. Uczestnicy spoza grupy nadal będą je widzieć tylko wtedy, gdy grupa dopuszcza publiczne posty.",
};

export default pl;
