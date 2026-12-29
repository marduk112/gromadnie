import { plural, pluralWord } from "../../lib/pl.ts";

const pl = {
  followPublicOnly: "Obserwować można tylko grupy publiczne.",
  followMember: "Należysz do tej grupy i już dostajesz z niej wszystko.",
  groupReportDuplicate: "Ta grupa ma już Twoje zgłoszenie. Zespół Theta się nim zajmuje.",
  memberToPost: "Aby napisać post, musisz należeć do grupy.",
  groupNotFound: "Nie znaleziono grupy.",
  onlyParentAdminsCreateSubgroups:
    "Podgrupy mogą tworzyć tylko administratorzy grupy nadrzędnej.",
  peoplePerDay: (n: number) =>
    `Dzienny limit wyświetlonych osób (${n}) jest wyczerpany. Spróbuj ponownie jutro.`,
  listedGroupsPerDay: (n: number) =>
    `Dziennie możesz utworzyć maksymalnie ${plural(n, "grupę publiczną lub prywatną", "grupy publiczne lub prywatne", "grup publicznych lub prywatnych")}. Spróbuj ponownie później.`,
  hiddenGroupsPerDay: (n: number) =>
    `Dziennie możesz utworzyć maksymalnie ${plural(n, "grupę ukrytą", "grupy ukryte", "grup ukrytych")}. Spróbuj ponownie później.`,
  onlyAdminsChangeSettings: "Ustawienia mogą zmieniać tylko administratorzy grupy.",
  onlyAdminsDelete: "Grupę mogą usunąć tylko jej administratorzy.",
  deleteSubgroupsFirst: "Zanim usuniesz grupę, usuń lub przenieś jej podgrupy.",
  unknownGroup: "Nieznana grupa.",
  pinOutsideDenmark: "Pinezka musi być w Danii.",
  latLngTogether: "lat i lng trzeba podać razem",
  locationFormat: "musi mieć format land|region|kommune|postnummer:<code>",

  onlyAdminsBroadcast: "Komunikaty mogą wysyłać tylko administratorzy grupy.",
  onlyParentGroupsBroadcast: "Komunikaty może wysyłać tylko grupa na szczycie struktury.",
  audienceTopLevel: "Tylko podgrupa może wybrać, dla kogo jest.",
  ancestorOrParent: "Użyj ancestor albo parent, nie obu naraz.",
  notParentMemberFlip: (parent: string) =>
    `Grupa nadrzędna: ${parent}. Nie należysz do niej, więc nie możesz ograniczyć tej grupy tylko do jej członków.`,
  moveNeedsBothAdmin: "Musisz mieć uprawnienia administratora w obu grupach.",
  theParentGroup: "bez nazwy",
  detachNeedsPrivacy: "Wybierz, czy grupa ma być publiczna, prywatna czy ukryta.",
  personalLinkMembersOnly: "Podgrup tylko dla członków nie można polecać w linku osobistym.",
  chooseSubgroup: "Wybierz co najmniej jedną podgrupę.",
  notSubgroups: "Żadna z wybranych grup nie jest podgrupą tej grupy.",

  onlyAdminsCreateBot: "Bota mogą utworzyć tylko administratorzy grupy.",
  onlyAdminsEditBot: "Bota mogą edytować tylko administratorzy grupy.",
  onlyAdminsChangeBot: "Bota mogą zmieniać tylko administratorzy grupy.",

  onlyAdminsEditRules: "Zasady mogą edytować tylko administratorzy grupy.",
  tooManyRules: (max: number) => `Grupa może mieć maksymalnie ${plural(max, "zasadę", "zasady", "zasad")}.`,

  bannedFromGroup: "Masz zakaz udziału w tej grupie.",
  reviewAccountStaysInItsGroups: "Tego konta testowego można używać tylko w jego grupach testowych.",
  memberSuspended: (until: string) =>
    `Masz zawieszone publikowanie w tej grupie do ${until}.`,
  rejoinAfterSuspension: (until: string) =>
    `Możesz dołączyć ponownie po zakończeniu zawieszenia: ${until}.`,
  cannotSuspendStaff: "Przed zawieszeniem odbierz rolę moderatora lub administratora.",
  suspendOnlyActive: "Zawiesić można tylko aktywnych członków.",
  cannotPromoteSuspended:
    "Zawieszonemu członkowi nie można nadać nowej roli, dopóki trwa zawieszenie.",
  notSuspended: "Ten członek nie jest zawieszony.",
  onlyModeratorsFlagNotifications:
    "Powiadomienia o zgłoszeniach mogą włączyć tylko moderatorzy grupy.",
  cannotBanSelf: "Nie możesz zablokować siebie.",
  cannotExpelSelf: "Nie możesz usunąć siebie.",
  cannotChangeMembership: "Nie masz uprawnień do zmiany tego członkostwa.",
  answerQuestion: "To pytanie wymaga odpowiedzi.",
  answerAllQuestions: "Wszystkie pytania wymagają odpowiedzi.",

  noRightToInvite: "Nie możesz zapraszać osób do tej grupy.",
  userExpelled: "Ta osoba została usunięta z grupy. Ponownie może ją zaprosić tylko administrator.",
  tooManyInvitations: (max: number) =>
    `Możesz wysłać maksymalnie ${plural(max, "zaproszenie", "zaproszenia", "zaproszeń")} na godzinę. Ten limit sprawia, że nikt nie może używać Theta do rozsyłania spamu. Spróbuj ponownie za godzinę.`,
  emailOrPerson: "Podaj adres e-mail albo osobę.",
  userBanned: "Ta osoba ma zakaz udziału w grupie.",
  userAlreadyMember: "Ta osoba już należy do grupy.",
  userAlreadyInvited: "Zaproszenie do tej osoby zostało już wysłane.",
  emailAlreadyInvited: "Zaproszenie na ten adres e-mail zostało już wysłane.",
  invalidInviteeEmail: (email: string) => `Nieprawidłowy adres e-mail: ${email}`,
  enterYourEmail: "Wpisz swój adres e-mail.",
  groupCreationLinkInvalid: "Link został już użyty lub wygasł. Wypełnij formularz ponownie, aby utworzyć grupę.",
  groupCreationCodeInvalid: "Kod jest błędny lub wygasł. Sprawdź go albo poproś o nowy.",
  invitationJustSent: "Zaproszenie zostało przed chwilą wysłane. Spróbuj ponownie za moment.",
  invitationForOtherEmail: "Zaproszenie zostało wysłane na inny adres e-mail.",
  invitationUsed: "Zaproszenie zostało już wykorzystane.",
  onlyAdminsGroupChat: "Czat grupy mogą włączyć tylko jej administratorzy.",
  onlyAdminsDeleteGroupChat: "Czat grupy mogą usunąć tylko jej administratorzy.",
  groupChatInCall: "Na czacie grupy trwa teraz połączenie. Czat można usunąć po jego zakończeniu.",
  cannotInvite: "Nie możesz teraz zapraszać nowych osób do Theta.",
  recommendOwnGroupsOnly: "Polecać możesz tylko grupy, do których należysz.",
  descriptionTooLong: (n: number) =>
    `Opis może mieć maksymalnie ${n.toLocaleString("pl-PL")} ${pluralWord(n, "znak", "znaki", "znaków")}.`,
  sidebarCardTitleRequired: "Każda karta musi mieć tytuł.",
  sidebarCardBodyRequired: "Każda karta musi mieć treść.",
  sidebarCardGroupsRequired: "Wybierz dla karty co najmniej jedną grupę.",
};

export default pl;
