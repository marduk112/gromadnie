import { defineMessages } from "../lib/i18n.ts";
import { plural } from "../lib/pl.ts";

/** "Nyheder fra Theta" (OSO-2326): the refusals its routes give. */
const da = {
  /** DELETE /posts/{id} on a Nyt post: it has its own address. */
  managedOnNews: "Opslag i Nyheder fra Theta slettes på siden Nyheder fra Theta.",
  commentsClosed: "Der er lukket for kommentarer på dette opslag.",
  noComments: "Man kan ikke kommentere en nyhed fra Theta.",
  noReactions: "Man kan ikke reagere på en nyhed fra Theta.",
  headlineMissing: "Skriv en overskrift.",
  headlineTooLong: (max: number) => `Overskriften må højst være ${max} tegn.`,
  alreadyPublished: "Opslaget er udgivet, så tidspunktet kan ikke ændres.",
  noTitle: "En nyhed fra Theta har en overskrift i stedet for en titel.",
  noPoll: "En nyhed fra Theta kan ikke have en afstemning.",
  fieldNotOnNews: "Feltet findes ikke på en nyhed fra Theta.",
  /** An article's link card names where it comes from. */
  siteName: "Nyheder fra Theta",
};

export default defineMessages({
  da,
  en: {
    managedOnNews: "Posts in News from Theta are deleted on the News from Theta page.",
    commentsClosed: "Comments are closed on this post.",
    noComments: "News from Theta can't be commented on.",
    noReactions: "News from Theta can't be reacted to.",
    headlineMissing: "Write a headline.",
    headlineTooLong: (max: number) => `The headline can be at most ${max} characters.`,
    alreadyPublished: "The post is published, so its time can't be changed.",
    noTitle: "News from Theta has a headline instead of a title.",
    noPoll: "News from Theta can't have a poll.",
    fieldNotOnNews: "This field doesn't exist on news from Theta.",
    siteName: "News from Theta",
  },
  kl: da,
  klPending: [
    "siteName",
    "managedOnNews",
    "commentsClosed",
    "noComments",
    "noReactions",
    "headlineMissing",
    "headlineTooLong",
    "alreadyPublished",
    "noTitle",
    "noPoll",
    "fieldNotOnNews",
  ],
  pl: {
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
  },
});
