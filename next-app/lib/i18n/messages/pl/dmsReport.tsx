import type { ReactNode } from "react";

const pl = {
  title: "Zgłoś",
  sendFailed: "Nie udało się wysłać zgłoszenia. Spróbuj ponownie.",
  fetching: "Wczytywanie…",
  gone: "Ta rozmowa lub osoba już nie istnieje, więc nie ma czego zgłaszać.",
  prepareFailed: "Nie udało się przygotować zgłoszenia. Spróbuj ponownie.",
  alreadyReported: (name: string | null) =>
    `Zgłoszono ✓. Masz już zgłoszenie w tej rozmowie. Dotyczy: ${name ?? "ta osoba"}.`,
  aboutToReport: (name: ReactNode) => <>Zamierzasz zgłosić: {name}.</>,
  thePerson: "ta osoba",
  sendTo: "Wyślij zgłoszenie do administratorów grupy",
  chooseGroup: "Wybierz grupę",
  sendToStaff: "Zgłoszenie trafi do Thety",
  staffNote: "Nie macie wspólnych grup, więc zgłoszeniem zajmie się zespół Thety zamiast administratorów grupy.",
  reason: "Powód",
  reasonPlaceholder: "Powód (opcjonalnie)...",
  blockAndHide: "Zablokuj nadawcę i ukryj rozmowę",
  adminsSee: (name: string | null) =>
    `Administratorzy grupy widzą tylko wiadomości, które ${name ?? "ta osoba"} wysyła do Ciebie. Reszta rozmowy pozostaje prywatna.`,
  sending: "Wysyłanie...",
  send: "Wyślij zgłoszenie",
  nothingToReport: (name: string | null) => `${name ?? "Ta osoba"}: brak wiadomości do Ciebie, więc nie ma czego zgłaszać.`,
  staffSee: (name: string | null) =>
    `Theta widzi tylko wiadomości, które ${name ?? "ta osoba"} wysyła do Ciebie. Reszta rozmowy pozostaje prywatna.`,
};

export default pl;
