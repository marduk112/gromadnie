import type { ReactNode } from "react";
import { defineMessages } from "../core";
import {
  tallySentence,
  type Category,
  type CategoryCounts,
} from "../../changelogCategories";
import { plural, pluralWord } from "../pl";

const TALLY_WORD_EN: Record<Category, string> = {
  tilfoejet: "added",
  aendret: "changed",
  fikset: "fixed",
};
/** kl `unknown`, which `builtAt` turns into its own sentence ("Ilisimaneqanngitsumik sanaaq"). */
const KL_UNKNOWN = "ilisimaneqanngitsoq";

/** The month after a day number is in the genitive: "5 maja". */
const MONTH_GENITIVE_PL: Record<string, string> = {
  styczeń: "stycznia",
  luty: "lutego",
  marzec: "marca",
  kwiecień: "kwietnia",
  maj: "maja",
  czerwiec: "czerwca",
  lipiec: "lipca",
  sierpień: "sierpnia",
  wrzesień: "września",
  październik: "października",
  listopad: "listopada",
  grudzień: "grudnia",
};

const TALLY_WORD_PL: Record<Category, [string, string, string]> = {
  tilfoejet: ["nowość", "nowości", "nowości"],
  aendret: ["zmiana", "zmiany", "zmian"],
  fikset: ["poprawka", "poprawki", "poprawek"],
};

/**
 * `/om` (the platform, the project, getting the app, the versions and where to
 * get help; OSO-1684), `/om/nyheder/changelog` (the changelog, "Alle
 * ændringer" since the blog took `/om/nyheder`, OSO-2326) and the root share
 * image's tagline. The changelog LINES are content and stay Danish. The FAQ
 * box is `feedbackFaq`'s, as on `/om/faq`.
 */
export default defineMessages({
  da: {
    tagline: "Find dit fællesskab",

    /** The tab title, as the page's heading (OSO-1339). */
    title: "Om Theta",
    description:
      "Hvad Theta er, hvem der står bag, og svar på de spørgsmål, vi oftest får.",
    heading: "Om Theta",

    platformHeading: "Theta-platformen",
    lastUpdated: (when: string) => `Senest opdateret ${when}`,
    platformMission:
      "Theta er en non-profit og demokratisk ejet platform for digitale fællesskaber og offentlig debat: et sted uden falske profiler og afhængighedsskabende algoritmer. Vi håber, at Theta på sigt kan erstatte big techs platforme som det primære sted for danskerne at organisere sig.",
    /** What Theta holds, as sentences after the mission. */
    platformFeatures:
      "På Theta mødes vi i grupper, der kan være offentlige, private eller hemmelige, og deler opslag, kommentarer og dokumenter. Vi opretter begivenheder og mødes uden for skærmen, og vi skriver private beskeder til hinanden. Dit feed holder dig opdateret om dine grupper, uden at forsøge at fastholde dig, og verificeringen af profilerne på Theta sikrer dig, at det er rigtige mennesker, du interagerer med.",
    beta: "Theta er ikke færdig. Det, du ser her, er den første version. Vi kalder den Theta Beta. Nu skal vi udvikle den videre sammen med fonde, foreninger, digitale frivillige og alle jer, der bruger platformen.",
    guideLink: "Brugervejledning: Sådan kommer du i gang",
    /** The blog, "Nyheder fra Theta" (OSO-2326). */
    newsLink: "Læs nyheder fra holdet bag Theta",
    privacyLink: "Læs om, hvordan vi håndterer dine data",
    termsLink: "Læs vilkårene for brug",
    accessibilityLink: "Følg vores arbejde med tilgængelighed",

    projectHeading: "Theta-projektet",
    projectOwners:
      "Theta ejes af Foreningen Theta, hvor Røde Kors, Red Barnet og DGI sidder i bestyrelsen. Ejerkredsen skal vokse til mindst 50 organisationer i 2028.",
    projectStart:
      "Projektet er sat i gang af Os & Data, som leder og udvikler Theta i de første år, sammen med CAISA, Det Nationale Center for AI i Samfundet ved Københavns Universitet. Danske fonde betaler for første fase, fra december 2026 til december 2028.",
    linkDescription: "Læs projektbeskrivelsen",
    linkTeam: "Se holdet bag Theta",
    linkSupport: "Se hvem der bakker op",
    linkInterop: "Læs om interoperabilitet",


    appHeading: "Hent appen",
    appButton: "Sådan henter du Theta-appen",

    versionHeading: "Version",
    versionWeb: "Web",
    /** The server's (backend's) build. */
    versionServer: "Server",
    versionIphone: "iPhone",
    versionAndroid: "Android",
    /** Only in the app: the build this phone runs. */
    yourApp: "Din app",
    updated: (when: string) => `opdateret ${when}`,
    whatsNew: "Se Thetas nyeste ændringer",

    helpHeading: "Brug for hjælp?",
    /** `bulb` is the header's feedback icon, drawn in the sentence. */
    helpBulb: (bulb: ReactNode): ReactNode => (
      <>
        Er der noget, der ikke virker? Tryk på lampen {bulb} øverst til højre,
        og skriv, hvad der gik galt. Så lander det direkte hos holdet, der
        bygger Theta.
      </>
    ),
    /** The help box's four ways in, each a bold label before its address. */
    mailUs: "Send os en mail:",
    getStarted: "Kom i gang:",
    guideShort: "Brugervejledning",
    askUsers: "Spørg brugerne:",
    press: "Presse:",

    /** The changelog's title (OSO-2326: "Nyheder fra Theta" is the blog's now). */
    news: "Alle ændringer",
    newsDescription: "Hvad der er lavet om på Theta, dag for dag.",
    newsIntro: "Seneste ændringer på platformen",
    /** Shown on the English page only: the lines below it are not translated. */
    changelogInDanish: "",
    dayHeading: (day: number, month: string, year: number) =>
      `${day}. ${month} ${year}`,
    category: (c: Category) =>
      ({ tilfoejet: "Tilføjet", aendret: "Ændret", fikset: "Fikset" })[c],
    /** "3 ting tilføjet, 2 ting ændret og 4 ting fikset" */
    tally: (counts: CategoryCounts) => tallySentence(counts),
    /** Folds open every day older than the newest few. */
    showOlder: (days: number) =>
      `Vis ældre ændringer (${days} ${days === 1 ? "dag" : "dage"})`,
    hideOlder: "Skjul ældre ændringer",
    unknown: "ukendt",
    builtAt: (when: string) => `Bygget ${when}`,
  },
  en: {
    tagline: "Find your community",

    title: "About Theta",
    description:
      "What Theta is, who is behind it, and answers to the questions we are asked most.",
    heading: "About Theta",

    platformHeading: "The Theta platform",
    lastUpdated: (when: string) => `Last updated ${when}`,
    platformMission:
      "Theta is a non-profit, democratically owned platform for digital communities and public debate: a place without fake profiles and addictive algorithms. We hope that in time Theta can replace big tech’s platforms as the main place for Danes to organise.",
    platformFeatures:
      "On Theta we meet in groups, which can be public, private or secret, and share posts, comments and documents. We create events and meet away from the screen, and we send each other private messages. Your feed keeps you up to date on your groups without profiting off your attention, and profile verification assures you that everyone on Theta is human.",
    beta: "Theta isn’t finished. What you see here is the first version. We call it Theta Beta. Now we will continue the development along with foundations, associations, digital volunteers and all of you using the platform.",
    guideLink: "User guide: Getting started",
    newsLink: "Read news from the team behind Theta",
    privacyLink: "See how we handle your data",
    termsLink: "Read the terms of use (Danish)",
    accessibilityLink: "Follow our work on accessibility",

    projectHeading: "The Theta project",
    projectOwners:
      "Theta is owned by Foreningen Theta (the Theta Association), whose board includes the Danish Red Cross, Save the Children Denmark and DGI. The circle of owners is set to grow to at least 50 organisations in 2028.",
    projectStart:
      "The project was started by Os & Data, which leads and develops Theta in its first years, in association with CAISA, the National Centre for Artificial Intelligence in Society at the University of Copenhagen. Danish foundations fund the first phase, from December 2026 to December 2028.",
    linkDescription: "Read the project description (Danish)",
    linkTeam: "See the team behind Theta (Danish)",
    linkSupport: "See the list of supporters (Danish)",
    linkInterop: "Read about interoperability (Danish)",


    appHeading: "Get the app",
    appButton: "How to get the Theta app",

    versionHeading: "Version",
    versionWeb: "Web",
    versionServer: "Server",
    versionIphone: "iPhone",
    versionAndroid: "Android",
    yourApp: "Your app",
    updated: (when) => `updated ${when}`,
    whatsNew: "See Theta’s latest changes",

    helpHeading: "Need help?",
    helpBulb: (bulb) => (
      <>
        Is something not working? Tap the lamp {bulb} in the top right and tell
        us what went wrong. It goes straight to the team building Theta.
      </>
    ),
    mailUs: "Send us an email:",
    getStarted: "Get started:",
    guideShort: "User guide",
    askUsers: "Ask the users:",
    press: "Press:",

    news: "All changes",
    newsDescription: "What has changed on Theta, day by day.",
    newsIntro: "Latest changes to the platform",
    changelogInDanish: "The changelog is written in Danish.",
    dayHeading: (day, month, year) => `${day} ${month} ${year}`,
    category: (c) =>
      ({ tilfoejet: "Added", aendret: "Changed", fikset: "Fixed" })[c],
    tally: (counts) => {
      const parts = (Object.keys(TALLY_WORD_EN) as Category[])
        .filter((c) => counts[c] > 0)
        .map((c) => `${counts[c]} ${TALLY_WORD_EN[c]}`);
      if (parts.length <= 1) return parts[0] ?? "";
      return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
    },
    showOlder: (days) =>
      `Show older changes (${days} ${days === 1 ? "day" : "days"})`,
    hideOlder: "Hide older changes",
    unknown: "unknown",
    builtAt: (when) => `Built ${when}`,
  },
  kl: {
    tagline: "Peqataaffigerusutat nassaariuk",

    title: "Theta pillugu",
    // Unreviewed Greenlandic (2026-12-04, OSO-1684): every key from here down to
    // `press` is a new text for the rebuilt page, drafted from existing kl wording.
    description:
      "Theta suua, kikkut tunuliaqutaappat apeqqutigineqarnerpaasartunullu akissutigut.",
    heading: "Theta pillugu",

    platformHeading: "Theta-platformi",
    lastUpdated: (when: string) => `Kingullermik nutarterneqarpoq ${when}`,
    platformMission:
      "Theta tassaavoq platformi iluanaarniutaanngitsoq, digitalikkut ataatsimoorfiusoq tamanullu ammasumik oqallittarfik: profilit salloqittaatit akuuffiginngisaat aamma algoritminik uerinartoqarfiunngitsoq. Neriuppugut Thetap taarsersinnaagai big techs platformit tassaalissasorlu danskit katersuuffiat pingaarneq.",
    platformFeatures:
      "Theta-mi eqimattani naapittarpugut, tamanut ammasuusinnaasuni, matoqqasuusinnaasuni toqqortaasinnaasuniluunniit, allagarsiussanillu, oqaaseqaatinik allakkianillu siammarterisarluta. Pisussanik pilersitsisarpugut isiginnaarutillu avataatigut naapittarluta, oqariartuutinillu matoqqasunik immitsinnut allaffigeqatigiittarluta. Eqimattani peqataaffigisanni pisuni saqqaata malinnaatittarpaatit tiguaqqaniarsimaarnianngikkaluarlutit, profilinilu uppernarsaanikkut Thetap ilinnut qulakkeertarpaa inuit ilumoortut attaveqaqatigigitit.",
    beta: "Theta suli naammassinngilaq. Maani takusatit tassaapput suliat siulliit. Theta Beta-mik taasarparput. Maanna ineriartorteqqissavarput aningaasaateqarfiit, peqatigiiffiit, digitalikkut namminneq kajumissitsiminnik suleqataasut ilissilu tamassi platformimik atuisut peqatigalusi.",
    guideLink: "Atuisumut ilitsersuut: Imatut aallartissaatit",
    newsLink: "Theta-mik sanaartortunit nutaarsiassat atuakkit",
    privacyLink: "Paasissutissatit qanoq suliarisarnerivut atuaruk",
    termsLink: "Atuinermut piumasaqaatit atuakkit (qallunaatut)",
    accessibilityLink: "Tikinneqarsinnaassutsimik suliarput malinnaaffigiuk",

    projectHeading: "Theta-suliniut",
    projectOwners:
      "Theta Foreningen Theta-mit pigineqarpoq, tassanilu Røde Kors, Red Barnet aamma DGI siulersuisuni ilaasortaapput. Piginnittut 2028-mi minnerpaamik kattuffinnut 50-inut amerlisinneqassapput.",
    projectStart:
      "Suliniut Os & Data-mit aallartinneqarpoq, taassumalu ukiuni siullerni Theta aqullugulu ineriartortippaa, CAISA, Det Nationale Center for AI i Samfundet, Københavns Universitet-imiittoq, peqatigalugit. Danmarkimi aningaasaateqarfiit immikkoortoq siulleq, decembari 2026-mit decembari 2028-mut, akilerpaat.",
    linkDescription: "Suliniutip nassuiaataa atuaruk (qallunaatut)",
    linkTeam: "Thetamik tunuliaqutsiillutik suleqatigiit takukkit (qallunaatut)",
    linkSupport: "Kikkut tapersersuinersut takukkit (qallunaatut)",
    linkInterop: "Atorsinnaassutsimut tunngasut atuakkit (qallunaatut)",


    appHeading: "App aajuk",
    appButton: "Theta-app ima aasinnaavat",

    versionHeading: "Versioni",
    versionWeb: "Web",
    versionServer: "Server",
    versionIphone: "iPhone",
    versionAndroid: "Android",
    yourApp: "App-it",
    updated: (when) => `${when} nutarterneqarpoq`,
    whatsNew: "Theta-p allannguutai kingulliit takukkit",

    helpHeading: "Ikiortissarsiorpit?",
    helpBulb: (bulb) => (
      <>
        Arlaannik atorsinnaanngitsoqarpa? Qulleq {bulb} qulaani talerpiup
        tungaaniittoq tooruk, sunalu ajutoorsimanersoq allallugu. Taava
        Theta-mik sanasunut toqqaannartumik apuutissaaq.
      </>
    ),
    mailUs: "E-mailikkut allaffigisigut:",
    getStarted: "Aallartigit:",
    guideShort: "Atuisunut ilitsersuut",
    askUsers: "Atuisut aperikkit:",
    press: "Tusagassiuutit:",

    news: "Allannguutit tamarmik",
    newsDescription: "Theta-mi suut allanngortinneqarsimanersut, ullormiit ullormut.",
    newsIntro: "Allannguutit kingulliit",
    changelogInDanish: "Allannguutit qallunaatut allassimapput.",
    dayHeading: (day, month, year) => `${day}. ${month} ${year}`,
    category: (c) =>
      ({
        tilfoejet: "Ilanngussat",
        aendret: "Allanngortitat",
        fikset: "Aaqqitat",
      })[c],
    tally: (counts) => {
      const word: Record<Category, [string, string]> = {
        tilfoejet: ["ilanngussaq", "ilanngussat"],
        aendret: ["allanngortitaq", "allanngortitat"],
        fikset: ["aaqqitaq", "aaqqitat"],
      };
      const parts = (Object.keys(word) as Category[])
        .filter((c) => counts[c] > 0)
        .map((c) => `${word[c][counts[c] === 1 ? 0 : 1]} ${counts[c]}`);
      if (parts.length <= 1) return parts[0] ?? "";
      return `${parts.slice(0, -1).join(", ")} aamma ${parts[parts.length - 1]}`;
    },
    showOlder: (days) =>
      `Allannguutit pisoqaanerusut takukkit (${days === 1 ? "ulloq 1" : `ullut ${days}`})`,
    hideOlder: "Allannguutit pisoqaanerit toqqukkit",
    unknown: KL_UNKNOWN,
    builtAt: (when) =>
      when === KL_UNKNOWN
        ? "Ilisimaneqanngitsumik sanaaq"
        : `${when} sananeqarpoq`,
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "newsLink", "news", "linkInterop",
  ],
  pl: {
    tagline: "Znajdź swoją społeczność",
    title: "O Thecie",
    description:
      "Czym jest Theta, kto za nią stoi i odpowiedzi na najczęściej zadawane nam pytania.",
    heading: "O Thecie",
    platformHeading: "Platforma Theta",
    lastUpdated: (when: string) => `Ostatnia aktualizacja: ${when}`,
    platformMission:
      "Theta to niekomercyjna, demokratycznie zarządzana platforma dla cyfrowych społeczności i debaty publicznej: miejsce bez fałszywych profili i uzależniających algorytmów. Mamy nadzieję, że z czasem Theta zastąpi platformy big techów jako główne miejsce, w którym Duńczycy się organizują.",
    platformFeatures:
      "W Theta spotykamy się w grupach, które mogą być publiczne, prywatne lub ukryte, i dzielimy się postami, komentarzami i dokumentami. Tworzymy wydarzenia i spotykamy się z dala od ekranu, a także wysyłamy sobie prywatne wiadomości. Aktualności pokazują, co dzieje się w Twoich grupach, bez zarabiania na Twojej uwadze, a weryfikacja profili daje pewność, że każdy w Theta jest człowiekiem.",
    beta: "Theta nie jest jeszcze skończona. To, co tu widzisz, to pierwsza wersja. Nazywamy ją Theta Beta. Teraz będziemy ją dalej rozwijać razem z fundacjami, stowarzyszeniami, cyfrowymi wolontariuszami i wszystkimi, którzy korzystają z platformy.",
    guideLink: "Przewodnik użytkownika: Pierwsze kroki",
    newsLink: "Przeczytaj wiadomości od zespołu tworzącego Thetę",
    privacyLink: "Zobacz, jak obchodzimy się z Twoimi danymi",
    termsLink: "Przeczytaj regulamin (po duńsku)",
    accessibilityLink: "Śledź nasze prace nad dostępnością",
    projectHeading: "Projekt Theta",
    projectOwners:
      "Właścicielem Thety jest Foreningen Theta (Stowarzyszenie Theta), w którego zarządzie zasiadają Duński Czerwony Krzyż, Save the Children Denmark i DGI. W 2028 roku krąg właścicieli ma liczyć co najmniej 50 organizacji.",
    projectStart:
      "Projekt zapoczątkowała firma Os & Data, która przez pierwsze lata prowadzi i rozwija Thetę, we współpracy z CAISA, Narodowym Centrum Sztucznej Inteligencji w Społeczeństwie na Uniwersytecie Kopenhaskim. Pierwszy etap, od grudnia 2026 do grudnia 2028 roku, finansują duńskie fundacje.",
    linkDescription: "Przeczytaj opis projektu (po duńsku)",
    linkTeam: "Poznaj zespół tworzący Thetę (po duńsku)",
    linkSupport: "Zobacz listę wspierających (po duńsku)",
    linkInterop: "Przeczytaj o interoperacyjności (po duńsku)",
    appHeading: "Pobierz aplikację",
    appButton: "Jak zdobyć aplikację Theta",
    versionHeading: "Wersja",
    versionWeb: "Strona",
    versionServer: "Serwer",
    versionIphone: "iPhone",
    versionAndroid: "Android",
    yourApp: "Twoja aplikacja",
    updated: (when) => `aktualizacja: ${when}`,
    whatsNew: "Zobacz najnowsze zmiany w Theta",
    helpHeading: "Potrzebujesz pomocy?",
    helpBulb: (bulb) => (
      <>
        Coś nie działa? Kliknij lampkę {bulb} w prawym górnym rogu i napisz, co
        poszło nie tak. Trafi to prosto do zespołu tworzącego Thetę.
      </>
    ),
    mailUs: "Napisz do nas e-mail:",
    getStarted: "Zacznij:",
    guideShort: "Przewodnik użytkownika",
    askUsers: "Zapytaj użytkowników:",
    press: "Dla mediów:",
    news: "Wszystkie zmiany",
    newsDescription: "Co zmienia się w Theta, dzień po dniu.",
    newsIntro: "Najnowsze zmiany na platformie",
    changelogInDanish: "Lista zmian jest pisana po duńsku.",
    dayHeading: (day, month, year) => `${day} ${MONTH_GENITIVE_PL[month.toLowerCase()] ?? month} ${year}`,
    category: (c) =>
      ({ tilfoejet: "Dodano", aendret: "Zmieniono", fikset: "Naprawiono" })[c],
    tally: (counts) => {
      const parts = (Object.keys(TALLY_WORD_PL) as Category[])
        .filter((c) => counts[c] > 0)
        .map((c) => plural(counts[c], ...TALLY_WORD_PL[c]));
      if (parts.length <= 1) return parts[0] ?? "";
      return `${parts.slice(0, -1).join(", ")} i ${parts[parts.length - 1]}`;
    },
    showOlder: (days) =>
      `Pokaż starsze zmiany (${days} ${pluralWord(days, "dzień", "dni", "dni")})`,
    hideOlder: "Ukryj starsze zmiany",
    unknown: "nieznana",
    builtAt: (when) => `Zbudowano: ${when}`,
  },
});
