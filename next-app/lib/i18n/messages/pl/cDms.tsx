import { plural } from "../../pl";
import type { ReactNode } from "react";

const pl = {
  statusPending: "Oczekujące",
  statusHandled: "Obsłużone",
  statusDismissed: "Oddalone",
  statusAll: "Wszystkie",
  noteHandled: "Opcjonalna notatka o podjętych działaniach",
  noteDismissed: "Opcjonalna notatka o powodzie oddalenia zgłoszenia",
  noteInternal: "Notatka wewnętrzna: widzą ją tylko osoby, które obsługują tutaj zgłoszenia. Nie jest do nikogo wysyłana.",
  updateFailed: "Nie udało się zaktualizować zgłoszenia. Spróbuj ponownie.",
  loadingDots: "Wczytywanie...",
  loadFailed: "Nie udało się wczytać zgłoszeń. Spróbuj ponownie.",
  noReportsYet: "Nie ma jeszcze zgłoszeń spamu",
  reported: (reporter: string, reported: string) => `Zgłaszający: ${reporter} · zgłoszona osoba: ${reported}`,
  reportedAt: (when: ReactNode) => <>Zgłoszono {when}</>,
  onlyTheirMessages: (name: string) => `Widzisz tylko wiadomości od: ${name}. Reszta rozmowy jest prywatna.`,
  handledBy: (name: string, when: ReactNode) => (
    <>
      Obsługa: {name}
      {when && <> {when}</>}
    </>
  ),
  markHandled: "Oznacz jako obsłużone",
  dismissReport: "Oddal zgłoszenie",
  markHandledOf: (name: string) => `Oznacz jako obsłużone zgłoszenie (dotyczy: ${name})`,
  dismissReportOf: (name: string) => `Oddal zgłoszenie (dotyczy: ${name})`,
  markHandledBy: (name: string) => `Oznacz jako obsłużone zgłoszenie (zgłaszający: ${name})`,
  dismissReportBy: (name: string) => `Oddal zgłoszenie (zgłaszający: ${name})`,
  seeMember: "Zobacz profil",
  loading: "Wczytywanie…",
  loadMore: "Wczytaj więcej",

  unreadMessages: "Nieprzeczytane wiadomości",
  unreadConversations: (n: number) => plural(n, "nieprzeczytana rozmowa", "nieprzeczytane rozmowy", "nieprzeczytanych rozmów"),
};

export default pl;
