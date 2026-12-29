import { plural } from "../../pl";

const pl = {
  title: "Często zadawane pytania",
  pageTitle: "Często zadawane pytania",
  description: "Odpowiedzi na większość pytań: kto stoi za Thetą, jak jest finansowana, co robimy z Twoimi danymi i jak z niej korzystać. Odpowiedzi są po duńsku.",
  intro: "Odpowiedzi na większość pytań: kto stoi za Thetą, jak jest finansowana, co robimy z Twoimi danymi i jak z niej korzystać. Odpowiedzi są po duńsku.",
  topics: "Tematy",
  questionCount: (n: number) => plural(n, "pytanie", "pytania", "pytań"),
  empty: "Nie ma jeszcze odpowiedzi.",
  loadFailed: "Nie udało się wczytać odpowiedzi.",
  menu: "Opinie",
  add: "Podziel się opinią",
  edit: "Edytuj",
  topicName: "Temat",
  question: "Pytanie",
  answer: "Odpowiedź",
  answerHint: "Pusta linia zaczyna nowy akapit. Link: [tekst](/strona). Pogrubienie: **tekst**. Strzałka: ->.",
  addTopic: "Dodaj temat",
  addQuestion: "Dodaj pytanie",
  deleteTopic: "Usuń temat",
  deleteQuestion: "Usuń pytanie",
  fillAll: "Przed zapisaniem wypełnij wszystkie pola.",
  saveFailed: "Nie udało się zapisać zmian. Spróbuj ponownie.",
  saved: "Zapisano",
  saveChanges: "Zapisz zmiany",
  sureQuestion: "Na pewno usunąć to pytanie?",
  sureTopic: "Na pewno usunąć ten temat razem ze wszystkimi pytaniami?",
};

export default pl;
