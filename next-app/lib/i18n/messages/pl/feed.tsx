import { plural } from "../../pl";
import type { ReactNode } from "react";

const pl = {
  title: "Aktualności",
  newPosts: (n: number) => plural(n, "nowy post", "nowe posty", "nowych postów"),
  noGroupsHeading: "Nie należysz do żadnej grupy",
  noGroupsIntro: "Znajdź społeczności, które Ci pasują, albo załóż własną. Zacznij od tych kroków:",
  hideWelcome: "Ukryj powitanie",
  editProfile: "Edytuj profil",
  editProfileHint: "Dodaj zdjęcie i napisz coś o sobie",
  exploreGroups: "Odkrywaj grupy",
  exploreGroupsHint: "Znajdź interesujące Cię grupy i dołącz do nich",
  createGroup: "Utwórz grupę",
  createGroupHint: "Załóż nową społeczność, jeśli nie możesz znaleźć tego, czego szukasz",
  signInToSeeWhat: "swoje aktualności",
  loadFailed: "Nie udało się wczytać Twoich aktualności",
  reloadHint: "Spróbuj odświeżyć stronę.",
  emptyHeading: "Nie ma jeszcze postów do pokazania",
  emptyHint: (explore: (text: string) => ReactNode) => (
    <>
      {explore("Odkrywaj grupy")}{" "}
      i znajdź społeczności, które chcesz obserwować.
    </>
  ),
  loadingMore: "Wczytywanie kolejnych postów…",
};

export default pl;
