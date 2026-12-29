import type { ReactNode } from "react";
import { defineMessages } from "../core";
import { plural } from "../pl";

/** `/feed`: the home feed's own chrome. The cards are `components/`. */
export default defineMessages({
  da: {
    title: "Feed",
    newPosts: (n: number) => (n === 1 ? "1 nyt opslag" : `${n} nye opslag`),
    noGroupsHeading: "Du er ikke med i nogen grupper",
    noGroupsIntro: "Find de fællesskaber, der passer til dig, eller start dit eget. Kom i gang med disse trin:",
    /** The welcome card's ✕, saying which card it hides (OSO-1339). */
    hideWelcome: "Skjul velkomsten",
    editProfile: "Redigér din profil",
    editProfileHint: "Tilføj et billede og fortæl lidt om dig selv",
    exploreGroups: "Udforsk grupper",
    exploreGroupsHint: "Find og bliv medlem af grupper der interesserer dig",
    createGroup: "Opret en gruppe",
    createGroupHint: "Start et nyt fællesskab, hvis du ikke finder det du søger",
    /** Completes "Log ind for at se …". */
    signInToSeeWhat: "dit feed",
    loadFailed: "Dit feed kunne ikke hentes",
    reloadHint: "Prøv at genindlæse siden.",
    emptyHeading: "Der er ingen opslag at vise endnu",
    emptyHint: (explore: (text: string) => ReactNode): ReactNode => (
      <>
        {explore("Udforsk grupper")}{" "}
        og find fællesskaber at følge med i.
      </>
    ),
    loadingMore: "Indlæser flere opslag...",
  },
  en: {
    title: "Feed",
    newPosts: (n) => (n === 1 ? "1 new post" : `${n} new posts`),
    noGroupsHeading: "You're not in any groups",
    noGroupsIntro: "Find the communities that suit you, or start your own. Get going with these steps:",
    hideWelcome: "Hide the welcome",
    editProfile: "Edit your profile",
    editProfileHint: "Add a picture and tell us a little about yourself",
    exploreGroups: "Explore groups",
    exploreGroupsHint: "Find and join groups that interest you",
    createGroup: "Create a group",
    createGroupHint: "Start a new community if you can't find what you're looking for",
    signInToSeeWhat: "your feed",
    loadFailed: "Your feed couldn't be loaded",
    reloadHint: "Try reloading the page.",
    emptyHeading: "There are no posts to show yet",
    emptyHint: (explore) => (
      <>
        {explore("Explore groups")}{" "}
        and find communities to follow.
      </>
    ),
    loadingMore: "Loading more posts…",
  },
  kl: {
    title: "Saqqaa",
    newPosts: (n) => (n === 1 ? "allagarsiussaq nutaaq 1" : `allagarsiussat nutaat ${n}`),
    noGroupsHeading: "Eqimattanut ilaanngilatit",
    noGroupsIntro: "Peqatigiinnerit ilinnut naleqquttut nassaarikkit, imaluunniit nammineq aallartitsigit. Alloriarnerit ukua atorlugit aallartigit:",
    hideWelcome: "Tikilluaqqusissut isertuuguk",
    editProfile: "Profilit aaqqissoruk",
    editProfileHint: "Asseq ilannguguk imminullu oqaluttuarilaarlutit",
    exploreGroups: "Eqimattat misissukkit",
    exploreGroupsHint: "Eqimattat soqutigisatit nassaarikkit ilaasortanngorfigalugillu",
    createGroup: "Eqimattanik pilersitsigit",
    createGroupHint: "Ujakkat nassaarinngikkukku peqatigiinnermik nutaamik aallartitsigit",
    signInToSeeWhat: "Saqqa",
    loadFailed: "Saqqaa aaneqarsinnaangilaq",
    reloadHint: "Qupperneq nutarteqqillugu misiliguk.",
    emptyHeading: "Suli allagarsiussaqanngilaq",
    emptyHint: (explore) => (
      <>
        {explore("Eqimattat misissukkit")}{" "}
        peqatigiinnerillu malinnaaffigisassatit nassaarikkit.
      </>
    ),
    loadingMore: "Allagarsiussat suli aaneqarput...",
  },
  pl: {
    title: "Aktualności",
    newPosts: (n) => plural(n, "nowy post", "nowe posty", "nowych postów"),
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
    emptyHint: (explore) => (
      <>
        {explore("Odkrywaj grupy")}{" "}
        i znajdź społeczności, które chcesz obserwować.
      </>
    ),
    loadingMore: "Wczytywanie kolejnych postów…",
  },
});
