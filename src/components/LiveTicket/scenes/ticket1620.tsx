import { asked } from "../asked";
import base from "./ticket80";

/** Ticket 1620: the photo of ticket 80, asked about the yellow car. */
export default asked(base, "yellow", {
  ka: "ყვითელი გზას არავის უთმობს, ამიტომ პირველი გადის.",
  en: "The yellow car gives way to nobody, so it goes first.",
  ru: "Жёлтый никому не уступает, поэтому едет первым.",
});
