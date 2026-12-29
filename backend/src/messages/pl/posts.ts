import { pluralWord, plural } from "../../lib/pl.ts";

const pl = {
  eventCardReadOnly: "Ta karta pokazuje wydarzenie. Pisz w dyskusji samego wydarzenia.",
  onlyAuthorEdits: "Ten post może edytować tylko jego autor.",
  postEmpty: "Post jest pusty.",
  bodyTooLong: (n: number) =>
    `Tekst może mieć maksymalnie ${n.toLocaleString("pl-PL")} ${pluralWord(n, "znak", "znaki", "znaków")}.`,
  reactionLimit: "Nie ma miejsca na więcej różnych reakcji. Nadal możesz stuknąć te, które już są.",
  pollHasVotes: "Ankiety nie można zmienić, gdy ktoś już zagłosował.",
  cannotDeletePost: "Nie możesz usunąć tego posta.",
  onlyModeratorsHide: "Posty mogą ukrywać tylko moderatorzy grupy.",
  alreadyHidden: "Post jest już ukryty.",
  notHidden: "Post nie jest ukryty.",
  onlyAdminsPin: "Posty mogą przypinać tylko administratorzy grupy.",
  alreadyPinned: "Post jest już przypięty.",
  notPinned: "Post nie jest przypięty.",
  cannotPinHidden: "Ukrytego posta nie można przypiąć.",
  onlyAuthorPublic: "Tylko autor posta może zmienić, czy jest publiczny, czy prywatny.",
  publicGroupPost: "Posty w grupie publicznej i tak widzą wszyscy.",
  publicPostsOff: "Ta grupa nie dopuszcza publicznych postów.",
  alreadyPublic: "Post jest już publiczny.",
  alreadyInChat: "Post jest już udostępniony na czacie grupy.",
  notSharable: "Posta, który czeka na zatwierdzenie lub nie jest jeszcze opublikowany, nie można udostępnić na czacie grupy.",
  notInGroupChat: "Post na czacie grupy może udostępnić tylko osoba, która do niego należy.",
  notPublic: "Ten post nie jest publiczny.",
  memberToComment: "Aby komentować, musisz należeć do grupy.",
  pollOnComment: "Ankieta może być w poście, nie w komentarzu.",
  fieldNotOnComment: "Komentarz nie ma takiego pola.",
  commentHasNoTitle: "Komentarz nie ma tytułu.",
  memberToReact: "Aby reagować, musisz należeć do grupy.",
  emojiTooLong: "Emoji jest za długie",
  emojiNotInGroup: "Tego emoji nie ma w tej grupie",

  memberToVote: "Aby głosować, musisz należeć do grupy.",
  unknownOption: "Nieznana odpowiedź",
  chooseOneOption: "Wybierz jedną odpowiedź",
  chooseAtLeast: (min: number) => `Wybierz co najmniej ${plural(min, "odpowiedź", "odpowiedzi", "odpowiedzi")}`,
  chooseAtMost: (max: number) => `Wybierz maksymalnie ${plural(max, "odpowiedź", "odpowiedzi", "odpowiedzi")}`,
  pollClosed: "Ankieta jest zamknięta",
  pollNeedsCloseAt:
    "Wybierz, kiedy ankieta się kończy, bo wyniki są widoczne dopiero po jej zamknięciu.",
  pollCloseInPast: "Termin zamknięcia ankiety musi być w przyszłości.",
  pollDuplicateQuestion: "Dwie ankiety w jednym poście nie mogą mieć tego samego pytania.",
  pollDuplicateOption: "Dwie odpowiedzi nie mogą być takie same.",
  pollIsData: "Ankieta to dane, a nie tekst.",
  bodyPollOnComment:
    "Sekcja `[poll]` w tekście nie zamienia się w ankietę. Ankieta " +
    "może być w poście, nie w komentarzu.",
  bodyPollOnPost:
    "Sekcja `[poll]` w tekście nie zamienia się w ankietę. Wyślij ankietę " +
    "w polu `polls`.",

  memberToReport: "Aby zgłaszać treści, musisz należeć do grupy.",
  cannotReportOwn: "Nie możesz zgłosić własnych treści.",
  moderatorsActDirectly: "Moderatorzy mogą działać bezpośrednio, bez zgłaszania.",
  alreadyReported: "Ta treść ma już Twoje zgłoszenie.",
  illegalOtherNeedsText: "Gdy wybierasz „Inne nielegalne treści”, napisz krótko, co jest nielegalne.",
  onlyModeratorsEditWords: "Listę słów mogą edytować tylko moderatorzy grupy.",
  wordAlreadyListed: "To słowo jest już na liście.",
  reportAlreadyResolved: "To zgłoszenie jest już rozpatrzone.",
  ruleNotInGroup: "Tej zasady nie ma w tej grupie.",
};

export default pl;
