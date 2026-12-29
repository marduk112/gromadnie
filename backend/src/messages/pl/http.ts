import { plural } from "../../lib/pl.ts";

const pl = {
  clientHeaderMissing: "W żądaniu brakuje X-Theta-Client.",
  unknownOrigin: "Żądanie pochodzi z nieznanego źródła.",
  idempotencyKeyMissing: "W tym żądaniu brakuje Idempotency-Key.",
  idempotencyKeyLength: (min: number, max: number) =>
    `Długość Idempotency-Key musi wynosić od ${min} do ${max} znaków.`,
  nulByte: "Żądanie zawiera niedozwolone znaki.",
  tooManyRequests: (seconds: number) =>
    `Zbyt wiele żądań. Spróbuj ponownie za ${plural(seconds, "sekundę", "sekundy", "sekund")}.`,
  tooManyAttempts: (seconds: number) =>
    `Zbyt wiele prób. Spróbuj ponownie za ${plural(seconds, "sekundę", "sekundy", "sekund")}.`,
};

export default pl;
