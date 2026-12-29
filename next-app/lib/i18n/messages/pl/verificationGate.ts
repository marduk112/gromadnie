const pl = {
  sheetTitle: "Potwierdź, że to naprawdę Ty",
  sheetWhyAnnounced: (date: string) =>
    `W Theta spotykasz prawdziwych ludzi. Od ${date} weryfikacja jest wymagana, aby publikować, komentować, reagować, dołączać do grup i wysyłać wiadomości.`,
  noMitid: "Nie masz MitID?",
  whyLink: "Po co mam się weryfikować?",
  mitidPromise:
    "Za pomocą MitID sprawdzamy, że jesteś prawdziwą osobą i że ta sama osoba nie zakłada wielu kont. Nie przechowujemy Twojego numeru CPR, a imię i nazwisko z MitID zachowujemy tylko, jeśli wybierzesz weryfikację z imieniem i nazwiskiem.",
  heldTitle: "Twoja prośba o dołączenie została zapisana",
  heldBody:
    "Zapamiętamy ją. Po weryfikacji od razu zostaniesz członkiem albo Twoja prośba trafi do administratorów grupy.",
  requestTitle: "Zweryfikuj się przez Thetę",
  requestIntro:
    "Jeśli nie możesz użyć MitID, możemy zweryfikować Cię na krótkim spotkaniu wideo. Pokazujesz do kamery paszport lub prawo jazdy ze swoim numerem CPR. Niczego nam nie wysyłasz. Na odpowiedź możesz poczekać do 7 dni, ale staramy się rozpatrywać prośby jak najszybciej.",
  reasonLabel: "Dlaczego nie możesz użyć MitID?",
  consentLabel:
    "Zgadzam się, aby Theta zobaczyła mój numer CPR na spotkaniu i zapisała tylko jego jednokierunkowy skrót, tak aby ten sam numer nie mógł zweryfikować dwóch kont.",
  send: "Wyślij prośbę",
  sending: "Wysyłanie…",
  back: "Wróć do MitID",
  requestFailed: "Prośba nie została wysłana. Spróbuj ponownie.",
  sentTitle: "Prośba wysłana",
  sentBody: "Napiszemy do Ciebie, aby umówić termin spotkania wideo. Może to potrwać do 7 dni, ale staramy się odpowiadać jak najszybciej.",
  sentOn: (date: string) => `Wysłano ${date}`,
  announcedTitle: (date: string) => `Zweryfikuj się przed ${date}`,
  announcedBody: (date: string) =>
    `Od ${date} weryfikacja jest wymagana, aby publikować, komentować, reagować, dołączać do grup i wysyłać wiadomości. Z MitID zajmuje to mniej niż minutę.`,
  enforcedTitle: "Możesz czytać, ale jeszcze nie uczestniczyć",
  enforcedBody:
    "Weryfikacja jest wymagana, aby publikować, komentować, reagować, dołączać do grup i wysyłać wiadomości. Z MitID zajmuje to mniej niż minutę.",
  verifiedByTheta: "Weryfikacja przez Thetę",
  confirmedByTheta: (date: string) => `Potwierdzone przez Thetę: ${date}`,
  byThetaExplained: "Theta potwierdziła Twoją tożsamość. Możesz dodać też MitID; wtedy na odznace pojawi się MitID.",
  heldHeading: "Czeka na Twoją weryfikację",
  heldJoinsIntro: "Po weryfikacji od razu zostaniesz członkiem tych grup albo zostanie wysłana prośba:",
  heldGroupsIntro: "Te społeczności powstaną, gdy tylko przejdziesz weryfikację:",
  meetingHeading: "Weryfikacja bez MitID",
  withdraw: "Cofnij",
  withdrawJoin: (group: string) => `Cofnij chęć dołączenia do grupy ${group}`,
  withdrawGroup: (name: string) => `Cofnij tworzenie: ${name}`,
  withdrawFailed: "Nie udało się cofnąć. Spróbuj ponownie.",
  joinedGroups: "Jesteś już członkiem grup:",
  requestedGroups: "Twoja prośba została wysłana do:",
  createdGroups: "Twoja społeczność została utworzona:",
  signupTitle: "Potwierdź, że to naprawdę Ty",
  lookAroundFirst: "Najpierw się rozejrzę",
  signupKept: (groups: string) => `Czekają na Ciebie: ${groups}. Po weryfikacji od razu zostaniesz członkiem albo zostanie wysłana Twoja prośba.`,
  recipientReadOnly: (name: string) => `${name} nie ma jeszcze weryfikacji i do tego czasu nie może odpowiedzieć.`,
  launchTitle: "Został jeden krok: potwierdź, że to naprawdę Ty",
  launchBody: (name: string) =>
    `Zapisaliśmy: ${name}. Społeczność powstanie, gdy tylko przejdziesz weryfikację. Z MitID zajmuje to mniej niż minutę.`,
  launchMeeting:
    "Jeśli nie możesz użyć MitID, możemy zweryfikować Cię na krótkim spotkaniu wideo. Twoja społeczność powstanie, gdy tylko Theta Cię zweryfikuje.",
  launchHint: "Zanim społeczność powstanie, potwierdź przez MitID, że to naprawdę Ty.",
  launchCreated: (name: string) => `Weryfikacja zakończona. Utworzono: ${name}.`,
  launchCreating: (name: string) => `Weryfikacja zakończona. Trwa tworzenie: ${name}…`,
  launchSeeGroups: "Zobacz swoje grupy",
  guestSignupHint: "Nie masz jeszcze weryfikacji, więc zapisujesz się jako gość.",
  dmReadOnly: "Aby odpowiedzieć, musisz przejść weryfikację.",
  dmVerify: "Zweryfikuj się",
  confirmWithMitid: "Potwierdź przez MitID, że to naprawdę Ty",
  heldNext: "Po weryfikacji od razu zostaniesz członkiem albo Twoja prośba trafi do administratorów grupy.",
};

export default pl;
