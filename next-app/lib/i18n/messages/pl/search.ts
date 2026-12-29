import { plural } from "../../pl";

const pl = {
  title: "Szukaj",
  fieldLabel: "Szukaj grup, postów, wydarzeń i osób",
  loadingMore: "Wczytywanie…",
  searching: "Wyszukiwanie…",
  failed: "Coś poszło nie tak i nie wiemy dlaczego. Przepraszamy.",
  showMoreResults: "Pokaż więcej wyników",
  noResults: (query: string) => `Brak wyników dla „${query}”`,
  resultCount: (n: number) => plural(n, "wynik", "wyniki", "wyników"),
  filterLabel: "Pokaż",
  filterAll: "Wszystko",
  filterGroups: "Grupy",
  filterPosts: "Posty",
  filterEvents: "Wydarzenia",
  scopedTo: (group: string) => `Szukaj w grupie ${group}`,
  removeScope: (group: string) => `Nie ograniczaj wyszukiwania do grupy ${group}`,
  scopedPlaceholder: "Szukaj postów i wydarzeń…",
};

export default pl;
