const pl = {
  whoCanMessageHeading: "Kto może do Ciebie pisać",
  whoCanMessageEveryone: "Wszyscy",
  whoCanMessageContactsAndGroups: "Kontakty i osoby ze wspólnych grup",
  whoCanMessageContacts: "Tylko kontakty",
  whoCanMessageHelp:
    "Pierwsza wiadomość od osoby, z którą jeszcze nie masz korespondencji, przychodzi jako prośba, którą możesz przyjąć lub odrzucić, a ta osoba nie dowie się, co wybierasz. Od kontaktów wiadomości przychodzą bezpośrednio. Przy opcji „Kontakty i osoby ze wspólnych grup” tylko Twoje kontakty i osoby ze wspólnych grup mogą rozpocząć z Tobą rozmowę lub znaleźć Cię w wyszukiwarce. Przy opcji „Tylko kontakty” tylko Twoje kontakty mogą rozpocząć z Tobą rozmowę. Osoby ze wspólnych grup nadal mogą Cię znaleźć i poprosić o dodanie do kontaktów. Istniejące rozmowy działają jak dotąd.",
  refusedBySetting: (name: string, level: string | null | undefined) =>
    level === "contacts"
      ? `${name} przyjmuje wiadomości tylko od swoich kontaktów.`
      : `${name} przyjmuje wiadomości tylko od swoich kontaktów i osób ze wspólnej grupy.`,
  mitIdVerified: "Zweryfikowane przez MitID",
  notMitIdVerified: "Bez weryfikacji MitID",
  noGroupsInCommon: "Brak wspólnych grup",
  organizerOf: (title: string) => `Organizator: ${title}`,
  askedToJoin: (title: string) => `Prośba o dołączenie: ${title}`,
};

export default pl;
