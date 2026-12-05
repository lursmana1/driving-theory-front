import { asked } from "../asked";
import base from "./ticket65";

/** Ticket 1605: the photo of ticket 65, asked about the yellow car. */
export default asked(base, "yellow", {
  ka: "ყვითელს უპირატესობა აქვს თეთრისა და მწვანის მიმართ, ამიტომ პირველი გადის.",
  en: "The yellow car has priority over the white car and the green car, so it goes first.",
  ru: "Жёлтый имеет преимущество перед белым и зелёным, поэтому едет первым.",
});
