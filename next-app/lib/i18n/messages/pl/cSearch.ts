import { plural } from "../../pl";

const pl = {
  private: "Prywatna",
  inGroup: (group: string) => `w grupie ${group}`,
  postInGroup: (group: string) => `Post w grupie ${group}`,
  commentInGroup: (group: string) => `Komentarz w grupie ${group}`,
  commentOn: (post: string) => `Komentarz do „${post}”`,
  group: "Grupa",
  event: "Wydarzenie",
  anonymous: "Anonim",
  people: "Osoby",
  person: "Osoba",
  sharedGroups: (n: number) => plural(n, "wspólna grupa", "wspólne grupy", "wspólnych grup"),
  peopleMinLength: "Wpisz co najmniej 2 litery, aby wyszukać osoby",
  peopleTypeMore: "Pokazujemy najwyżej 20 osób. Wpisz więcej liter, aby znaleźć właściwą.",
};

export default pl;
