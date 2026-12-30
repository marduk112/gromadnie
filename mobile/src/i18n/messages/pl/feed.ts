import { plural } from "../../pl";

const pl = {
  loadingFeed: "Wczytywanie aktualności",
  feedFailed: "Nie udało się wczytać Twoich aktualności",
  emptyTitle: "Nie ma jeszcze postów do pokazania",
  emptyText: "Odkrywaj grupy i znajdź społeczności, które chcesz obserwować.",
  explore: "Odkrywaj grupy",
  toTop: "Theta, wróć na górę aktualności",
  loadingMore: "Wczytywanie kolejnych postów…",
  moreFailed: "Nie udało się wczytać kolejnych postów. Dotknij, aby spróbować ponownie.",
  newPosts: (n: number) => plural(n, "nowy post", "nowe posty", "nowych postów"),
  discussion: "Dyskusja",
  loadingEvent: "Wczytywanie wydarzenia",
  eventNotFound: "Nie znaleziono wydarzenia.",
  eventLoadFailed: "Nie udało się wczytać wydarzenia.",
  eventWhen: (date: string, time: string) => `${date} o ${time}`,
  opensEvent: "Otwiera wydarzenie",
  writeComment: "Napisz komentarz...",
  discussionFailed: "Nie udało się wczytać dyskusji.",
  noCommentsYet: "Nie ma jeszcze komentarzy. Napisz pierwszy!",
  noEventPostsYet: "Nie ma jeszcze postów. Napisz pierwszy!",
  talkIsForParticipants: "Dyskusja jest dla członków grupy i uczestników.",
  sendEventPost: "Wyślij post",
  eventPostFailed: "Nie udało się wysłać posta. Spróbuj ponownie.",
};

export default pl;
