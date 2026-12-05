import { asked } from "../asked";
import base from "./ticket101";

/** Ticket 1628: the photo of ticket 101, asked about the yellow car. */
export default asked(base, "yellow", {
  ka: "ყვითელი მთავარ გზაზეა, მასზე კი სხვა არავინ მოდის: არავის უთმობს.",
  en: "On the main road the yellow car meets nobody: it gives way to no one.",
  ru: "Жёлтый на главной, и по ней больше никто не едет: он никому не уступает.",
});
