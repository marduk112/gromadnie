const pad = (n: number) => String(n).padStart(2, "0");
const PL_DAYS = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
const PL_MONTHS = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];

const pl = {
  clock: (d: Date) => `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  date: (d: Date, withYear: boolean) => `${d.getDate()} ${PL_MONTHS[d.getMonth()]}${withYear ? ` ${d.getFullYear()}` : ""}`,
  today: (clock: string) => `Dzisiaj ${clock}`,
  yesterday: (clock: string) => `Wczoraj ${clock}`,
  weekday: (d: Date, clock: string) => {
    const day = PL_DAYS[d.getDay()];
    return `${day[0].toUpperCase()}${day.slice(1)} ${clock}`;
  },
  dayAndClock: (d: Date, clock: string) => `${PL_DAYS[d.getDay()]} ${clock}`,
  now: "teraz",
  minutes: (n: number) => `${n} min`,
  hours: (n: number) => `${n} godz.`,
  days: (n: number) => `${n} d`,
  weeks: (n: number) => `${n} tyg.`,
};

export default pl;
