const pl = {
  team: "Zespół Thety",
  welcomeTitle: "Zaczynamy",
  welcomeHello: (firstName: string | null) =>
    firstName
      ? `Cześć ${firstName} – witaj w Theta. Warto uzupełnić profil, aby inni członkowie mogli Cię łatwiej rozpoznać.`
      : "Cześć i witaj w Theta. Warto uzupełnić profil, aby inni członkowie mogli Cię łatwiej rozpoznać.",
  welcomeMitid:
    "Aby brać udział w grupach, musisz potwierdzić swoją tożsamość przez MitID. To mniej fałszywych profili, jedno konto na osobę i spokój ducha. Imienia i nazwiska z MitID używamy tylko wtedy, gdy tak zdecydujesz.",
  profileAddBoth: "Dodaj zdjęcie i napisz kilka słów o sobie",
  profileAddPhoto: "Dodaj zdjęcie",
  profileAddBio: "Napisz kilka słów o sobie",
  editProfile: "Edytuj profil",
  mitidTitle: "Potwierdź przez MitID, że to naprawdę Ty",
  mitidBody: "Zajmuje to mniej niż minutę.",
  recommendedGroups: "Polecane grupy",
  allRecommended: "Zobacz wszystkie polecane grupy",
  and: "i",
};

export default pl;
