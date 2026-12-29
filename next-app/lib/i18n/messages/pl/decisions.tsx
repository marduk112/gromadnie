import type { ReactNode } from "react";

type Removal = "hidden" | "deleted" | null;

const pl = {
  title: "Decyzja",
  heading: (isComment: boolean, removal: Removal) => {
    const subject = isComment ? "Twój komentarz" : "Twój post";
    return removal === "hidden"
      ? `${subject} został ukryty`
      : removal === "deleted"
        ? `${subject} został usunięty`
        : `${subject} został usunięty przez moderatora`;
  },
  notFound: "Nie znaleziono decyzji",
  notFoundHint: "Ta wiadomość już nie istnieje albo nie jest Twoja.",
  backToNotifications: "Powiadomienia",
  loadingDecision: "Wczytywanie decyzji...",
  inGroup: (group: ReactNode) => <>W grupie {group}</>,
  removedContent: "Usunięta treść",
  reason: "Powód",
  rule: (position: number, title: string) => `Zasada ${position} — ${title}`,
  noRule: "Moderator nie wskazał konkretnej zasady.",
  moderatorNote: (note: string) => `Notatka moderatora: ${note}`,
  seeRules: "Zobacz zasady grupy",
  rephrase: (isComment: boolean) =>
    isComment
      ? "Jeśli możesz przeformułować komentarz tak, aby był zgodny z zasadami grupy, napisz go ponownie."
      : "Jeśli możesz przeformułować post tak, aby był zgodny z zasadami grupy, opublikuj go ponownie.",
  seeInThread: (isComment: boolean) => `Zobacz ${isComment ? "komentarz" : "post"} w wątku`,
  gone: (isComment: boolean, deleted: boolean) =>
    `${isComment ? "Komentarz" : "Post"} ${deleted ? "został usunięty i nie można go już zobaczyć." : "nie może już być otwarty."}`,
  thetaHeading: (isComment: boolean, deleted: boolean) => `Theta: ${isComment ? "Twój komentarz" : "Twój post"} został ${deleted ? "usunięty" : "ukryty"}`,
  thetaReason: "Usunięte przez zespół Thety.",
  thetaNote: (note: string) => `Notatka od Thety: ${note}`,
  thetaWayForward: "Jeśli to pomyłka, odpowiedz na e-mail od Thety. Nigdy nie ujawniamy, kto zgłosił treść.",
};

export default pl;
