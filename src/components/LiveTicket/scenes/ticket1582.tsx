import { asked } from "../asked";
import base from "./ticket5";

/** Ticket 1582: the photo of ticket 5, asked about the truck. */
export default asked(base, "truck", {
  ka: "სატვირთო გზას უთმობს სასწრაფოს და მსუბუქს, ამიტომ მათ შემდეგ გადის.",
  en: "The truck gives way to the ambulance and the car, so it goes after them.",
  ru: "Грузовик уступает скорой и легковому, поэтому едет после них.",
});
