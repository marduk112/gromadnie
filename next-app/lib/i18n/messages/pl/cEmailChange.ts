const pl = {
  title: "Zmień adres e-mail",
  intro: "Wyślemy kod na nowy adres. Adres zmieni się dopiero po wpisaniu kodu tutaj.",
  newEmail: "Nowy adres e-mail",
  sendCode: "Wyślij kod",
  sending: "Wysyłanie...",
  codeSent: (email: string) => `Wysłaliśmy kod na adres ${email}.`,
  code: "Kod",
  confirm: "Zmień adres",
  confirming: "Zmienianie...",
  changed: "Twój adres e-mail został zmieniony.",
  failed: "Nie udało się. Spróbuj ponownie.",
  password: "Twoje hasło",
  proofIntro: (email: string) => `Najpierw potwierdź, że to Ty, kodem wysłanym na Twój obecny adres: ${email}.`,
  sendProofCode: "Wyślij kod na mój obecny adres",
};

export default pl;
