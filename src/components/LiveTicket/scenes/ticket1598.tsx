import { asked } from "../asked";
import base from "./ticket42";

/** Ticket 1598: the photo of ticket 42, asked about the motorcycle. */
export default asked(base, "moto", {
  ka: "მოტოციკლი გზას უთმობს ავტობუსს და მსუბუქს, ამიტომ მათ შემდეგ გადის.",
  en: "The motorcycle gives way to the bus and the car, so it goes after them.",
  ru: "Мотоцикл уступает автобусу и легковому, поэтому едет после них.",
});
