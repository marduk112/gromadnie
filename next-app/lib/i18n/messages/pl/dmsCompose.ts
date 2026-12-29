import { joinList } from "../../../joinList";
import type { SearchFailure } from "../../../hooks/useRecipientSearch";

const pl = {
  title: "Nowa wiadomość",
  heading: "Nowa wiadomość",
  to: "Do",
  pickRecipient: "Wybierz co najmniej jednego odbiorcę",
  sendFailed: "Nie udało się wysłać wiadomości. Spróbuj ponownie.",

  alreadyHaveConversation: "Masz już taką rozmowę",
  goToConversation: "Przejdź do rozmowy",
  returnToConversation: "Wróć do rozmowy",
  rejoinFailed: "Nie udało się wrócić do rozmowy. Spróbuj ponownie.",

  cantWriteTo: (name: string) => `Nie możesz napisać do: ${name}`,
  noSharedGroup: "Wiadomości można wymieniać tylko z osobami, z którymi masz co najmniej jedną wspólną grupę, a tutaj takiej nie ma.",

  requestNotice: (name: string) => `Twoja pierwsza wiadomość to prośba. Zanim będzie można pisać dalej, ${name} musi się zgodzić.`,
  attachLater: "Zdjęcia i pliki można załączać po zaakceptowaniu rozmowy.",
  groupRequestNotice: (names: string[]) =>
    `${joinList(names, "i")} ${names.length === 1 ? "dostanie" : "dostaną"} tę wiadomość jako prośbę, ponieważ nie było jeszcze między Wami korespondencji.`,

  searchPlaceholder: "Szukaj osoby…",
  removePerson: (name: string) => `Usuń: ${name}`,
  addPeople: "Dodaj uczestników",
  tooMany: "W rozmowie może być najwyżej 100 uczestników",
  suggestions: "Propozycje",
  noneFound: "Nie znaleziono osób",
  sharedGroups: (names: string[]) => `Wspólne: ${names.join(", ")}`,
  searchFailed: (why: SearchFailure) =>
    ({
      offline: "Brak połączenia z internetem",
      theta: "Przepraszamy, coś poszło nie tak po stronie Theta. Spróbuj ponownie później.",
      noAccess: "Nie masz już dostępu do tej grupy.",
      signedOut: "Nastąpiło wylogowanie z Theta",
    })[why],
  typeMore: "Znaleźliśmy o wiele za dużo wyników. Wpisz trochę więcej z imienia lub nazwiska, aby je zawęzić",

  groupMembers: (group: string) => `Członkowie grupy ${group}`,
  selectAll: "Zaznacz wszystkich",
  membersOnlyUnavailable: "Ten post widzą tylko członkowie grupy, a nie możemy ich teraz znaleźć. Spróbuj ponownie później.",
  shareRefused: "Tego linku nie można stąd udostępnić.",

  postParticipants: (leftOut: number) =>
    leftOut > 0
      ? `Autor posta i wszyscy komentujący — pierwszych 99 osób. Poza limitem: ${leftOut}, bo w rozmowie może być najwyżej 100 uczestników.`
      : "Autor posta i wszyscy komentujący.",
};

export default pl;
