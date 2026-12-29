import { defineMessages } from "../lib/i18n.ts";

/**
 * Theta as an OIDC provider (src/modules/interop/oidc): what a scope lets an
 * app see, as the consent page lists it, and the provider's own small pages —
 * logging out of an app, and a sign-in request that cannot go on.
 */
/** "A", "A eller B", "A, B eller C". */
function orList(items: string[], or: string): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${or} ${items[items.length - 1]}`;
}

export default defineMessages({
  da: {
    scopeProfile: "Se dit navn og profilbillede",
    scopeEmail: "Se din e-mailadresse",
    /** `names`: the configured providers' short names, e.g. ["DN"]. */
    scopeVerifications: (names: string[]) =>
      names.length === 0
        ? "Se dine verificeringer"
        : `Se dine verificeringer (f.eks. ${orList(names.map((n) => `${n}-medlemskab`), "eller")})`,
    /** `app`: the connected app's name, as its posts will name it. */
    scopeGroups: (app: string) => `Se om du er medlem af de grupper, ${app} er knyttet til`,
    scopeFeed: (app: string) => `Vise dig opslag og kommentarer fra de grupper, ${app} er knyttet til`,
    scopePosts: (app: string) =>
      `Skrive opslag og kommentarer i dit navn i grupper, du er medlem af (vises som 'via ${app}')`,
    verificationStateInvalid:
      "Bekræftelsen kunne ikke gennemføres: linket er ugyldigt eller udløbet. Prøv igen fra gruppens side.",
    verificationSessionMismatch:
      "Du er ikke logget ind som den, der startede bekræftelsen. Log ind og prøv igen.",
    verificationRequired: (provider: string) => `Gruppen kræver medlemskab af ${provider}.`,
    verificationNotFound: "Du har ingen bekræftelse fra den udbyder.",
    logoutTitle: "Logger ud …",
    logoutBody: (app: string) => `Du bliver logget ud af ${app}. Du er stadig logget ind på Theta.`,
    logoutButton: "Fortsæt",
    loggedOutTitle: "Du er logget ud",
    loggedOutBody: (app: string) => `Du er logget ud af ${app}.`,
    anApp: "appen",
    backToTheta: "Gå til Theta",
    errorTitle: "Det lykkedes ikke at logge ind",
    errorInvalid:
      "Login-forespørgslen var ugyldig. Gå tilbage til den tjeneste, du kom fra, og prøv igen.",
    errorExpired:
      "Login-forespørgslen er udløbet. Gå tilbage til den tjeneste, du kom fra, og prøv igen.",
    errorOther: "Vi kunne ikke gennemføre login. Gå tilbage til den tjeneste, du kom fra, og prøv igen.",
    interactionNotFound: "Login-forespørgslen findes ikke eller er udløbet.",
    interactionNotWaiting: "Login-forespørgslen venter ikke på dit svar. Gå tilbage til appen og prøv igen.",
    appTokenInvalid: "App-tokenet mangler, er ugyldigt eller er udløbet.",
    appNotInstalled: "Appen er ikke installeret i den gruppe.",
    appHasNoBot: "Appen har ingen konto at skrive med.",
    cardNotFound: "Kortet findes ikke.",
    cardExternalIdMismatch: "Kortets externalId skal være det samme som adressens.",
    cardOnAnotherPost: "Kortet findes allerede på et andet opslag.",
    bodyPollRefused: "En afstemning kan ikke skrives som [poll] i teksten.",
    cardActionNotFound: "Knappen findes ikke længere. Genindlæs siden.",
    cardActionNotForYou: "Den knap er ikke til dig.",
    appDidNotAnswer: (app: string) => `${app} svarede ikke. Prøv igen.`,
    appRefused: (app: string) => `${app} afviste handlingen.`,
    appDisabled: (app: string) => `${app} er slået fra lige nu.`,
    consentNotFound: "Du har ikke givet den app adgang.",
  },
  en: {
    scopeProfile: "See your name and profile picture",
    scopeEmail: "See your email address",
    scopeVerifications: (names) =>
      names.length === 0
        ? "See your verifications"
        : `See your verifications (e.g. a ${orList(names, "or")} membership)`,
    scopeGroups: (app) => `See whether you are a member of the groups ${app} is connected to`,
    scopeFeed: (app) => `Show you posts and comments from the groups ${app} is connected to`,
    scopePosts: (app) =>
      `Write posts and comments in your name in groups you are a member of (shown as 'via ${app}')`,
    verificationStateInvalid:
      "The verification could not be completed: the link is invalid or has expired. Try again from the group's page.",
    verificationSessionMismatch:
      "You are not signed in as the person who started the verification. Sign in and try again.",
    verificationRequired: (provider) => `The group requires a membership of ${provider}.`,
    verificationNotFound: "You have no verification from that provider.",
    logoutTitle: "Signing out …",
    logoutBody: (app) => `You are being signed out of ${app}. You are still signed in to Theta.`,
    logoutButton: "Continue",
    loggedOutTitle: "You are signed out",
    loggedOutBody: (app) => `You are signed out of ${app}.`,
    anApp: "the app",
    backToTheta: "Go to Theta",
    errorTitle: "Signing in did not work",
    errorInvalid: "The sign-in request was invalid. Go back to the service you came from and try again.",
    errorExpired: "The sign-in request has expired. Go back to the service you came from and try again.",
    errorOther: "We could not complete the sign-in. Go back to the service you came from and try again.",
    interactionNotFound: "The sign-in request does not exist or has expired.",
    interactionNotWaiting: "The sign-in request is not waiting for your answer. Go back to the app and try again.",
    appTokenInvalid: "The app token is missing, invalid or expired.",
    appNotInstalled: "The app is not installed in that group.",
    appHasNoBot: "The app has no account to post with.",
    cardNotFound: "The card does not exist.",
    cardExternalIdMismatch: "The card's externalId must be the one in the address.",
    cardOnAnotherPost: "The card is already on another post.",
    bodyPollRefused: "A poll cannot be written as [poll] in the text.",
    cardActionNotFound: "The button no longer exists. Reload the page.",
    cardActionNotForYou: "That button is not for you.",
    appDidNotAnswer: (app) => `${app} did not answer. Try again.`,
    appRefused: (app) => `${app} refused the action.`,
    appDisabled: (app) => `${app} is switched off right now.`,
    consentNotFound: "You have not given that app access.",
  },
  kl: {
    scopeProfile: "Atit assitillu takuuk",
    scopeEmail: "E-mailip adressia takuuk",
    scopeVerifications: (names) =>
      names.length === 0
        ? "Uppernarsaatitit takukkit"
        : `Uppernarsaatitit takukkit (assersuutigalugu ${orList(names.map((n) => `${n}-mi ilaasortaaneq`), "imaluunniit")})`,
    scopeGroups: (app) => `Eqimattani ${app}-imut atassuteqartuni ilaasortaaneq takuuk`,
    scopeFeed: (app) => `Eqimattani ${app}-imut atassuteqartuni allagarsiat oqaaseqaatillu takutikkit`,
    scopePosts: (app) =>
      `Eqimattani ilaasortaaffigisanni atinnik allagarsiussanik oqaaseqaatinillu allagit ('${app} aqqutigalugu' takutinneqassaaq)`,
    verificationStateInvalid:
      "Uppernarsaaneq naammassineqarsinnaanngilaq: link atorsinnaanngilaq imaluunniit atorunnaarpoq. Eqimattap qupperneraniit misileeqqigit.",
    verificationSessionMismatch:
      "Uppernarsaanermik aallartitsisutut iserfigisimanngilatit. Iserit misileeqqigillu.",
    verificationRequired: (provider) => `Eqimattami ${provider}-mi ilaasortaaneq piumasaqaataavoq.`,
    verificationNotFound: "Taassuma uppernarsaasartup uppernarsaanera peqanngilatit.",
    logoutTitle: "Anivoq …",
    logoutBody: (app) => `${app}-mit anissaatitaavutit. Suli Theta-mi iserfigisimavutit.`,
    logoutButton: "Ingerlaqqigit",
    loggedOutTitle: "Aniguit",
    loggedOutBody: (app) => `${app}-mit aniguit.`,
    anApp: "app",
    backToTheta: "Theta-mut ingerlaqqigit",
    errorTitle: "Iserneq ajutoorpoq",
    errorInvalid: "Isernissamut qinnuteqaat atorsinnaanngilaq. Kiffartuussinermut aggerfigisannut uterit misileeqqillutillu.",
    errorExpired: "Isernissamut qinnuteqaat atorunnaarpoq. Kiffartuussinermut aggerfigisannut uterit misileeqqillutillu.",
    errorOther: "Iserneq naammassisinnaanngilarput. Kiffartuussinermut aggerfigisannut uterit misileeqqillutillu.",
    interactionNotFound: "Isernissamut qinnuteqaat atorunnaarpoq imaluunniit peqanngilaq.",
    interactionNotWaiting: "Isernissamut qinnuteqaat akissutissannik utaqqinngilaq. App-imut uterit misileeqqillutillu.",
    appTokenInvalid: "App-token amigaatigineqarpoq, atorsinnaanngilaq imaluunniit atorunnaarpoq.",
    appNotInstalled: "App taanna eqimattami ikkussorneqarsimanngilaq.",
    appHasNoBot: "App-imi allaffissamik kontoqanngilaq.",
    cardNotFound: "Kort peqanngilaq.",
    cardExternalIdMismatch: "Kortip externalId-ia adressimi externalId-imut assigiissariaqarpoq.",
    cardOnAnotherPost: "Kort allakkami allami atareerpoq.",
    bodyPollRefused: "Taasineq allakkami [poll]-itut allanneqarsinnaanngilaq.",
    cardActionNotFound: "Tooq peqarunnaarpoq. Quppernerup nutarteruk.",
    cardActionNotForYou: "Tooq taanna illit atugassaanngilat.",
    appDidNotAnswer: (app) => `${app} akissuteqanngilaq. Misileeqqigit.`,
    appRefused: (app) => `${app}-ip iliuuseq itigartippaa.`,
    appDisabled: (app) => `${app} maannakkut atorunnaarsinneqarpoq.`,
    consentNotFound: "App taanna akuersissuteqarfigisimanngilat.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "anApp", "appDidNotAnswer", "appDisabled", "appHasNoBot", "appNotInstalled", "appRefused",
    "appTokenInvalid", "backToTheta", "bodyPollRefused", "cardActionNotForYou",
    "cardActionNotFound", "cardExternalIdMismatch", "cardNotFound", "cardOnAnotherPost",
    "consentNotFound", "errorExpired", "errorInvalid", "errorOther", "errorTitle",
    "interactionNotFound", "interactionNotWaiting", "loggedOutBody", "loggedOutTitle",
    "logoutBody", "logoutButton", "logoutTitle", "scopeEmail", "scopeFeed", "scopeGroups",
    "scopePosts", "scopeProfile", "scopeVerifications", "verificationNotFound",
    "verificationRequired", "verificationSessionMismatch", "verificationStateInvalid",
  ],
  pl: {
    scopeProfile: "Widzieć Twoje imię i nazwisko oraz zdjęcie profilowe",
    scopeEmail: "Widzieć Twój adres e-mail",
    scopeVerifications: (names) =>
      names.length === 0
        ? "Widzieć Twoje weryfikacje"
        : `Widzieć Twoje weryfikacje (np. członkostwo: ${orList(names, "lub")})`,
    scopeGroups: (app) => `Widzieć, czy należysz do grup połączonych z aplikacją ${app}`,
    scopeFeed: (app) => `Pokazywać Ci posty i komentarze z grup połączonych z aplikacją ${app}`,
    scopePosts: (app) =>
      `Pisać w Twoim imieniu posty i komentarze w grupach, do których należysz (z dopiskiem „przez ${app}”)`,
    verificationStateInvalid:
      "Nie udało się dokończyć weryfikacji: link jest nieprawidłowy lub wygasł. Spróbuj ponownie ze strony grupy.",
    verificationSessionMismatch:
      "Obecna sesja nie należy do osoby, która rozpoczęła weryfikację. Zaloguj się i spróbuj ponownie.",
    verificationRequired: (provider) => `Grupa wymaga członkostwa w: ${provider}.`,
    verificationNotFound: "Nie masz weryfikacji od tego dostawcy.",
    logoutTitle: "Wylogowywanie …",
    logoutBody: (app) => `Trwa wylogowywanie z aplikacji ${app}. W Theta sesja pozostaje aktywna.`,
    logoutButton: "Dalej",
    loggedOutTitle: "Wylogowano",
    loggedOutBody: (app) => `Wylogowano z aplikacji ${app}.`,
    anApp: "aplikacja",
    backToTheta: "Przejdź do Theta",
    errorTitle: "Logowanie się nie powiodło",
    errorInvalid: "Żądanie logowania było nieprawidłowe. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
    errorExpired: "Żądanie logowania wygasło. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
    errorOther: "Nie udało się dokończyć logowania. Wróć do usługi, z której przychodzisz, i spróbuj ponownie.",
    interactionNotFound: "Żądanie logowania nie istnieje lub wygasło.",
    interactionNotWaiting: "Żądanie logowania nie czeka na Twoją odpowiedź. Wróć do aplikacji i spróbuj ponownie.",
    appTokenInvalid: "Brak tokenu aplikacji albo jest nieprawidłowy lub wygasł.",
    appNotInstalled: "Aplikacja nie jest zainstalowana w tej grupie.",
    appHasNoBot: "Aplikacja nie ma konta, z którego może publikować.",
    cardNotFound: "Ta karta nie istnieje.",
    cardExternalIdMismatch: "externalId karty musi być taki sam jak w adresie.",
    cardOnAnotherPost: "Ta karta jest już przy innym poście.",
    bodyPollRefused: "Ankiety nie można wpisać w tekście jako [poll].",
    cardActionNotFound: "Ten przycisk już nie istnieje. Odśwież stronę.",
    cardActionNotForYou: "Ten przycisk nie jest dla Ciebie.",
    appDidNotAnswer: (app) => `Brak odpowiedzi od aplikacji ${app}. Spróbuj ponownie.`,
    appRefused: (app) => `Aplikacja ${app} odrzuciła tę czynność.`,
    appDisabled: (app) => `Aplikacja ${app} jest teraz wyłączona.`,
    consentNotFound: "Ta aplikacja nie ma od Ciebie dostępu.",
  },
});
