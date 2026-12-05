import { asked } from "../asked";
import base from "./ticket7";

/** Ticket 1585: the photo of ticket 7, asked about the bus. */
export default asked(base, "bus", {
  ka: "ავტობუსი გზას უთმობს მსუბუქს, ამიტომ მის შემდეგ გადის.",
  en: "The bus gives way to the car, so it goes after it.",
  ru: "Автобус уступает легковому, поэтому едет после него.",
});
