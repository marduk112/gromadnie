import { plural } from "../../pl";

const pl = {
  title: "Zapisane",
  save: "Zapisz post",
  saveComment: "Zapisz komentarz",
  unsave: "Usuń z zapisanych",
  saved: "Zapisano",
  removed: "Usunięto z zapisanych",
  failed: "Nie udało się zapisać posta. Spróbuj ponownie.",
  removeFailed: "Nie udało się usunąć posta z zapisanych. Spróbuj ponownie.",
  commentFailed: "Nie udało się zapisać komentarza. Spróbuj ponownie.",
  commentRemoveFailed: "Nie udało się usunąć komentarza z zapisanych. Spróbuj ponownie.",
  empty: "Nie masz jeszcze zapisanych treści. Wybierz ⋮ przy poście lub komentarzu, a potem „Zapisz post” lub „Zapisz komentarz”.",
  search: "Szukaj w zapisanych",
  noMatches: (q: string) => `Brak zapisanych postów i komentarzy pasujących do „${q}”`,
  found: (n: number, more: boolean) =>
    more
      ? `Znaleziono ponad ${plural(n, "wynik", "wyniki", "wyników")}`
      : `Znaleziono ${plural(n, "wynik", "wyniki", "wyników")}`,
  commentOnAPost: "Komentarz do posta",
  commentBy: (name: string) => `Komentarz, autor: ${name}`,
};

export default pl;
