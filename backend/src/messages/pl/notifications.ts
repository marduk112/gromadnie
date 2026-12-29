import { plural } from "../../lib/pl.ts";

/** A post or comment's attachments, by kind (OSO-1203). */
type Shared = { image: number; video: number; audio: number; file: number };

/** "a, b og c": the parts with counts, in a fixed order, joined by `and`. */
const listOf = (parts: string[], and: string) =>
  parts.length > 1 ? `${parts.slice(0, -1).join(", ")} ${and} ${parts.at(-1)}` : (parts[0] ?? "");

/** A group's name stays in the nominative after "grupa": "w grupie X", "do grupy X". */
const plIn = (group: string | null) => (group ? `w grupie ${group}` : "w grupie");

const plTo = (group: string | null) => (group ? `do grupy ${group}` : "do grupy");

const plOf = (group: string | null) => (group ? `grupy ${group}` : "grupy");

const pl = {
  somebody: "Ktoś",
  andOthers: (names: string, n: number) => `${names} i ${plural(n, "inna osoba", "inne osoby", "innych osób")}`,
  and: (names: string, last: string) => `${names} i ${last}`,

  reaction: (actors: string, onComment: boolean, emoji: string | null) =>
    emoji
      ? `${actors}: reakcja ${emoji} na Twój ${onComment ? "komentarz" : "post"}`
      : `${actors}: reakcja na Twój ${onComment ? "komentarz" : "post"}`,
  membershipApproved: (group: string | null) => `Przyjęto Cię ${plTo(group)}`,
  membershipSuspended: (group: string | null, until: string | null, reason: string | null) =>
    `Zawieszono Ci publikowanie ${plIn(group)}` +
    (until ? ` do ${until}` : "") +
    (reason ? `. Powód: ${reason}` : ""),
  membershipSuspensionEnded: (group: string | null) => `Możesz znowu publikować ${plIn(group)}`,
  membershipSuspensionEndedRejoin: (group: string | null) => `Możesz znowu dołączyć ${plTo(group)}`,
  groupReportResolved: (group: string | null) => `Zespół Theta rozpatrzył Twoje zgłoszenie ${plOf(group)}`,
  contentRemovedByTheta: (isComment: boolean, removal: string, group: string | null, note: string | null) =>
    `Theta: Twój ${isComment ? "komentarz" : "post"}${group ? ` w grupie ${group}` : ""} został ${removal === "deleted" ? "usunięty" : "ukryty"}` +
    (note ? `. Notatka od Theta: ${note}` : ""),
  groupContentRemovedByTheta: (author: string, isComment: boolean, removal: string, group: string | null, note: string | null) =>
    `Theta: ${isComment ? "komentarz" : "post"} (autor: ${author})${group ? ` w grupie ${group}` : ""} został ${removal === "deleted" ? "usunięty" : "ukryty"}` +
    (note ? `. Notatka od Theta: ${note}` : ""),
  contentReportRemoved: (isComment: boolean, group: string | null) =>
    `Theta: zgłoszony przez Ciebie ${isComment ? "komentarz" : "post"}${group ? ` w grupie ${group}` : ""} został usunięty`,
  contentReportDismissed: (isComment: boolean, group: string | null, advice: boolean) =>
    `Theta: Twoje zgłoszenie ${isComment ? "komentarza" : "posta"}` +
    (group ? ` w grupie ${group}` : "") +
    " zostało rozpatrzone i treść zostaje" +
    (advice ? ". Jeśli łamie zasady grupy, możesz ją zgłosić administratorom grupy" : ""),
  replyFromTheta: (reply: string) => `. Odpowiedź od Theta: ${reply}`,
  illegalCategory: (category: string) =>
    ({
      threats: "Groźby lub przemoc",
      hate_speech: "Mowa nienawiści",
      child_sexual_material: "Materiały seksualne z udziałem dzieci",
      intimate_images: "Udostępnianie intymnych zdjęć bez zgody",
      fraud: "Oszustwo",
      other: "Inne nielegalne treści",
    })[category] ?? category,
  groupChatOptIn: (group: string | null) =>
    `Czat ${plOf(group)} jest teraz dobrowolny. Możesz dołączyć ponownie, kiedy chcesz`,
  appNotification: (app: string, text: string) => `${app}: ${text}`,
  membershipRequest: (actor: string, group: string | null) => `${actor}: prośba o dołączenie ${plTo(group)}`,
  groupMention: (actors: string, topic: string | null) =>
    topic ? `${actors}: wzmianka o Tobie w: ${topic}` : `${actors}: wzmianka o Tobie`,
  replyToComment: (actors: string) => `${actors}: odpowiedź na Twój komentarz`,
  commentOnPost: (actors: string) => `${actors}: komentarz pod Twoim postem`,
  replySummary: (actors: string, onPost: number, onComment: number) =>
    `${actors}: ${[
      ...(onPost > 0 ? ["komentarze pod Twoim postem"] : []),
      ...(onComment > 0
        ? [onComment > 1 ? "odpowiedzi na Twoje komentarze" : "odpowiedź na Twój komentarz"]
        : []),
    ].join(" i ")}`,
  coComment: (actors: string) => `${actors}: nowy komentarz pod postem, który komentujesz`,
  postCreated: (actor: string, group: string | null) =>
    group ? `${actor}: nowy post w grupie ${group}` : `${actor}: nowy post`,
  postShared: (actor: string, group: string | null) =>
    group ? `${actor}: udostępniony post w grupie ${group}` : `${actor}: udostępniony post`,
  groupComment: (actors: string, group: string | null) =>
    group ? `${actors}: komentarz w grupie ${group}` : `${actors}: komentarz pod postem`,
  inviteAccepted: (actor: string) => `${actor}: Twoje zaproszenie zostało przyjęte`,
  inviteeJoined: (actor: string) => `${actor}: nowe konto w Theta z Twojego linku`,
  inviteeJoinedGrouped: (actors: string) => `${actors}: nowe konta w Theta z Twoich zaproszeń`,
  contactRequest: (actor: string) => `${actor} chce dodać Cię do kontaktów`,
  contactRequestGrouped: (actors: string) => `${actors} chcą dodać Cię do kontaktów`,
  contactAccepted: (actor: string) => `${actor}: Twoja prośba o kontakt została przyjęta`,
  joinedViaSubGroup: (actor: string, group: string | null, sub: string | null) =>
    `${actor}: dołączenie ${plTo(group)} przez ${sub ? `podgrupę ${sub}` : "podgrupę"}`,
  joinedViaSubGroupGrouped: (actors: string, group: string | null) => `${actors}: dołączenie ${plTo(group)} przez podgrupy`,
  inviteReceived: (actor: string, group: string | null) =>
    group ? `${actor} zaprasza Cię do grupy ${group}` : `${actor} zaprasza Cię do grupy`,
  contentFlaggedAutomatic: (group: string | null) =>
    group ? `Treść wychwycona przez listę słów w grupie ${group}` : "Treść wychwycona przez listę słów",
  contentFlagged: (group: string | null) => (group ? `Zgłoszona treść w grupie ${group}` : "Zgłoszona treść"),
  pendingComment: (group: string | null) =>
    group ? `Nowy komentarz czeka na zatwierdzenie w grupie ${group}` : "Nowy komentarz czeka na zatwierdzenie",
  pendingPost: (group: string | null) =>
    group ? `Nowy post czeka na zatwierdzenie w grupie ${group}` : "Nowy post czeka na zatwierdzenie",
  dmReport: (group: string | null) => (group ? `Zgłoszenie spamu w grupie ${group}` : "Zgłoszenie spamu"),
  dmReportExcerpt: (reporter: string, reported: string) => `Zgłaszający: ${reporter}. Zgłoszona osoba: ${reported}`,
  postRejected: (isComment: boolean, removal: string | null, rule: { position: number; title: string } | null, note: string | null) => {
    const subject = isComment ? "Twój komentarz" : "Twój post";
    const verb =
      removal === "hidden" ? "został ukryty" : removal === "deleted" ? "został usunięty" : "został odrzucony";
    const cited = rule ? `zasady ${rule.position} (${rule.title})` : null;
    return cited
      ? note
        ? `${subject} ${verb} na podstawie ${cited}: ${note}`
        : `${subject} ${verb} na podstawie ${cited}`
      : note
        ? `${subject} ${verb}: ${note}`
        : `${subject} ${verb} przez moderatora`;
  },
  mediaFailedMessage: "Nie udało się przetworzyć filmu w Twojej wiadomości",
  mediaFailedPost: "Nie udało się przetworzyć filmu w Twoim poście",
  dmAdded: (actor: string) => `${actor}: dodano Cię do rozmowy`,
  dmGroup: (actor: string) => `${actor}: wiadomość w rozmowie grupowej`,
  dmDirect: (actor: string) => `${actor}: nowa wiadomość do Ciebie`,
  dmReaction: (actor: string, emoji: string) => `${actor}: reakcja ${emoji} na Twoją wiadomość`,
  dmLeft: (actor: string, group: boolean) =>
    `${actor} nie uczestniczy już w ${group ? "Twoim czacie grupowym" : "Twojej rozmowie"}`,
  dmRejoined: (actor: string, group: boolean) =>
    `${actor} ponownie uczestniczy w ${group ? "Twoim czacie grupowym" : "Twojej rozmowie"}`,
  callStarted: (actor: string) => `${actor} rozpoczyna połączenie`,
  callRinging: (actor: string) => `${actor} dzwoni`,
  callAudio: "Połączenie głosowe",
  callVideo: "Połączenie wideo",
  callMissed: (video: boolean) => (video ? "📹 Nieodebrane połączenie wideo" : "📞 Nieodebrane połączenie głosowe"),
  callMissedFrom: (actor: string, video: boolean) => `Nieodebrane połączenie ${video ? "wideo" : "głosowe"} od: ${actor}`,
  dmPushOnlyYou: "Tylko Ty",
  dmPushUnknown: "Nieznana osoba",
  dmPushNoText: "Nowa wiadomość",
  dmPushReaction: (emoji: string) => `Reakcja ${emoji} na Twoją wiadomość`,
  dmPushReactionBy: (actor: string, emoji: string) => `${actor}: reakcja ${emoji} na Twoją wiadomość`,
  dmPushAdded: (actor: string) => `${actor}: dodano Cię do rozmowy`,
  dmPushAddedYou: "Dodano Cię do rozmowy",
  dmPushRequest: "Prośba o możliwość pisania do Ciebie",
  eventCreated: (actor: string, title: string) => `${actor}: nowe wydarzenie „${title}”`,
  eventSeriesCreated: (actor: string, title: string, when: string) => `${actor}: nowy cykl wydarzeń „${title}”, ${when}`,
  // The weekday stays in the nominative, so no gender or case tables are needed.
  seriesWhen: (repeat: string, weekday: string, nth: number, time: string) =>
    repeat === "monthly"
      ? `co miesiąc (${nth}. ${weekday} miesiąca), godz. ${time}`
      : `${repeat === "biweekly" ? "co 2 tygodnie" : repeat === "triweekly" ? "co 3 tygodnie" : "co tydzień"} (${weekday}), godz. ${time}`,
  eventMention: (actor: string, title: string) => `${actor}: wzmianka o Tobie w wydarzeniu „${title}”`,
  eventPost: (actor: string, title: string) => `${actor}: nowy post w wydarzeniu „${title}”`,
  eventReminder: (title: string) => `„${title}” zaczyna się za godzinę`,
  eventUpdated: (title: string) => `Wydarzenie „${title}” zostało zaktualizowane`,
  eventCancelled: (title: string) => `Wydarzenie „${title}” zostało odwołane`,
  eventCancelledFrom: (title: string, from: string) => `Wydarzenie „${title}” jest odwołane od ${from}`,
  eventRsvp: (actors: string, title: string) => `${actors}: zapis na „${title}”`,
  eventFull: (title: string) => `Na „${title}” nie ma już miejsc`,
  eventEditorAdded: (actor: string, title: string) => `${actor}: masz teraz uprawnienia redaktora wydarzenia „${title}”`,
  eventInvitation: (actor: string, title: string) => `${actor} zaprasza Cię na „${title}”`,
  eventAttendanceRequested: (actors: string, title: string) => `${actors}: prośba o udział w wydarzeniu „${title}”`,
  eventAttendanceApproved: (title: string) => `Twoja prośba o udział w „${title}” została przyjęta`,
  eventAttendanceDeclined: (title: string) => `Twoja prośba o udział w „${title}” została odrzucona`,
  eventAttendanceDeclinedExcerpt: (message: string) => `Wiadomość od organizatorów: ${message}`,
  sharedAttachments: (c: Shared) =>
    `Udostępniono: ${listOf(
      [
        c.image ? (c.image === 1 ? "zdjęcie" : plural(c.image, "zdjęcie", "zdjęcia", "zdjęć")) : "",
        c.video ? (c.video === 1 ? "film" : plural(c.video, "film", "filmy", "filmów")) : "",
        c.audio ? (c.audio === 1 ? "plik audio" : plural(c.audio, "plik audio", "pliki audio", "plików audio")) : "",
        c.file ? (c.file === 1 ? "plik" : plural(c.file, "plik", "pliki", "plików")) : "",
      ].filter(Boolean),
      "i",
    )}`,
  staffReport: (subject: string) =>
    `Nowe zgłoszenie do Theta: ${{ post: "post", comment: "komentarz", messages: "wiadomości", group: "grupa" }[subject] ?? "zobacz kolejkę"}`,
  fallback: "Nowe powiadomienie",
  muteOptionUnavailable: "Tego ustawienia nie można zmienić z tego powiadomienia",
};

export default pl;
