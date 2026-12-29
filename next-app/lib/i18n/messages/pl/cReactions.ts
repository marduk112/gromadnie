import { plural } from "../../pl";

const pl = {
  addReaction: "Dodaj reakcję",
  reactionChip: (emoji: string, n: number) => `${emoji} ${n}`,
  whoReacted: (emoji: string) => `Kto zareagował: ${emoji}`,
  noNames: "Nie ma imion do pokazania.",
  you: "Ty",
  yours: "Twoja reakcja",
  removeYours: "Usuń swoją reakcję",
  addYours: "Dodaj",
  unknownName: "Nieznana osoba",
  reactions: "Reakcje",
  reactionCount: (n: number) => plural(n, "reakcja", "reakcje", "reakcji"),
  pillTip: (touch: boolean) => `${touch ? "Stuknij dwukrotnie" : "Kliknij dwukrotnie"} reakcję, aby od razu dodać lub usunąć swoją.`,
  pillTipOk: "OK",
  showMoreReactions: (n: number) => `Pokaż jeszcze ${plural(n, "reakcję", "reakcje", "reakcji")}`,
};

export default pl;
