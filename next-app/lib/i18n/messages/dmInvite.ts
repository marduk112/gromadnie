import { defineMessages, klCase } from "../core";
import { plural } from "../pl";

/** `aGroupChat` in Greenlandic: a chat without a name, which `withdrawConversation` and `signupKeptConversations` inflect whole. */
const A_GROUP_CHAT_KL = "eqimattami oqaloqatigiinneq";

/**
 * A GROUP CONVERSATION'S INVITATION LINK, AND REMOVING SOMEBODY (OSO-1713):
 * the link part of "Tilføj deltagere", "Fjern fra samtalen", the nobody-picked start on Ny
 * besked, the link's own page (`/invitationer/samtale/[token]`), and what
 * verification says about a seat it is keeping. Copy, the QR code and
 * "Prøv igen" are `groupShare`'s words.
 */
export default defineMessages({
  da: {
    // "Tilføj deltagere": the link part, and the heading over the search when both are there
    shareLink: "Del et link",
    shareLinkIntro: "Alle med linket kan komme med i samtalen og læse det, der er skrevet. Også dem, der ikke er på Theta endnu.",
    addPeopleOnTheta: "Tilføj personer på Theta",
    linkLabel: "Link til samtalen",
    joinCount: (n: number) => (n === 1 ? "1 er kommet med via linket." : `${n} er kommet med via linket.`),
    newLink: "Udskift invitationslinket",
    newLinkTitle: "Vil du udskifte invitationslinket?",
    downloadQr: "Hent QR-kode",
    newLinkBody: "Det gamle link og dets QR-kode holder op med at virke. Dem, der allerede er kommet med, bliver i samtalen.",
    newLinkMade: "Der er lavet et nyt link. Det gamle virker ikke længere.",
    goToConversation: "Gå til samtalen",
    // Where no new link can be made (the conversation is full), the old one can still be closed.
    revokeLink: "Slå invitationslinket fra",
    revokeTitle: "Vil du slå invitationslinket fra?",
    revokeBody: "Linket og dets QR-kode holder op med at virke. Dem, der allerede er kommet med, bliver i samtalen.",
    revoked: "Invitationslinket er slået fra.",
    revokeFailed: "Linket kunne ikke slås fra. Prøv igen.",

    // Removing somebody
    removeFromConversation: "Fjern fra samtalen",
    // The visible words first, then who (WCAG 2.5.3).
    removePerson: (name: string) => `Fjern fra samtalen: ${name}`,
    removeTitle: (name: string) => `Vil du fjerne ${name} fra samtalen?`,
    removeBody: (name: string) =>
      `Alle i samtalen kan se, at du har fjernet ${name}. ${name} kan ikke komme tilbage via invitationslinket, men kan blive tilføjet igen.`,
    remove: "Fjern",
    removing: "Fjerner…",
    removeFailed: "Det lykkedes ikke at fjerne personen. Prøv igen.",

    // Ny besked with nobody picked
    newGroupTitle: "Vil du skrive med nogen der ikke er på Theta endnu?",
    newGroupBody: "Start en samtale, og inviter dem med et link eller en QR-kode. Hvis de allerede har en Theta-bruger, deltager de selvfølgelig bare med den. Du kan give samtalen et navn, hvis du vil.",
    newGroupName: "Samtalens navn (valgfrit)",
    linkStartsNewChat: (name: string) =>
      `Et link starter en ny gruppesamtale med dig og ${name}. Din samtale med ${name} forbliver privat.`,
    newGroupCreate: "Opret og inviter",
    newGroupCreating: "Opretter…",
    newGroupFailed: "Samtalen kunne ikke oprettes. Prøv igen.",

    // /invitationer/samtale/[token]
    pageTitle: "Invitation til en gruppesamtale",
    aGroupChat: "en gruppesamtale",
    theGroupChat: (name: string) => `gruppesamtalen ${name}`,
    invitedToChat: (inviter: string | null, chat: string | null) =>
      `${inviter ? `${inviter} har inviteret dig` : "Du er inviteret"} til ${chat ? `gruppesamtalen ${chat}` : "en gruppesamtale"}`,
    peopleIn: (n: number) => (n === 1 ? "1 person er med i samtalen." : `${n} personer er med i samtalen.`),
    join: "Gå med i samtalen",
    opening: "Åbner samtalen…",
    fullHeading: "Samtalen er fuld",
    fullBody: "Du kan ikke komme med lige nu. Skriv til den, der inviterede dig.",
    mitidRequiredTitle: "Samtalen kræver, at du er verificeret",
    heldTitle: "Din plads i samtalen er gemt",
    heldBody: "Du kommer med i samtalen, så snart du er verificeret med MitID.",
    ogDescription: "Følg linket for at komme med i samtalen på Theta.",

    // Verification: a seat kept until then, and where it led
    heldConversationsIntro: "Du kommer med i disse samtaler, så snart du er verificeret:",
    joinedConversations: "Du er nu med i:",
    withdrawConversation: (chat: string) => `Fortryd, at du vil med i ${chat}`,
    /** `chats`: the names as one list; `n`: how many they are. */
    signupKeptConversations: (chats: string, n: number) =>
      `${chats} venter på dig. Du kommer med i ${n === 1 ? "samtalen" : "samtalerne"}, så snart du er verificeret.`,
  },
  en: {
    shareLink: "Share a link",
    shareLinkIntro: "Anyone with the link can join the conversation and read what has been written. Also people who aren't on Theta yet.",
    addPeopleOnTheta: "Add people on Theta",
    linkLabel: "Link to the conversation",
    joinCount: (n) => (n === 1 ? "1 person has joined through the link." : `${n} people have joined through the link.`),
    newLink: "Replace the invite link",
    newLinkTitle: "Replace the invite link?",
    downloadQr: "Download QR code",
    newLinkBody: "The old link and its QR code stop working. Those who have already joined stay in the conversation.",
    newLinkMade: "A new link has been made. The old one no longer works.",
    goToConversation: "Go to the conversation",
    revokeLink: "Turn off the invitation link",
    revokeTitle: "Turn off the invitation link?",
    revokeBody: "The link and its QR code stop working. Those who have already joined stay in the conversation.",
    revoked: "The invitation link is turned off.",
    revokeFailed: "Couldn't turn off the link. Please try again.",

    removeFromConversation: "Remove from the conversation",
    removePerson: (name) => `Remove from the conversation: ${name}`,
    removeTitle: (name) => `Remove ${name} from the conversation?`,
    removeBody: (name) =>
      `Everyone in the conversation can see that you removed ${name}. ${name} cannot come back through the invitation link, but can be added again.`,
    remove: "Remove",
    removing: "Removing…",
    removeFailed: "Couldn't remove the person. Please try again.",

    newGroupTitle: "Want to write with someone who isn't on Theta yet?",
    newGroupBody: "Start a conversation and invite them with a link or a QR code. If they already have a Theta account, they simply join with that. You can give the conversation a name if you like.",
    newGroupName: "The conversation's name (optional)",
    linkStartsNewChat: (name) =>
      `A link starts a new group chat with you and ${name}. Your chat with ${name} stays private.`,
    newGroupCreate: "Create and invite",
    newGroupCreating: "Creating…",
    newGroupFailed: "Couldn't create the conversation. Please try again.",

    pageTitle: "Invitation to a group conversation",
    aGroupChat: "a group conversation",
    theGroupChat: (name) => `the group conversation ${name}`,
    invitedToChat: (inviter, chat) =>
      `${inviter ? `${inviter} has invited you` : "You're invited"} to ${chat ? `the group conversation ${chat}` : "a group conversation"}`,
    peopleIn: (n) => (n === 1 ? "1 person is in the conversation." : `${n} people are in the conversation.`),
    join: "Join the conversation",
    opening: "Opening the conversation…",
    fullHeading: "The conversation is full",
    fullBody: "You can't join right now. Write to the person who invited you.",
    mitidRequiredTitle: "The conversation requires you to be verified",
    heldTitle: "Your place in the conversation is saved",
    heldBody: "You join the conversation as soon as you're verified with MitID.",
    ogDescription: "Follow the link to join the conversation on Theta.",

    heldConversationsIntro: "You join these conversations as soon as you're verified:",
    joinedConversations: "You're now in:",
    withdrawConversation: (chat) => `Undo joining ${chat}`,
    signupKeptConversations: (chats, n) =>
      n === 1
        ? `${chats} is waiting for you. You join the conversation as soon as you're verified.`
        : `${chats} are waiting for you. You join the conversations as soon as you're verified.`,
  },
  // Every line is an unreviewed draft (OSO-1713): see `klPending`.
  kl: {
    shareLink: "Linki siammaruk",
    shareLinkIntro: "Linkimik pigisaqartut tamarmik oqaloqatigiinnermut peqataalersinnaapput allassimasullu atuarsinnaallugit. Aamma suli Theta-mik atuisuunngitsut.",
    addPeopleOnTheta: "Theta-mi inunnik ilanngussigit",
    linkLabel: "Oqaloqatigiinnermut linki",
    joinCount: (n) => (n === 1 ? "Inuk 1 linki atorlugu peqataalerpoq." : `Inuit ${n} linki atorlugu peqataalerput.`),
    newLink: "Qaaqqusissummut linki taarseruk",
    newLinkTitle: "Qaaqqusissummut linki taarserniarpiuk?",
    downloadQr: "QR-kodi aajuk",
    newLinkBody: "Linki pisoqaq QR-kodialu atorsinnaajunnaassapput. Peqataalereersut oqaloqatigiinnermiiginnassapput.",
    newLinkMade: "Linki nutaaq pilersinneqarpoq. Pisoqaq atorsinnaajunnaarpoq.",
    goToConversation: "Oqaloqatigiinnermukarit",
    revokeLink: "Qaaqqusissummut linki qamiguk",
    revokeTitle: "Qaaqqusissummut linki qaminniarpiuk?",
    revokeBody: "Linki QR-kodialu atorsinnaajunnaassapput. Peqataalereersut oqaloqatigiinnermiiginnassapput.",
    revoked: "Qaaqqusissummut linki qameqqavoq.",
    revokeFailed: "Linki qaminneqarsinnaanngilaq. Misileeqqigit.",

    removeFromConversation: "Oqaloqatigiinnermit peeruk",
    removePerson: (name) => `Oqaloqatigiinnermit peeruk: ${name}`,
    removeTitle: (name) => `${name} oqaloqatigiinnermit peerniarpiuk?`,
    removeBody: (name) =>
      `Oqaloqatigiinnermi peqataasut tamarmik takusinnaavaat ${name} peerit. ${name} qaaqqusissummut linki atorlugu uteqqissinnaanngilaq, ilanngunneqaqqissinnaavorli.`,
    remove: "Peeruk",
    removing: "Peerneqarpoq…",
    removeFailed: "Inuk peerneqarsinnaanngilaq. Misileeqqigit.",

    newGroupTitle: "Inuit suli Theta-miinngitsut allaffigerusuppigit?",
    newGroupBody: "Oqaloqatigiinneq aallartiguk linkilu QR-kodiluunniit atorlugu qaaqqukkit. Thetami atuisooreerunik taanna atorlugu peqataaginnassapput. Piumaguit oqaloqatigiinneq atsersinnaavat.",
    newGroupName: "Oqaloqatigiinnerup aqqa (piumagaanni)",
    linkStartsNewChat: (name) =>
      `Linkip aallartippaa illit ${klCase(name, "-lu", "-illu")} eqimattami nutaamik oqaloqatigiinnissarsi. Illit aamma ${name} marluullusi oqaloqatigiinnersi matoqqaannassaaq.`,
    newGroupCreate: "Pilersiguk qaaqqusillutillu",
    newGroupCreating: "Pilersinneqarpoq…",
    newGroupFailed: "Oqaloqatigiinneq pilersinneqarsinnaanngilaq. Misileeqqigit.",

    pageTitle: "Eqimattami oqaloqatigiinnermut qaaqqusissut",
    aGroupChat: A_GROUP_CHAT_KL,
    theGroupChat: (name) => `eqimattami oqaloqatigiinneq ${name}`,
    invitedToChat: (inviter, chat) =>
      inviter
        ? chat
          ? `${klCase(inviter, "-p", "-ip")} qaaqquvaatit eqimattami ${chat} pillugu oqaloqatigiinnissamut`
          : `${klCase(inviter, "-p", "-ip")} eqimattami oqaloqatigiinnissamut qaaqquvaatit`
        : chat
          ? `${chat} pillugu eqimattami oqaloqatigiinnissamut qaaqqusaavutit`
          : "Eqimattami oqaloqatigiinnissamut qaaqqusaavutit",
    peopleIn: (n) => (n === 1 ? "Inuk 1 oqaloqatigiinnermi peqataavoq." : `Inuit ${n} oqaloqatigiinnermi peqataapput.`),
    join: "Oqaloqatigiinnermut peqataagit",
    opening: "Oqaloqatigiinneq ammarneqarpoq…",
    fullHeading: "Oqaloqatigiinneq ulikkaarpoq",
    fullBody: "Maannakkuugallartoq peqataasinnaanngilatit. Qaaqqusisoq allaffigiuk.",
    mitidRequiredTitle: "Oqaloqatigiinnerup uppernarsarneqarsimanissat piumasaraa",
    heldTitle: "Oqaloqatigiinnermi inissat toqqorneqarpoq",
    heldBody: "MitID atorlugu uppernarsarneqarniariaruit oqaloqatigiinnermut peqataalissaatit.",
    ogDescription: "Theta-mi oqaloqatigiinnermut peqataarusukkuit linki maliguk.",

    heldConversationsIntro: "Uppernarsarneqarniariaruit oqaloqatigiinnernut makkununnga peqataalissaatit:",
    joinedConversations: "Maanna uani peqataavutit:",
    // The button's own word first (WCAG 2.5.3); a chat without a name is `aGroupChat`, inflected whole.
    withdrawConversation: (chat) =>
      `Peqqissimigit: ${chat === A_GROUP_CHAT_KL ? "eqimattami oqaloqatigiinnermut" : klCase(chat, "-mut", "-imut")} peqataarusunnerit`,
    signupKeptConversations: (chats, n) =>
      n === 1
        ? `${chats === A_GROUP_CHAT_KL ? "Eqimattami oqaloqatigiinnerup" : klCase(chats, "-p", "-ip")} utaqqivaatit. Uppernarsarneqarniariaruit oqaloqatigiinnermut peqataalissaatit.`
        : `${chats}: utaqqineqarputit. Uppernarsarneqarniariaruit oqaloqatigiinnernut peqataalissaatit.`,
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "removePerson",
  ],
  pl: {
    shareLink: "Udostępnij link",
    shareLinkIntro: "Każdy, kto ma link, może dołączyć do rozmowy i przeczytać to, co zostało napisane. Także osoby, które nie mają jeszcze konta w Theta.",
    addPeopleOnTheta: "Dodaj osoby z Theta",
    linkLabel: "Link do rozmowy",
    joinCount: (n) => `Osoby, które dołączyły przez link: ${n}.`,
    newLink: "Zastąp link z zaproszeniem",
    newLinkTitle: "Zastąpić link z zaproszeniem?",
    downloadQr: "Pobierz kod QR",
    newLinkBody: "Stary link i jego kod QR przestaną działać. Osoby, które już dołączyły, pozostają w rozmowie.",
    newLinkMade: "Utworzono nowy link. Stary już nie działa.",
    goToConversation: "Przejdź do rozmowy",
    revokeLink: "Wyłącz link z zaproszeniem",
    revokeTitle: "Wyłączyć link z zaproszeniem?",
    revokeBody: "Link i jego kod QR przestaną działać. Osoby, które już dołączyły, pozostają w rozmowie.",
    revoked: "Link z zaproszeniem jest wyłączony.",
    revokeFailed: "Nie udało się wyłączyć linku. Spróbuj ponownie.",

    removeFromConversation: "Usuń z rozmowy",
    removePerson: (name) => `Usuń z rozmowy: ${name}`,
    removeTitle: (name) => `Usunąć z rozmowy: ${name}?`,
    removeBody: (name) =>
      `Usuwasz z rozmowy: ${name}. Wszyscy w rozmowie to zobaczą. Ta osoba nie może wrócić przez link z zaproszeniem, ale można ją dodać ponownie.`,
    remove: "Usuń",
    removing: "Usuwanie…",
    removeFailed: "Nie udało się usunąć tej osoby. Spróbuj ponownie.",

    newGroupTitle: "Chcesz pisać z kimś, kto nie ma jeszcze konta w Theta?",
    newGroupBody: "Rozpocznij rozmowę i zaproś tę osobę linkiem lub kodem QR. Jeśli ma już konto w Theta, po prostu dołączy z niego. Możesz też nadać rozmowie nazwę.",
    newGroupName: "Nazwa rozmowy (opcjonalnie)",
    linkStartsNewChat: (name) =>
      `Link tworzy nowy czat grupowy, w którym będziesz Ty i ${name}. Wasza dotychczasowa rozmowa pozostaje prywatna.`,
    newGroupCreate: "Utwórz i zaproś",
    newGroupCreating: "Tworzenie…",
    newGroupFailed: "Nie udało się utworzyć rozmowy. Spróbuj ponownie.",

    pageTitle: "Zaproszenie do rozmowy grupowej",
    aGroupChat: "rozmowa grupowa",
    theGroupChat: (name) => `rozmowa grupowa „${name}”`,
    invitedToChat: (inviter, chat) =>
      `${inviter ? `${inviter} zaprasza Cię` : "Masz zaproszenie"} do ${chat ? `rozmowy grupowej „${chat}”` : "rozmowy grupowej"}`,
    peopleIn: (n) => `${plural(n, "osoba", "osoby", "osób")} w rozmowie.`,
    join: "Dołącz do rozmowy",
    opening: "Otwieranie rozmowy…",
    fullHeading: "Rozmowa jest pełna",
    fullBody: "W tej chwili nie możesz dołączyć. Napisz do osoby, od której masz zaproszenie.",
    mitidRequiredTitle: "Ta rozmowa wymaga weryfikacji",
    heldTitle: "Twoje miejsce w rozmowie czeka",
    heldBody: "Dołączysz do rozmowy, gdy tylko przejdziesz weryfikację przez MitID.",
    ogDescription: "Otwórz link, aby dołączyć do rozmowy w Theta.",

    heldConversationsIntro: "Dołączysz do tych rozmów, gdy tylko przejdziesz weryfikację:",
    joinedConversations: "Jesteś już w:",
    withdrawConversation: (chat) => `Cofnij dołączenie: ${chat}`,
    signupKeptConversations: (chats, n) =>
      n === 1
        ? `Czeka na Ciebie: ${chats}. Dołączysz do rozmowy, gdy tylko przejdziesz weryfikację.`
        : `Czekają na Ciebie: ${chats}. Dołączysz do tych rozmów, gdy tylko przejdziesz weryfikację.`,
  },
});
