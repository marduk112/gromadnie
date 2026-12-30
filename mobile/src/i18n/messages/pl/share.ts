import { plural } from "../../pl";

const pl = {
  title: "Udostępnij w Thecie",
  where: "Gdzie chcesz udostępnić?",
  conversations: "Rozmowy",
  groups: "Grupy",
  sharedCount: (pictures: number, videos: number) =>
    [pictures ? plural(pictures, "zdjęcie", "zdjęcia", "zdjęć") : "", videos ? plural(videos, "film", "filmy", "filmów") : ""].filter(Boolean).join(" i "),
  video: "Film",
  nowhere: "Nie masz jeszcze rozmów ani grup, w których można coś udostępnić.",
  loading: "Wczytywanie Twoich rozmów i grup",
  loadFailed: "Nie udało się wczytać Twoich rozmów i grup.",
  toConversation: (name: string) => `Wyślij w rozmowie z: ${name}`,
  toGroup: (name: string) => `Utwórz post w grupie ${name}`,
};

export default pl;
