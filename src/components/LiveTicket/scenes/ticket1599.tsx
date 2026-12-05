import { asked } from "../asked";
import base from "./ticket42";

/** Ticket 1599: the photo of ticket 42, asked about the bus. */
export default asked(base, "bus", {
  ka: "ავტობუსი გზას არავის უთმობს, ამიტომ პირველი გადის.",
  en: "The bus gives way to nobody, so it goes first.",
  ru: "Автобус никому не уступает, поэтому едет первым.",
});
