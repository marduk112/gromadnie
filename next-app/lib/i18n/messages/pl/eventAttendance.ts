const pl = {
  inviteOnly: "Na zaproszenie",
  youAreInvited: "Masz zaproszenie",

  requestToAttend: "Poproś o udział",
  requestDialogTitle: "Poproś o udział",
  requestDialogIntro:
    "To wydarzenie jest na zaproszenie. Organizatorzy otrzymają Twoją prośbę i odpowiedzą najszybciej, jak będą mogli.",
  noteLabel: "Wiadomość do organizatorów (opcjonalnie)",
  questionLabel: (question: string) => `${question} (opcjonalnie)`,
  noteCount: (used: number, max: number) => `${used}/${max}`,
  noteLimit: (max: number) => `Maksymalna liczba znaków: ${max}.`,
  sendRequest: "Wyślij prośbę",
  sending: "Wysyłanie…",
  cancel: "Anuluj",

  pendingHeading: "Twoja prośba czeka na odpowiedź organizatorów",
  yourNote: "Twoja wiadomość",
  withdrawRequest: "Wycofaj prośbę",
  otherEmailHint:
    "Zaproszenie przyszło na inny adres e-mail niż ten, na który masz konto? Wtedy Theta go nie widzi. Poczekaj na odpowiedź organizatorów lub skontaktuj się z nimi bezpośrednio.",
  withdrawing: "Wycofywanie…",
  requestWithdrawn: "Twoja prośba została wycofana.",

  declinedHeading: "Twoja prośba została odrzucona",
  messageFromOrganisers: "Wiadomość od organizatorów",

  requestConflict: "Nie udało się. Strona została odświeżona, aby pokazać aktualny stan.",
  approvalRequired: "To wydarzenie jest na zaproszenie. Możesz poprosić o udział.",
  somethingWentWrong: "Coś poszło nie tak. Spróbuj ponownie.",

  attendeesForInvited: "Listę uczestników widzą tylko organizatorzy i osoby biorące udział.",

  signupInviteOnlyIntro:
    "To wydarzenie jest na zaproszenie. Jeśli Twojego adresu e-mail nie ma na liście zaproszonych, zapis stanie się prośbą, którą muszą zatwierdzić organizatorzy.",

  requestSentHeading: "Twoja prośba została wysłana",
  requestSentBody:
    "To wydarzenie jest na zaproszenie, a adresu e-mail z Twojego zapisu nie ma na liście. Jeśli zaproszenie przyszło na inny adres, poczekaj na odpowiedź organizatorów lub skontaktuj się z nimi bezpośrednio. Swoją prośbę możesz zobaczyć na stronie wydarzenia.",
  toEvent: "Przejdź do wydarzenia",
};

export default pl;
