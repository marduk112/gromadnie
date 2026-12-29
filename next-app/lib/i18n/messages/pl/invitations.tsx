import type { ReactNode } from "react";

const pl = {
  title: "Zaproszenie",
  inviteUsedHeading: "Zaproszenie zostało już wykorzystane",
  invalidInviteHeading: "Nieprawidłowe zaproszenie",
  inviteUsed: "To zaproszenie zostało już wykorzystane.",
  inviteInvalid: "To zaproszenie jest nieprawidłowe.",
  welcome: "Witaj!",
  nowMember: (group: ReactNode) => <>Jesteś już członkiem grupy {group}.</>,
  declinedHeading: "Zaproszenie odrzucone",
  declined: (group: string) => `Odrzucono zaproszenie do grupy ${group}.`,
  invitedHeading: "Masz zaproszenie!",
  invitedToGroup: (group: ReactNode) => (
    <>
      Masz zaproszenie do grupy {group}.
      Czy chcesz je przyjąć?
    </>
  ),
  accept: "Przyjmij",
  decline: "Odrzuć",
  youAreInvitedTo: "Masz zaproszenie do grupy",
  invitedBy: "Zaproszenie od",
  signInToTheta: "Zaloguj się do Thety",
  newToTheta: "Nie masz jeszcze konta w Theta? Załóż konto",
  acceptInvitation: "Przyjmij zaproszenie",
  noThanks: "Nie, dziękuję",
  mitidRequiredTitle: "Grupa wymaga weryfikacji",
  mitidRequiredBody: "Potwierdź za pomocą MitID, że to naprawdę Ty",
  invitedTo: (group: string) => `Zaproszenie do grupy ${group}`,
  ogDescription: "Otwórz link, aby dołączyć.",
  joinTitle: (group: string) => `Dołącz do grupy ${group}`,
  invitingYou: (name: string) => `${name} zaprasza Cię`,
  invalidLinkHeading: "Nieprawidłowy link",
  invalidLink: "Ten link już nie działa. Poproś o nowy osobę, która go wysłała.",
  linkGone: "Ten link już nie działa.",
  emailSent: (email: ReactNode, group: string) => (
    <>
      Wysłaliśmy e-mail na adres {email}.
      Otwórz link z wiadomości, aby ustawić hasło i wejść do grupy {group}.
    </>
  ),
  hadAccount: "Jeśli masz już konto, w wiadomości znajdziesz informację, jak dołączyć za jego pomocą.",
  alreadyMember: (group: string) => `Jesteś już członkiem grupy ${group}`,
  nothingMore: "Nic więcej nie musisz robić.",
  goToGroup: "Przejdź do grupy",
  visitGroupFirst: "Najpierw zajrzyj do grupy",
  joinGroup: (group: string) => `Dołącz do grupy ${group}`,
  signedInAs: (name: ReactNode) => <>Zalogowano jako {name}.</>,
  noAccess: "Nie masz dostępu do tej grupy.",
  createAccountToJoin: "Załóż konto, aby dołączyć.",
  checkFields: "Sprawdź pola i spróbuj ponownie.",
  passwordByEmail: "Wyślemy Ci e-mail, w którym ustawisz hasło.",
  invitedToTheta: (name: string) => `${name} zaprasza Cię do Thety`,
  personalOgDescription: "Otwórz link, aby dołączyć do Thety.",
  recommends: (name: string) => `${name} poleca te grupy`,
  alreadyOnTheta: "Masz już konto w Theta.",
  goToFeed: "Przejdź na stronę główną",
  getTheApp: "Pobierz aplikację",
  getTheAppIntro: "Theta to także aplikacja na iPhone'a i Androida.",
  appStore: "App Store",
  googlePlay: "Google Play",
  join: "Dołącz",
  apply: "Poproś o dołączenie",
  applyTo: (group: string) => `Poproś o dołączenie do grupy ${group}`,
  member: "Członek",
  requestSent: "Prośba wysłana",
  joinedGroup: (group: string) => `Jesteś już członkiem grupy ${group}`,
  requestSentTo: (group: string) => `Wysłano prośbę do grupy ${group}`,
  actionFailed: "Nie udało się. Spróbuj ponownie.",
};

export default pl;
