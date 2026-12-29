import { plural } from "../../lib/pl.ts";

const pl = {
  managedOnNews: "Posty w Nowościach od Theta usuwa się na stronie Nowości od Theta.",
  commentsClosed: "Komentarze pod tym postem są wyłączone.",
  noComments: "Nowości od Theta nie można komentować.",
  noReactions: "Na nowości od Theta nie można reagować.",
  headlineMissing: "Wpisz nagłówek.",
  headlineTooLong: (max: number) => `Nagłówek może mieć maksymalnie ${plural(max, "znak", "znaki", "znaków")}.`,
  alreadyPublished: "Post jest już opublikowany, więc nie można zmienić jego terminu.",
  noTitle: "Nowość od Theta ma nagłówek zamiast tytułu.",
  noPoll: "Nowość od Theta nie może mieć ankiety.",
  fieldNotOnNews: "Nowość od Theta nie ma takiego pola.",
  siteName: "Nowości od Theta",
};

export default pl;
