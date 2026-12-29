import { plural } from "../../pl";
import type { ReactNode } from "react";

const pl = {
  loadingDots: "Wczytywanie...",
  noPendingRequests: "Brak oczekujących próśb",
  requested: (when: ReactNode) => <>Prośba wysłana {when}</>,
  viaEventSignup: (event: ReactNode) => <>przez zapis na wydarzenie: {event}</>,
  approve: "Zatwierdź",
  reject: "Odrzuć",
  ban: "Zablokuj",
  banReason: "Blokada z listy oczekujących",
  requestsHeading: (count: number) => `Prośby o dołączenie (${count})`,
  seeAllRequests: "Zobacz wszystkie prośby",
  approveName: (name: string) => `Zatwierdź: ${name}`,
  rejectName: (name: string) => `Odrzuć: ${name}`,
  banName: (name: string) => `Zablokuj: ${name}`,
  approvedName: (name: string) => `Zatwierdzono: ${name}`,
  rejectedName: (name: string) => `Odrzucono: ${name}`,
  bannedName: (name: string) => `Zablokowano: ${name}`,
  approveFailed: "Nie udało się zatwierdzić prośby. Spróbuj ponownie.",
  rejectFailed: "Nie udało się odrzucić prośby. Spróbuj ponownie.",
  banFailed: "Nie udało się zablokować tej osoby. Spróbuj ponownie.",
  alreadyAnswered: "Ta prośba została już rozpatrzona lub wycofana.",
  approveAll: "Zatwierdź wszystkie",
  approveAllAsk: (count: number) => `Zatwierdzić ${plural(count, "prośbę", "prośby", "próśb")}?`,
  approveAllYes: (count: number) => `Zatwierdź ${count}`,
  approveAllNo: "Anuluj",
  approvedAll: (count: number) =>
    `Zatwierdzono ${plural(count, "prośbę", "prośby", "próśb")}`,
  approveAllFailed: (count: number) =>
    `Nie udało się zatwierdzić ${plural(count, "prośby", "próśb", "próśb")}. Spróbuj ponownie.`,
};

export default pl;
