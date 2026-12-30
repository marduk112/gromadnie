import type { SearchFailure } from "../../../dm/PeoplePicker";

const pl = {
  failed: (why: Exclude<SearchFailure, object>): string =>
    ({
      offline: "Brak połączenia z internetem",
      theta: "Przepraszamy, coś poszło nie tak po stronie Theta. Spróbuj ponownie później.",
      noAccess: "Nie masz już dostępu do tej grupy.",
      signedOut: "Nastąpiło wylogowanie z Theta",
    })[why],
};

export default pl;
