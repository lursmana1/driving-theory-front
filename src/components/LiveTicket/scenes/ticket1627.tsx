import { asked } from "../asked";
import base from "./ticket100";

/** Ticket 1627: the photo of ticket 100, asked about the truck. */
export default asked(base, "truck", {
  ka: "სატვირთო მარცხნივ უხვევს: უთმობს როგორც ტრამვაის, ასევე ავტობუსს.",
  en: "The truck turns left: it gives way to both the tram and the bus.",
  ru: "Грузовик поворачивает налево: уступает и трамваю, и автобусу.",
});
