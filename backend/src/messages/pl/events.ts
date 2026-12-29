import { plural } from "../../lib/pl.ts";

const pl = {
  toAfterFrom: "`to` musi być później niż `from`.",
  seriesUntil: "Wybierz datę końcową po pierwszym terminie i najdalej za rok.",
  discussionHasFiles:
    "W dyskusji są pliki. Ta zmiana udostępniłaby je większej liczbie osób niż samo wydarzenie — najpierw usuń pliki.",
  memberToSignUp: "Aby się zapisać, musisz należeć do jednej z grup wydarzenia.",
  memberToDiscuss:
    "Aby tu pisać, musisz należeć do grupy, w której toczy się dyskusja o wydarzeniu.",
  noFilesInPublicDiscussion:
    "Wydarzenie jest prywatne, ale dyskusja jest w grupie publicznej. Nie można tu załączać plików.",
  noFilesInPublicDiscussionField:
    "Nie można załączać plików do dyskusji o prywatnym wydarzeniu w grupie publicznej.",
  attachmentIsData: "Załącznik to dane, a nie tekst.",
  imageAsFile: "Obraz trzeba załączyć jako plik, a nie wpisać w tekst.",
  mentionedFileNotAttached:
    "Plik tylko wspomniany w tekście nie jest załączony. " +
    "Wyślij go w polu `attachments`.",
  externalImage:
    "Adres prowadzi poza Theta. Prześlij obraz jako plik " +
    "i wyślij jego `uploadId` w polu `attachments`.",
  cannotEdit: "Nie możesz edytować tego wydarzenia.",
  groupsNotFound: "Co najmniej jedna z grup nie istnieje.",
  activeMemberOfAll: "Aby opublikować wydarzenie, musisz aktywnie należeć do wszystkich wybranych grup.",
  notIsoDate: "musi być datą w formacie ISO 8601",
  publicAndPrivate: "Wydarzenie nie może być jednocześnie publiczne i prywatne.",
  groupsRequired: "Wybierz co najmniej jedną grupę albo utwórz wydarzenie bez grupy.",
  grouplessShape:
    "Wydarzenie bez grupy jest otwarte dla każdego, kto ma link. Nie może być prywatne, powtarzać się ani mieć grupy organizującej czy grupy dla zapisanych.",
  listedNeedsGroupless: "W Theta można pokazać tylko wydarzenie bez grupy.",
  cannotRemoveAttendees: "Nie możesz usuwać osób z tego wydarzenia.",
  cannotRemoveAuthor: "Nie można usunąć osoby, która utworzyła wydarzenie.",
  removedFromEvent: "Organizatorzy usunęli Cię z tego wydarzenia.",
  openSignupNeedsPublic:
    "Otwarte zapisy wymagają publicznego wydarzenia w grupie, która dopuszcza publiczne posty i wydarzenia.",
  signupGroupNeedsOpenSignup: "Zapisane osoby mogą dołączać do grupy tylko przy otwartych zapisach.",
  signupGroupNotHost: "Grupa musi być jedną z grup wydarzenia.",
  pinOutsideDenmark: "Pinezka musi być w Danii.",
  locationUrlInvalid: "Link do miejsca musi być adresem internetowym, np. albumklubben.dk lub https://maps.app.goo.gl/…",
  faqTooMany: (n: number) => `Wydarzenie może mieć maksymalnie ${plural(n, "pytanie", "pytania", "pytań")}.`,
  faqQuestionRequired: "Każde pytanie musi mieć treść.",
  faqAnswerRequired: "Każde pytanie musi mieć odpowiedź.",
  cannotDelete: "Nie możesz odwołać tego wydarzenia.",
  cannotManageEditors: "Nie możesz dodawać ani usuwać redaktorów tego wydarzenia.",
  cannotChangeGroups: "Tylko organizator może zmieniać grupy, w których jest wydarzenie.",
  editorNotMember: "Redaktor musi należeć do jednej z grup wydarzenia.",
  editorNotAttendee: "Współorganizator musi mieć zaznaczone, że bierze udział lub jest zainteresowany.",
  hostGroupNotAdmin: "Organizatora wydarzenia mogą zmieniać tylko administratorzy grupy.",
  hostGroupLeaving: "Ta grupa organizuje wydarzenie. Zmień organizatora, zanim usuniesz grupę.",
  approvalRequired:
    "To wydarzenie jest na zaproszenie. Wyślij prośbę o udział, a organizatorzy zdecydują.",
  requestDeclined: "Organizatorzy odrzucili Twoją prośbę o udział.",
  requestNotNeeded: "Masz zaproszenie i możesz zapisać się od razu.",
  requestNotOpen: "Nie możesz poprosić o udział w tym wydarzeniu.",
  cannotManageAttendance: "Nie możesz zarządzać zapisami na to wydarzenie.",
  notInviteOnly: "To wydarzenie nie jest na zaproszenie.",
  messageOnlyOnDecline: "Wiadomość można wysłać tylko z odmową.",
  inviteeEmailInvalid: "Nieprawidłowy adres e-mail.",
  tooManyInvitees: (n: number) => `Lista może mieć maksymalnie ${plural(n, "adres e-mail", "adresy e-mail", "adresów e-mail")}.`,
  strangerInvitesPerDay: (n: number) =>
    `Dziennie możesz zaprosić maksymalnie ${plural(n, "osobę", "osoby", "osób")} spoza Twoich grup i kontaktów. Spróbuj ponownie później albo zaproś mniej osób.`,
  namedInvitesPerDay: (n: number) =>
    `Dziennie możesz zaprosić maksymalnie ${plural(n, "osobę", "osoby", "osób")}. Spróbuj ponownie później albo zaproś mniej osób.`,
  placeOutsideDenmark: "Miejsce musi być w Danii.",
  placeTwice: "Podaj `lat` i `lng` albo `near`, nie oba naraz.",
  nearestNeedsPlace: "Sortowanie według odległości wymaga miejsca: `lat` i `lng` albo `near`.",
  unplacedWithPlace: "`placed=false` nie można łączyć z miejscem.",
  municipality: (name: string) => `Gmina ${name}`,
};

export default pl;
