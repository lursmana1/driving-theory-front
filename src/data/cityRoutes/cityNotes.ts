import "server-only";

/**
 * One or two hand-written sentences per exam city, shown under the intro on
 * `/city-exam/[city]` (unique text per page for search). Facts only from
 * `official.json` (route numbers, categories, map dates); keep them in sync
 * when the agency publishes new maps. Wording approved by the owner 2026-12-06.
 */
export const CITY_NOTES: Record<string, Record<"ka" | "en" | "ru", string>> = {
  rustavi: {
    ka: "თბილისში ქალაქის გამოცდა არ ტარდება და ყველაზე ახლოს რუსთავია. B და BE კატეგორიისთვის რვა მარშრუტია (№1–№8), C, C1, D1 და D-სთვის — №9, მისაბმელიანი კატეგორიებისთვის კი — №10.",
    en: "There is no city exam in Tbilisi, and Rustavi is the closest exam city. Categories B and BE use eight routes (№1–№8), C, C1, D1 and D use №9, and the trailer categories use №10.",
    ru: "В Тбилиси городской экзамен не проводится, ближе всего Рустави. Для категорий B и BE здесь восемь маршрутов (№1–№8), для C, C1, D1 и D — №9, для категорий с прицепом — №10.",
  },
  kutaisi: {
    ka: "რუსთავის გარდა, ქალაქის გამოცდა D და მისაბმელიან კატეგორიებზე (CE, DE, C1E, D1E) მხოლოდ ქუთაისში ტარდება: B და BE — №1–№4, დანარჩენი — №5 და №6.",
    en: "Apart from Rustavi, Kutaisi is the only city with a city exam for D and the trailer categories (CE, DE, C1E, D1E): B and BE use №1–№4, the rest use №5 and №6.",
    ru: "Кроме Рустави, городской экзамен на D и категории с прицепом (CE, DE, C1E, D1E) проводится только в Кутаиси: B и BE — №1–№4, остальные — №5 и №6.",
  },
  poti: {
    ka: "ფოთში 11 საგამოცდო მარშრუტია, ყველაზე მეტი ათ ქალაქს შორის. B და BE: №1–№3 და №6–№10; C, C1 და D1: №4, №5 და №11.",
    en: "Poti has 11 exam routes, the most of the ten exam cities. B and BE: №1–№3 and №6–№10; C, C1 and D1: №4, №5 and №11.",
    ru: "В Поти 11 экзаменационных маршрутов — больше всех из десяти городов. B и BE: №1–№3 и №6–№10; C, C1 и D1: №4, №5 и №11.",
  },
  telavi: {
    ka: "თელავში B და BE კატეგორიის გამოცდა ხუთიდან ერთ-ერთ მარშრუტზე (№1–№5) ტარდება, C, C1 და D1-ისა — №6-ზე ან №7-ზე.",
    en: "In Telavi the B and BE exam takes place on one of five routes (№1–№5), and the C, C1 and D1 exam on №6 or №7.",
    ru: "В Телави экзамен на B и BE проходит по одному из пяти маршрутов (№1–№5), на C, C1 и D1 — по №6 или №7.",
  },
  gori: {
    ka: "გორის №1 და №2 მარშრუტი 2026 წლის 27 ოქტომბერს განახლდა, №3 და №4 ივლისის რუკებით რჩება. ოთხივე B და BE კატეგორიისთვისაა.",
    en: "Gori's routes №1 and №2 were updated on 27 October 2026; №3 and №4 keep the July maps. All four are for categories B and BE.",
    ru: "Маршруты №1 и №2 в Гори обновлены 27 октября 2026 года, №3 и №4 остаются по июльским картам. Все четыре — для категорий B и BE.",
  },
  akhaltsikhe: {
    ka: "ახალციხეში ექვსი საგამოცდო გზაა (№1–№6), ყველაზე მეტი იმ ქალაქებს შორის, სადაც მხოლოდ B და BE კატეგორიის გამოცდა ტარდება.",
    en: "Akhaltsikhe has six exam routes (№1–№6), the most of the cities that only hold the B and BE exam.",
    ru: "В Ахалцихе шесть экзаменационных маршрутов (№1–№6) — больше всех среди городов, где сдают только B и BE.",
  },
  sachkhere: {
    ka: "საჩხერეში ქალაქის გამოცდა ოთხ მარშრუტზე (№1–№4) ტარდება, მხოლოდ B და BE კატეგორიისთვის.",
    en: "In Sachkhere the city exam uses four routes (№1–№4), for categories B and BE only.",
    ru: "В Сачхере городской экзамен проходит по четырём маршрутам (№1–№4), только для категорий B и BE.",
  },
  batumi: {
    ka: "ბათუმში სამი საგამოცდო მარშრუტია (№1–№3), მხოლოდ B და BE კატეგორიისთვის.",
    en: "Batumi has three exam routes (№1–№3), for categories B and BE only.",
    ru: "В Батуми три экзаменационных маршрута (№1–№3), только для категорий B и BE.",
  },
  ozurgeti: {
    ka: "ოზურგეთში სამი საგამოცდო მარშრუტია (№1–№3), მხოლოდ B და BE კატეგორიისთვის.",
    en: "Ozurgeti has three exam routes (№1–№3), for categories B and BE only.",
    ru: "В Озургети три экзаменационных маршрута (№1–№3), только для категорий B и BE.",
  },
  zugdidi: {
    ka: "ზუგდიდში სამი საგამოცდო მარშრუტია (№1–№3), მხოლოდ B და BE კატეგორიისთვის.",
    en: "Zugdidi has three exam routes (№1–№3), for categories B and BE only.",
    ru: "В Зугдиди три экзаменационных маршрута (№1–№3), только для категорий B и BE.",
  },
};

export function cityNote(city: string, locale: string): string | undefined {
  const notes = CITY_NOTES[city];
  return notes?.[locale as "ka" | "en" | "ru"] ?? notes?.ka;
}
