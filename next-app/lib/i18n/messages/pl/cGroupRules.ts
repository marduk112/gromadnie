const pl = {
  saveFailed: "Nie udało się zapisać zmiany. Spróbuj ponownie.",
  rules: "Zasady",
  intro: "Ponumerowane, pojedyncze zasady, na które moderatorzy mogą się powołać przy ukrywaniu lub usuwaniu treści.",
  titleOf: (n: number) => `Tytuł zasady ${n}`,
  bodyOf: (n: number) => `Rozwinięcie zasady ${n}`,
  bodyPlaceholder: "Rozwinięcie (opcjonalnie)",
  cancel: "Anuluj",
  moveUp: (n: number) => `Przesuń zasadę ${n} w górę`,
  moveDown: (n: number) => `Przesuń zasadę ${n} w dół`,
  edit: "Edytuj",
  noRulesYet: "Nie ma jeszcze zasad.",
  newTitlePlaceholder: (n: number) => `Zasada ${n}, krótko i konkretnie`,
  newTitleLabel: "Tytuł nowej zasady",
  newBodyLabel: "Rozwinięcie nowej zasady",
  addRule: "+ Dodaj zasadę",
  deleteTitle: "Usunąć zasadę?",
  deleteBody: (position: number, title: string) =>
    `„${position}. ${title}” zostanie usunięta, a pozostałe zasady przesuną się w górę.`,
};

export default pl;
