import { plural } from "../../pl";

const pl = {
  title: "Szukaj",
  pill: "Szukaj w Theta",
  pillHint: "Otwiera wyszukiwanie",
  recent: "Ostatnie wyszukiwania",
  removeRecent: (term: string) => `Usuń „${term}” z ostatnich wyszukiwań`,
  explore: "Odkrywaj grupy",
  filterAll: "Wszystko",
  filterGroups: "Grupy",
  filterPosts: "Posty",
  filterEvents: "Wydarzenia",
  group: "Grupa",
  event: "Wydarzenie",
  private: "Prywatna",
  anonymous: "Anonim",
  inGroup: (group: string) => `w grupie ${group}`,
  postInGroup: (group: string) => `Post w grupie ${group}`,
  searching: "Wyszukiwanie…",
  failed: "Coś poszło nie tak i nie wiemy dlaczego. Przepraszamy.",
  resultsFor: (term: string) => `Wyniki dla „${term}”`,
  noResults: (query: string) => `Brak wyników dla „${query}”`,
  results: (n: number) => plural(n, "wynik", "wyniki", "wyników"),
  showMore: "Pokaż więcej wyników",
  showResults: "Pokaż wyniki",
  scopedTo: (group: string) => `Szukaj w grupie ${group}`,
  removeScope: (group: string) => `Nie ograniczaj wyszukiwania do grupy ${group}`,
  searchGroup: "Szukaj w grupie",
};

export default pl;
