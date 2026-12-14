import "server-only";
import type { AppLocale } from "@/CONSTS/subjects";
import { routing } from "@/i18n/routing";

type Street = Record<AppLocale, string>;

/**
 * The streets of one official route in driving order, read by hand from the agency's map and checked
 * against OpenStreetMap: every name exists there and each pair of neighbouring streets meets.
 * A short link with no label on any of the city's maps is left out.
 */
type RouteStreets = {
  /** `source.date` of the map the list was read from; a newer map in official.json fails the test until it is re-read */
  mapDate: string;
  streets: Street[];
};

/** OSM's ka / en / ru names without the first name, the way people say them („ჭავჭავაძის გამზირი“). */
const GORI = {
  sukhishvili: { ka: "სუხიშვილის ქუჩა", en: "Sukhishvili Street", ru: "улица Сухишвили" },
  tbilisi: { ka: "თბილისის ქუჩა", en: "Tbilisi Street", ru: "Тбилисская улица" },
  kutaisi: { ka: "ქუთაისის ქუჩა", en: "Kutaisi Street", ru: "Кутаисская улица" },
  parnavazi: { ka: "ფარნავაზის ქუჩა", en: "Parnavaz Street", ru: "улица Фарнаваза" },
  stalin: { ka: "სტალინის გამზირი", en: "Stalin Avenue", ru: "проспект Сталина" },
  chavchavadze: { ka: "ჭავჭავაძის გამზირი", en: "Chavchavadze Avenue", ru: "проспект Чавчавадзе" },
  aghmashenebeli: { ka: "აღმაშენებლის გამზირი", en: "Aghmashenebeli Avenue", ru: "проспект Агмашенебели" },
  guramishvili: { ka: "გურამიშვილის ქუჩა", en: "Guramishvili Street", ru: "улица Гурамишвили" },
  amilakhvari: { ka: "ამილახვარის ქუჩა", en: "Amilakhvari Street", ru: "улица Амилахвари" },
  samepo: { ka: "სამეფო ქუჩა", en: "Samepo Street", ru: "улица Самепо" },
  tamarMepe: { ka: "თამარ მეფის ქუჩა", en: "Tamar Mepe Street", ru: "улица Тамар Мепе" },
  barnovi: { ka: "ბარნოვის ქუჩა", en: "Barnovi Street", ru: "улица Барнова" },
  // OSM only transliterates this one („Dzmebi Romelashvilebi“); ძმები = brothers.
  romelashvili: {
    ka: "ძმები რომელაშვილების ქუჩა",
    en: "Romelashvili Brothers Street",
    ru: "улица Братьев Ромелашвили",
  },
} satisfies Record<string, Street>;

const RUSTAVI = {
  // The maps print „თბილისი-წითელი ხიდის გზატკეცილი“; OSM: „თბილისი — წითელი ხიდი“ (ს 4).
  highway: {
    ka: "თბილისი–წითელი ხიდის გზატკეცილი",
    en: "Tbilisi–Red Bridge highway",
    ru: "трасса Тбилиси — Красный Мост",
  },
  lomouri: { ka: "ლომოურის ქუჩა", en: "Lomouri Street", ru: "улица Ломоури" },
  megobroba: { ka: "მეგობრობის გამზირი", en: "Megobroba Avenue", ru: "проспект Мегоброба" },
  tsurtaveli: { ka: "ცურტაველის ქუჩა", en: "Tsurtaveli Street", ru: "улица Цуртавели" },
  tbilisi: { ka: "თბილისის ქუჩა", en: "Tbilisi Street", ru: "улица Тбилиси" },
  shartava: { ka: "შარტავას გამზირი", en: "Shartava Avenue", ru: "проспект Шартава" },
  paliashvili: { ka: "ფალიაშვილის ქუჩა", en: "Paliashvili Street", ru: "улица Палиашвили" },
  // The maps label the road from ცურტაველის over the river as კოსტავას გამზირი (OSM: ზვიად გამსახურდიას ხეივანი).
  kostava: { ka: "კოსტავას გამზირი", en: "Kostava Avenue", ru: "проспект Костава" },
  baratashvili: { ka: "ბარათაშვილის ქუჩა", en: "Baratashvili Street", ru: "улица Бараташвили" },
  // OSM transliterates this one („Sumgaiteli Metalurgebi“); it means the metallurgists of Sumgait.
  metallurgists: {
    ka: "სუმგაითელი მეტალურგების ქუჩა",
    en: "Sumgait Metallurgists Street",
    ru: "улица Сумгаитских Металлургов",
  },
  nikoladze: { ka: "ნიკოლაძის ქუჩა", en: "Nikoladze Street", ru: "улица Николадзе" },
  tavgorashvili: { ka: "თავგორაშვილის ქუჩა", en: "Tavgorashvili Street", ru: "улица Тавгорашвили" },
  marjanishvili: { ka: "მარჯანიშვილის ქუჩა", en: "Marjanishvili Street", ru: "улица Марджанишвили" },
  kldiashvili: { ka: "კლდიაშვილის ქუჩა", en: "Kldiashvili Street", ru: "улица Клдиашвили" },
  // Printed on map №9; OSM has only a ramp, „თბილისის შემოსავლელი გზა“ (ს 4).
  bypass: { ka: "თბილისის შემოვლითი გზა", en: "Tbilisi bypass road", ru: "объездная дорога Тбилиси" },
} satisfies Record<string, Street>;

const KUTAISI = {
  sulkhanSaba: { ka: "სულხან-საბას გამზირი", en: "Sulkhan-Saba Avenue", ru: "проспект Сулхан-Саба" },
  gugunava: { ka: "გუგუნავას ქუჩა", en: "Gugunava Street", ru: "улица Гугунава" },
  chavchavadze: { ka: "ჭავჭავაძის გამზირი", en: "Chavchavadze Avenue", ru: "проспект Чавчавадзе" },
  tabukashvili: { ka: "თაბუკაშვილის ქუჩა", en: "Tabukashvili Street", ru: "улица Табукашвили" },
  otskheli: { ka: "ოცხელის ქუჩა", en: "Otskheli Street", ru: "улица Оцхели" },
  // First name kept: Kutaisi also has a ზვიად გამსახურდიას გამზირი.
  gamsakhurdia: {
    ka: "კონსტანტინე გამსახურდიას ქუჩა",
    en: "Konstantine Gamsakhurdia Street",
    ru: "улица Константине Гамсахурдиа",
  },
  nikea: { ka: "ნიკეას ქუჩა", en: "Nikea Street", ru: "улица Никеа" },
  // The maps label the street east of ნიკეას „ლომოურის ქუჩა“ too (OSM: ნიკეას I შესახვევი).
  lomouri: { ka: "ლომოურის ქუჩა", en: "Lomouri Street", ru: "улица Ломоури" },
  khakhaleishvili: { ka: "ხახალეიშვილის ქუჩა", en: "Khakhaleishvili Street", ru: "улица Хахалеишвили" },
  cheishvili: { ka: "ჭეიშვილის ქუჩა", en: "Cheishvili Street", ru: "улица Чейшвили" },
  // შ 104; the maps print the place names only.
  road104: {
    ka: "ქუთაისი–გეგუთი–საყულია–ბაში–იანეთის გზა",
    en: "Kutaisi–Geguti–Saqulia–Bashi–Ianeti road",
    ru: "дорога Кутаиси — Гегути — Сакулия — Баши — Ианети",
  },
  bypass: { ka: "ქუთაისის შემოვლითი გზა", en: "Kutaisi bypass road", ru: "объездная дорога Кутаиси" },
} satisfies Record<string, Street>;

const TELAVI = {
  alazani: { ka: "ალაზნის გამზირი", en: "Alazani Avenue", ru: "проспект Алазани" },
  // West of ალაზნის, maps 1–2 print „ვაზიანი–გომბორი–თელავის გზატკეცილი“; maps 3, 6, 7 and OSM say აღმაშენებლის ქუჩა.
  aghmashenebeli: { ka: "აღმაშენებლის ქუჩა", en: "Aghmashenebeli Street", ru: "улица Агмашенебели" },
  // Map 5 repeats the აღმაშენებლის label on this street; OSM (with address data) names it ჭავჭავაძის გამზირი.
  chavchavadze: { ka: "ჭავჭავაძის გამზირი", en: "Chavchavadze Avenue", ru: "проспект Чавчавадзе" },
  archil2: { ka: "არჩილ II-ის ქუჩა", en: "Archil II Street", ru: "улица Арчила II" },
  ketevanTsamebuli: { ka: "ქეთევან წამებულის ქუჩა", en: "Ketevan Tsamebuli Street", ru: "улица Кетеван Цамебули" },
  erekle2: { ka: "ერეკლე II-ის ქუჩა", en: "Erekle II Street", ru: "улица Эрекле II" },
  rustaveli: { ka: "რუსთაველის ქუჩა", en: "Rustaveli Street", ru: "улица Руставели" },
  saakadze: { ka: "სააკაძის ქუჩა", en: "Saakadze Street", ru: "улица Саакадзе" },
  turdospireli: { ka: "თურდოსპირელის ქუჩა", en: "Turdospireli Street", ru: "улица Турдоспирели" },
  // The road the maps label კურდღელაურის ქუჩა has no name in OSM.
  kurdghelauri: { ka: "კურდღელაურის ქუჩა", en: "Kurdghelauri Street", ru: "улица Курдгелаури" },
  mshvidoba: { ka: "მშვიდობის ქუჩა", en: "Mshvidoba Street", ru: "улица Мшвидоба" },
  // The maps label the whole stretch this way; OSM calls ~400 m of it შოთა რუსთაველის გამზირი.
  tbilisiHighway: { ka: "თბილისის გზატკეცილი", en: "Tbilisi Highway", ru: "Тбилисское шоссе" },
  sadguri: { ka: "სადგურის ქუჩა", en: "Sadguri Street", ru: "улица Садгури" },
  kavkasioni: { ka: "კავკასიონის ქუჩა", en: "Kavkasioni Street", ru: "улица Кавкасиони" },
  // The short link between კავკასიონის and the agency: only map 3 labels it, too blurred to read; the name is OSM's.
  sekhniashvili: { ka: "სეხნიაშვილის ქუჩა", en: "Sekhniashvili Street", ru: "улица Сехниашвили" },
  // Map 6 prints „იოსებ ნონეშვილის ქუჩა“; the road has no name in OSM.
  noneshvili: { ka: "ნონეშვილის ქუჩა", en: "Noneshvili Street", ru: "улица Нонешвили" },
  // Map 7 prints „ვაზიანი-გომბორი-თელავი საავტომობილო გზა“ (OSM: თბილისის ქუჩა, შ 38).
  vazianiRoad: {
    ka: "ვაზიანი–გომბორი–თელავის გზა",
    en: "Vaziani–Gombori–Telavi road",
    ru: "дорога Вазиани — Гомбори — Телави",
  },
} satisfies Record<string, Street>;

// First names kept where the town has another street with the same surname (ბაქრაძის, დოლიძის, ერისთავის).
const OZURGETI = {
  besiki: { ka: "ბესიკის ქუჩა", en: "Besiki Street", ru: "улица Бесики" },
  aghmashenebeli: { ka: "აღმაშენებლის ქუჩა", en: "Aghmashenebeli Street", ru: "улица Агмашенебели" },
  // The maps print „არკადი ხინთიბიძის ქუჩა“; OSM still has the old name, ნემიროვიჩ-დანჩენკოს ქუჩა.
  khintibidze: { ka: "ხინთიბიძის ქუჩა", en: "Khintibidze Street", ru: "улица Хинтибидзе" },
  rustaveli: { ka: "რუსთაველის ქუჩა", en: "Rustaveli Street", ru: "улица Руставели" },
  akakiBakradze: { ka: "აკაკი ბაქრაძის ქუჩა", en: "Akaki Bakradze Street", ru: "улица Акакия Бакрадзе" },
  guramishvili: { ka: "გურამიშვილის ქუჩა", en: "Guramishvili Street", ru: "улица Гурамишвили" },
  chavchavadze: { ka: "ჭავჭავაძის ქუჩა", en: "Chavchavadze Street", ru: "улица Чавчавадзе" },
  viktorDolidze: { ka: "ვიქტორ დოლიძის ქუჩა", en: "Viktor Dolidze Street", ru: "улица Виктора Долидзе" },
  tornikeEristavi: { ka: "თორნიკე ერისთავის ქუჩა", en: "Tornike Eristavi Street", ru: "улица Торнике Эристави" },
  april9: { ka: "9 აპრილის ქუჩა", en: "9th of April Street", ru: "улица 9 Апреля" },
  petritsi: { ka: "პეტრიწის ქუჩა", en: "Petritsi Street", ru: "улица Петрици" },
  javakhishvili: { ka: "ჯავახიშვილის ქუჩა", en: "Javakhishvili Street", ru: "улица Джавахишвили" },
} satisfies Record<string, Street>;

const ZUGDIDI = {
  khubulava: { ka: "ხუბულავას ქუჩა", en: "Khubulava Street", ru: "улица Хубулава" },
  baramia: { ka: "ბარამიას ქუჩა", en: "Baramia Street", ru: "улица Барамия" },
  // First name kept: the town also has ზვიად გამსახურდიას streets.
  gamsakhurdia: {
    ka: "კონსტანტინე გამსახურდიას ქუჩა",
    en: "Konstantine Gamsakhurdia Street",
    ru: "улица Константине Гамсахурдиа",
  },
  redCross: { ka: "წითელი ჯვრის ქუჩა", en: "Red Cross Street", ru: "улица Красного Креста" },
  // As the maps print it; OSM calls this stretch დავით აღმაშენებლის ქუჩა.
  highway: {
    ka: "თბილისი–სენაკი–ლესელიძის მაგისტრალი",
    en: "Tbilisi–Senaki–Leselidze highway",
    ru: "трасса Тбилиси — Сенаки — Леселидзе",
  },
  rustaveli: { ka: "რუსთაველის ქუჩა", en: "Rustaveli Street", ru: "улица Руставели" },
  tamarMepe: { ka: "თამარ მეფის ქუჩა", en: "Tamar Mepe Street", ru: "улица Тамар Мепе" },
} satisfies Record<string, Street>;

// „დემეტრე“ stays because „თავდადებული“ is a king's epithet, like „თამარ მეფის“; „ივანე“ and the Khimshiashvilis' first
// names tell apart streets with the same surname.
const BATUMI = {
  orbeliani: { ka: "ორბელიანის ქუჩა", en: "Orbeliani Street", ru: "улица Орбелиани" },
  shartava: { ka: "შარტავას გამზირი", en: "Shartava Avenue", ru: "проспект Шартава" },
  pushkin: { ka: "პუშკინის ქუჩა", en: "Pushkin Street", ru: "улица Пушкина" },
  demetreTavdadebuli: {
    ka: "დემეტრე თავდადებულის ქუჩა",
    en: "Demetre Tavdadebuli Street",
    ru: "улица Деметре Тавдадебули",
  },
  bagrationi: { ka: "ბაგრატიონის ქუჩა", en: "Bagrationi Street", ru: "улица Багратиони" },
  sherifKhimshiashvili: {
    ka: "შერიფ ხიმშიაშვილის ქუჩა",
    en: "Sherif Khimshiashvili Street",
    ru: "улица Шерифа Химшиашвили",
  },
  selimKhimshiashvili: {
    ka: "სელიმ ხიმშიაშვილის ქუჩა",
    en: "Selim Khimshiashvili Street",
    ru: "улица Селима Химшиашвили",
  },
  kaczynski: { ka: "კაჩინსკების ქუჩა", en: "Kaczynski Street", ru: "улица Качиньских" },
  leonidze: { ka: "ლეონიძის ქუჩა", en: "Leonidze Street", ru: "улица Леонидзе" },
  tabidze: { ka: "ტაბიძის ქუჩა", en: "Tabidze Street", ru: "улица Табидзе" },
  aghmashenebeli: { ka: "აღმაშენებლის ქუჩა", en: "Aghmashenebeli Street", ru: "улица Агмашенебели" },
  abuseridze: { ka: "აბუსერისძის ქუჩა", en: "Abuseridze Street", ru: "улица Абусеридзе" },
  ivaneJavakhishvili: {
    ka: "ივანე ჯავახიშვილის ქუჩა",
    en: "Ivane Javakhishvili Street",
    ru: "улица Иване Джавахишвили",
  },
  melikishvili: { ka: "მელიქიშვილის ქუჩა", en: "Melikishvili Street", ru: "улица Меликишвили" },
} satisfies Record<string, Street>;

const SACHKHERE = {
  // As the maps print it on both sides of town; OSM names the stretch inside town კოსტავას / თამარ მეფის ქუჩა.
  highway: {
    ka: "გომი–საჩხერე–ჭიათურა–ზესტაფონის გზატკეცილი",
    en: "Gomi–Sachkhere–Chiatura–Zestaponi highway",
    ru: "трасса Гоми — Сачхере — Чиатура — Зестафони",
  },
  // The street going north from the highway, not the stretch of the highway OSM also calls კოსტავას.
  kostava: { ka: "კოსტავას ქუჩა", en: "Kostava Street", ru: "улица Костава" },
  tavisupleba: { ka: "თავისუფლების ქუჩა", en: "Tavisupleba Street", ru: "улица Тависуплеба" },
  machavariani: { ka: "მაჭავარიანის ქუჩა", en: "Machavariani Street", ru: "улица Мачавариани" },
  leselidze: { ka: "ლესელიძის ქუჩა", en: "Leselidze Street", ru: "улица Леселидзе" },
  sanapiro: { ka: "სანაპიროს ქუჩა", en: "Sanapiro Street", ru: "улица Санапиро" },
  durmishidze: { ka: "დურმიშიძის ქუჩა", en: "Durmishidze Street", ru: "улица Дурмишидзе" },
} satisfies Record<string, Street>;

// First names stay where the town has another street with the same surname (სარგის ჯაყელის, ივანე ახალციხელის,
// გრიგოლ ორბელიანის).
const AKHALTSIKHE = {
  bekaJaqeli: { ka: "ბექა ჯაყელის ქუჩა", en: "Beka Jaqeli Street", ru: "улица Беки Джакели" },
  rustaveli: { ka: "რუსთაველის ქუჩა", en: "Rustaveli Street", ru: "улица Руставели" },
  sulkhanSabaOrbeliani: {
    ka: "სულხან-საბა ორბელიანის ქუჩა",
    en: "Sulkhan-Saba Orbeliani Street",
    ru: "улица Сулхан-Саба Орбелиани",
  },
  kostava: { ka: "კოსტავას ქუჩა", en: "Kostava Street", ru: "улица Костава" },
  ketskhoveli: { ka: "კეცხოველის ქუჩა", en: "Ketskhoveli Street", ru: "улица Кецховели" },
  shalvaAkhaltsikheli: {
    ka: "შალვა ახალციხელის ქუჩა",
    en: "Shalva Akhaltsikheli Street",
    ru: "улица Шалвы Ахалцихели",
  },
  didimamishvili: { ka: "დიდიმამიშვილის ქუჩა", en: "Didimamishvili Street", ru: "улица Дидимамишвили" },
  // Maps 4 and 6 also print it on the road north-east of ბექა ჯაყელის, which OSM calls დავით აღმაშენებლის ქუჩა (ს 8).
  tamarashvili: { ka: "თამარაშვილის ქუჩა", en: "Tamarashvili Street", ru: "улица Тамарашвили" },
  april9: { ka: "9 აპრილის ქუჩა", en: "9th of April Street", ru: "улица 9 Апреля" },
  natenadze: { ka: "ნათენაძის ქუჩა", en: "Natenadze Street", ru: "улица Натенадзе" },
  aspindza: { ka: "ასპინძის ქუჩა", en: "Aspindza Street", ru: "улица Аспиндза" },
  // The maps print „ხაშური-ახალციხე-ვალე“ where OSM still says აბასთუმნის გზატკეცილი (the same road, ს 8).
  highway: {
    ka: "ხაშური–ახალციხე–ვალეს გზატკეცილი",
    en: "Khashuri–Akhaltsikhe–Vale highway",
    ru: "трасса Хашури — Ахалцихе — Вале",
  },
  batumiHighway: {
    ka: "ბათუმი–ახალციხის გზატკეცილი",
    en: "Batumi–Akhaltsikhe highway",
    ru: "трасса Батуми — Ахалцихе",
  },
} satisfies Record<string, Street>;

// „დემეტრე“, „პეტრე“ and „ერეკლე“ stay: თავდადებული, იბერი and მეორე are an epithet or a regnal number,
// like „თამარ მეფის“.
const POTI = {
  chavchavadze: { ka: "ჭავჭავაძის ქუჩა", en: "Chavchavadze Street", ru: "улица Чавчавадзе" },
  samegrelo: { ka: "სამეგრელოს ქუჩა", en: "Samegrelo Street", ru: "улица Самегрело" },
  gegidze: { ka: "გეგიძის ქუჩა", en: "Gegidze Street", ru: "улица Гегидзе" },
  gorgasali: { ka: "გორგასლის ქუჩა", en: "Gorgasali Street", ru: "улица Горгасали" },
  aghmashenebeli: { ka: "აღმაშენებლის ქუჩა", en: "Aghmashenebeli Street", ru: "улица Агмашенебели" },
  tamarMepe: { ka: "თამარ მეფის ქუჩა", en: "Tamar Mepe Street", ru: "улица Тамар Мепе" },
  // Named after the city; OSM only transliterates it („Berdianski Street“, „улица Бердянского“).
  berdyansk: { ka: "ბერდიანსკის ქუჩა", en: "Berdyansk Street", ru: "Бердянская улица" },
  demetreTavdadebuli: {
    ka: "დემეტრე თავდადებულის ქუჩა",
    en: "Demetre Tavdadebuli Street",
    ru: "улица Деметре Тавдадебули",
  },
  rustaveliCircle: { ka: "რუსთაველის რკალი", en: "Rustaveli Circle", ru: "кольцо Руставели" },
  nikoladze: { ka: "ნიკოლაძის სანაპირო", en: "Nikoladze Embankment", ru: "набережная Николадзе" },
  chkheidze: { ka: "ჩხეიძის ქუჩა", en: "Chkheidze Street", ru: "улица Чхеидзе" },
  rekvava: { ka: "რეკვავას ქუჩა", en: "Rekvava Street", ru: "улица Реквава" },
  april9: { ka: "9 აპრილის ხეივანი", en: "9th of April Alley", ru: "аллея 9 Апреля" },
  dumbadze: { ka: "დუმბაძის ქუჩა", en: "Dumbadze Street", ru: "улица Думбадзе" },
  vazhaPshavela: { ka: "ვაჟა-ფშაველას ქუჩა", en: "Vazha-Pshavela Street", ru: "улица Важа-Пшавела" },
  petreIberi: { ka: "პეტრე იბერის ქუჩა", en: "Petre Iberi Street", ru: "улица Петре Ибери" },
  // The maps print „ერეკლე II-ის ქუჩა“; OSM only transliterates the en/ru names („Erekle Meori“).
  erekleII: { ka: "ერეკლე მეორის ქუჩა", en: "Erekle II Street", ru: "улица Ираклия II" },
  pushkin: { ka: "პუშკინის ქუჩა", en: "Pushkin Street", ru: "улица Пушкина" },
  shevchenko: { ka: "შევჩენკოს ქუჩა", en: "Shevchenko Street", ru: "улица Шевченко" },
  // Poti also has შალვა გაბუნიას and ბაჩუკი კოკაიას streets.
  androGabunia: { ka: "ანდრო გაბუნიას ქუჩა", en: "Andro Gabunia Street", ru: "улица Андро Габуния" },
  kldiashvili: { ka: "კლდიაშვილის ქუჩა", en: "Kldiashvili Street", ru: "улица Клдиашвили" },
  saakadze: { ka: "სააკაძის ქუჩა", en: "Saakadze Street", ru: "улица Саакадзе" },
  // The map prints „ჭავჭავაძის ჩიხი“; OSM numbers the four lanes, and this one is IV.
  chavchavadzeLane4: { ka: "ჭავჭავაძის IV ჩიხი", en: "Chavchavadze 4th Dead End", ru: "4-й тупик Чавчавадзе" },
  // From ხობის ქუჩა to the Rioni bridge, as maps 4–5 and OSM have it; only map 11 prints „გურიის ქუჩა“ on its far part.
  grigolKokaia: { ka: "გრიგოლ კოკაიას ხეივანი", en: "Grigol Kokaia Alley", ru: "аллея Григола Кокаия" },
  khobi: { ka: "ხობის ქუჩა", en: "Khobi Street", ru: "улица Хоби" },
  larnaka: { ka: "ლარნაკას ქუჩა", en: "Larnaka Street", ru: "улица Ларнака" },
  march8: { ka: "8 მარტის ქუჩა", en: "8th of March Street", ru: "улица 8 Марта" },
  // The maps print „აკაკის ქუჩა“; OSM has the full name.
  akakiTsereteli: { ka: "აკაკი წერეთლის ქუჩა", en: "Akaki Tsereteli Street", ru: "улица Акакия Церетели" },
  stGeorge: { ka: "წმინდა გიორგის ქუჩა", en: "St. George Street", ru: "улица Святого Георгия" },
  // Maps 4–5 print it on the road past the Rioni bridge.
  senakiHighway: {
    ka: "სენაკი–ფოთი–სარფის მაგისტრალი",
    en: "Senaki–Poti–Sarpi highway",
    ru: "трасса Сенаки — Поти — Сарпи",
  },
} satisfies Record<string, Street>;

/**
 * Street lists per city and route number. Read 2026-12-11/12 (Gori, Rustavi, Kutaisi, Telavi, Ozurgeti, Zugdidi,
 * Batumi, Sachkhere, Akhaltsikhe, Poti); method and open points in `plans/city-routes-data.md` → "Street descriptions".
 * A route without a list shows no line.
 */
export const ROUTE_STREETS: Partial<Record<string, Record<number, RouteStreets>>> = {
  gori: {
    1: {
      mapDate: "2026-10-27",
      streets: [
        GORI.sukhishvili,
        GORI.tbilisi,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.guramishvili,
        GORI.amilakhvari,
        GORI.samepo,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.parnavazi,
        GORI.sukhishvili,
      ],
    },
    2: {
      mapDate: "2026-10-27",
      streets: [
        GORI.sukhishvili,
        GORI.tbilisi,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.guramishvili,
        GORI.barnovi,
        GORI.romelashvili,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        GORI.sukhishvili,
        GORI.aghmashenebeli,
        GORI.tamarMepe,
        GORI.stalin,
        GORI.kutaisi,
        GORI.stalin,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        GORI.sukhishvili,
        GORI.aghmashenebeli,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.barnovi,
        GORI.guramishvili,
        GORI.tamarMepe,
        GORI.samepo,
        GORI.chavchavadze,
        GORI.stalin,
        GORI.tamarMepe,
        GORI.aghmashenebeli,
        GORI.sukhishvili,
      ],
    },
  },
  rustavi: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.lomouri,
        RUSTAVI.megobroba,
        RUSTAVI.tsurtaveli,
        RUSTAVI.tbilisi,
        RUSTAVI.highway,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [RUSTAVI.highway, RUSTAVI.lomouri, RUSTAVI.megobroba, RUSTAVI.shartava, RUSTAVI.highway],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.tbilisi,
        RUSTAVI.tsurtaveli,
        RUSTAVI.megobroba,
        RUSTAVI.shartava,
        RUSTAVI.highway,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.lomouri,
        RUSTAVI.megobroba,
        RUSTAVI.paliashvili,
        RUSTAVI.tbilisi,
        RUSTAVI.highway,
      ],
    },
    5: {
      mapDate: "2026-07-21",
      // Loop order from OSM one-way streets (ბარათაშვილის north since 2018, მეტალურგების west since 2019).
      streets: [
        RUSTAVI.highway,
        RUSTAVI.tbilisi,
        RUSTAVI.tsurtaveli,
        RUSTAVI.kostava,
        RUSTAVI.baratashvili,
        RUSTAVI.metallurgists,
        RUSTAVI.kostava,
        RUSTAVI.tsurtaveli,
        RUSTAVI.tbilisi,
        RUSTAVI.highway,
      ],
    },
    6: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.tbilisi,
        RUSTAVI.paliashvili,
        RUSTAVI.megobroba,
        RUSTAVI.shartava,
        RUSTAVI.highway,
      ],
    },
    7: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.tbilisi,
        RUSTAVI.tsurtaveli,
        RUSTAVI.kostava,
        RUSTAVI.nikoladze,
        RUSTAVI.kostava,
        RUSTAVI.tsurtaveli,
        RUSTAVI.tbilisi,
        RUSTAVI.highway,
      ],
    },
    8: {
      mapDate: "2026-07-21",
      streets: [
        RUSTAVI.highway,
        RUSTAVI.tbilisi,
        RUSTAVI.tsurtaveli,
        RUSTAVI.kostava,
        RUSTAVI.nikoladze,
        RUSTAVI.kostava,
        RUSTAVI.tavgorashvili,
        RUSTAVI.marjanishvili,
        RUSTAVI.kldiashvili,
        RUSTAVI.paliashvili,
        RUSTAVI.tbilisi,
        RUSTAVI.highway,
      ],
    },
    9: { mapDate: "2026-07-21", streets: [RUSTAVI.highway, RUSTAVI.bypass, RUSTAVI.highway] },
    // A single street on purpose: the map drives only the highway, out and back.
    10: { mapDate: "2026-07-21", streets: [RUSTAVI.highway] },
  },
  kutaisi: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.gugunava,
        KUTAISI.chavchavadze,
        KUTAISI.tabukashvili,
        KUTAISI.otskheli,
        KUTAISI.gamsakhurdia,
        KUTAISI.chavchavadze,
        KUTAISI.nikea,
        KUTAISI.lomouri,
        KUTAISI.gamsakhurdia,
        KUTAISI.chavchavadze,
        KUTAISI.gugunava,
        KUTAISI.sulkhanSaba,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.gugunava,
        KUTAISI.chavchavadze,
        KUTAISI.tabukashvili,
        KUTAISI.otskheli,
        KUTAISI.gamsakhurdia,
        KUTAISI.chavchavadze,
        KUTAISI.lomouri,
        KUTAISI.nikea,
        KUTAISI.chavchavadze,
        KUTAISI.gugunava,
        KUTAISI.sulkhanSaba,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.gugunava,
        KUTAISI.chavchavadze,
        KUTAISI.tabukashvili,
        KUTAISI.otskheli,
        KUTAISI.gamsakhurdia,
        KUTAISI.chavchavadze,
        KUTAISI.gugunava,
        KUTAISI.sulkhanSaba,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.gugunava,
        KUTAISI.chavchavadze,
        KUTAISI.tabukashvili,
        KUTAISI.otskheli,
        KUTAISI.lomouri,
        KUTAISI.nikea,
        KUTAISI.chavchavadze,
        KUTAISI.gugunava,
        KUTAISI.sulkhanSaba,
      ],
    },
    5: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.khakhaleishvili,
        KUTAISI.cheishvili,
        KUTAISI.road104,
        KUTAISI.bypass,
        KUTAISI.road104,
        KUTAISI.cheishvili,
        KUTAISI.khakhaleishvili,
        KUTAISI.sulkhanSaba,
      ],
    },
    6: {
      mapDate: "2026-07-21",
      streets: [
        KUTAISI.sulkhanSaba,
        KUTAISI.khakhaleishvili,
        KUTAISI.cheishvili,
        KUTAISI.road104,
        KUTAISI.bypass,
        KUTAISI.road104,
        KUTAISI.cheishvili,
        KUTAISI.khakhaleishvili,
        KUTAISI.sulkhanSaba,
      ],
    },
  },
  // №3 and №6 have no line yet: labels unreadable on the map (open in plans/city-routes-data.md).
  telavi: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.aghmashenebeli,
        TELAVI.archil2,
        TELAVI.chavchavadze,
        TELAVI.ketevanTsamebuli,
        TELAVI.erekle2,
        TELAVI.rustaveli,
        TELAVI.erekle2,
        TELAVI.saakadze,
        TELAVI.alazani,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.aghmashenebeli,
        TELAVI.rustaveli,
        TELAVI.aghmashenebeli,
        TELAVI.chavchavadze,
        TELAVI.turdospireli,
        TELAVI.aghmashenebeli,
        TELAVI.alazani,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.kurdghelauri,
        TELAVI.mshvidoba,
        TELAVI.tbilisiHighway,
        TELAVI.rustaveli,
        TELAVI.aghmashenebeli,
        TELAVI.chavchavadze,
        TELAVI.turdospireli,
        TELAVI.aghmashenebeli,
        TELAVI.kavkasioni,
        TELAVI.sekhniashvili,
        TELAVI.alazani,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.kurdghelauri,
        TELAVI.mshvidoba,
        TELAVI.tbilisiHighway,
        TELAVI.rustaveli,
        TELAVI.erekle2,
        TELAVI.saakadze,
        TELAVI.alazani,
      ],
    },
    5: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.aghmashenebeli,
        TELAVI.rustaveli,
        TELAVI.tbilisiHighway,
        TELAVI.rustaveli,
        TELAVI.chavchavadze,
        TELAVI.alazani,
      ],
    },
    6: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.alazani,
        TELAVI.kurdghelauri,
        TELAVI.sadguri,
        TELAVI.noneshvili,
        TELAVI.tbilisiHighway,
        TELAVI.mshvidoba,
        TELAVI.kurdghelauri,
        TELAVI.alazani,
        TELAVI.sekhniashvili,
        TELAVI.kavkasioni,
        TELAVI.aghmashenebeli,
        TELAVI.kavkasioni,
        TELAVI.sekhniashvili,
      ],
    },
    7: {
      mapDate: "2026-07-21",
      streets: [
        TELAVI.sekhniashvili,
        TELAVI.kavkasioni,
        TELAVI.aghmashenebeli,
        TELAVI.vazianiRoad,
        TELAVI.aghmashenebeli,
        TELAVI.kavkasioni,
        TELAVI.sekhniashvili,
        TELAVI.alazani,
        TELAVI.kurdghelauri,
        TELAVI.sadguri,
        TELAVI.kurdghelauri,
        TELAVI.alazani,
      ],
    },
  },
  ozurgeti: {
    3: {
      mapDate: "2026-07-21",
      streets: [
        OZURGETI.besiki,
        OZURGETI.aghmashenebeli,
        OZURGETI.khintibidze,
        OZURGETI.rustaveli,
        OZURGETI.akakiBakradze,
        OZURGETI.aghmashenebeli,
        OZURGETI.guramishvili,
        OZURGETI.rustaveli,
        OZURGETI.chavchavadze,
        OZURGETI.viktorDolidze,
        OZURGETI.tornikeEristavi,
        OZURGETI.april9,
        OZURGETI.petritsi,
        OZURGETI.chavchavadze,
        OZURGETI.aghmashenebeli,
        OZURGETI.javakhishvili,
        OZURGETI.rustaveli,
        OZURGETI.khintibidze,
        OZURGETI.aghmashenebeli,
        OZURGETI.besiki,
      ],
    },
  },
  zugdidi: {
    1: {
      mapDate: "2026-07-21",
      streets: [ZUGDIDI.khubulava, ZUGDIDI.rustaveli, ZUGDIDI.tamarMepe, ZUGDIDI.rustaveli, ZUGDIDI.khubulava],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        ZUGDIDI.khubulava,
        ZUGDIDI.baramia,
        ZUGDIDI.gamsakhurdia,
        ZUGDIDI.rustaveli,
        ZUGDIDI.gamsakhurdia,
        ZUGDIDI.redCross,
        ZUGDIDI.highway,
        ZUGDIDI.khubulava,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        ZUGDIDI.khubulava,
        ZUGDIDI.rustaveli,
        ZUGDIDI.tamarMepe,
        ZUGDIDI.rustaveli,
        ZUGDIDI.khubulava,
        ZUGDIDI.baramia,
        ZUGDIDI.gamsakhurdia,
        ZUGDIDI.redCross,
        ZUGDIDI.highway,
        ZUGDIDI.khubulava,
      ],
    },
  },
  batumi: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        BATUMI.orbeliani,
        BATUMI.shartava,
        BATUMI.pushkin,
        BATUMI.demetreTavdadebuli,
        BATUMI.bagrationi,
        BATUMI.shartava,
        BATUMI.orbeliani,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        BATUMI.orbeliani,
        BATUMI.shartava,
        BATUMI.sherifKhimshiashvili,
        BATUMI.kaczynski,
        BATUMI.sherifKhimshiashvili,
        BATUMI.shartava,
        BATUMI.orbeliani,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        BATUMI.orbeliani,
        BATUMI.leonidze,
        BATUMI.tabidze,
        BATUMI.aghmashenebeli,
        BATUMI.bagrationi,
        BATUMI.shartava,
        BATUMI.abuseridze,
        BATUMI.ivaneJavakhishvili,
        BATUMI.pushkin,
        BATUMI.melikishvili,
        BATUMI.bagrationi,
        BATUMI.selimKhimshiashvili,
        BATUMI.orbeliani,
      ],
    },
  },
  sachkhere: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        SACHKHERE.highway,
        SACHKHERE.sanapiro,
        SACHKHERE.highway,
        SACHKHERE.machavariani,
        SACHKHERE.tavisupleba,
        SACHKHERE.kostava,
        SACHKHERE.highway,
        SACHKHERE.durmishidze,
        SACHKHERE.highway,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        SACHKHERE.highway,
        SACHKHERE.durmishidze,
        SACHKHERE.highway,
        SACHKHERE.machavariani,
        SACHKHERE.leselidze,
        SACHKHERE.sanapiro,
        SACHKHERE.highway,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        SACHKHERE.highway,
        SACHKHERE.durmishidze,
        SACHKHERE.tavisupleba,
        SACHKHERE.machavariani,
        SACHKHERE.leselidze,
        SACHKHERE.sanapiro,
        SACHKHERE.highway,
        SACHKHERE.machavariani,
        SACHKHERE.highway,
        SACHKHERE.durmishidze,
        SACHKHERE.kostava,
        SACHKHERE.highway,
      ],
    },
    // A single street on purpose: the map drives only the highway through town, out and back.
    4: { mapDate: "2026-07-21", streets: [SACHKHERE.highway] },
  },
  akhaltsikhe: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.sulkhanSabaOrbeliani,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.ketskhoveli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.shalvaAkhaltsikheli,
        AKHALTSIKHE.didimamishvili,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.batumiHighway,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.april9,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.ketskhoveli,
        AKHALTSIKHE.natenadze,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.batumiHighway,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.batumiHighway,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.didimamishvili,
        AKHALTSIKHE.shalvaAkhaltsikheli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.aspindza,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.ketskhoveli,
        AKHALTSIKHE.natenadze,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
    5: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.batumiHighway,
        AKHALTSIKHE.highway,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.ketskhoveli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.april9,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
    6: {
      mapDate: "2026-07-21",
      streets: [
        AKHALTSIKHE.bekaJaqeli,
        AKHALTSIKHE.tamarashvili,
        AKHALTSIKHE.kostava,
        AKHALTSIKHE.didimamishvili,
        AKHALTSIKHE.shalvaAkhaltsikheli,
        AKHALTSIKHE.rustaveli,
        AKHALTSIKHE.april9,
        AKHALTSIKHE.bekaJaqeli,
      ],
    },
  },
  poti: {
    1: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.khobi,
        POTI.grigolKokaia,
        POTI.larnaka,
        POTI.march8,
        POTI.akakiTsereteli,
        POTI.rustaveliCircle,
        POTI.aghmashenebeli,
        POTI.gorgasali,
        POTI.gegidze,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    2: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.khobi,
        POTI.grigolKokaia,
        POTI.larnaka,
        POTI.march8,
        POTI.stGeorge,
        POTI.rustaveliCircle,
        POTI.aghmashenebeli,
        POTI.gegidze,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    3: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.rekvava,
        POTI.nikoladze,
        POTI.aghmashenebeli,
        POTI.rustaveliCircle,
        POTI.akakiTsereteli,
        POTI.march8,
        POTI.larnaka,
        POTI.grigolKokaia,
        POTI.khobi,
        POTI.chavchavadze,
      ],
    },
    4: {
      mapDate: "2026-07-21",
      streets: [
        POTI.saakadze,
        POTI.khobi,
        POTI.samegrelo,
        POTI.khobi,
        POTI.grigolKokaia,
        POTI.senakiHighway,
        POTI.grigolKokaia,
        POTI.khobi,
        POTI.chavchavadze,
        POTI.chavchavadzeLane4,
        POTI.saakadze,
      ],
    },
    5: {
      mapDate: "2026-07-21",
      streets: [
        POTI.saakadze,
        POTI.chavchavadzeLane4,
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.khobi,
        POTI.grigolKokaia,
        POTI.senakiHighway,
        POTI.grigolKokaia,
        POTI.khobi,
        POTI.saakadze,
      ],
    },
    6: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.gegidze,
        POTI.gorgasali,
        POTI.aghmashenebeli,
        POTI.tamarMepe,
        POTI.berdyansk,
        POTI.demetreTavdadebuli,
        POTI.aghmashenebeli,
        POTI.rustaveliCircle,
        POTI.aghmashenebeli,
        POTI.nikoladze,
        POTI.chkheidze,
        POTI.rekvava,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    7: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.gegidze,
        POTI.gorgasali,
        POTI.april9,
        POTI.dumbadze,
        POTI.vazhaPshavela,
        POTI.nikoladze,
        POTI.aghmashenebeli,
        POTI.april9,
        POTI.gorgasali,
        POTI.gegidze,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    8: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.rekvava,
        POTI.chkheidze,
        POTI.nikoladze,
        POTI.demetreTavdadebuli,
        POTI.petreIberi,
        POTI.erekleII,
        POTI.berdyansk,
        POTI.pushkin,
        POTI.shevchenko,
        POTI.erekleII,
        POTI.petreIberi,
        POTI.demetreTavdadebuli,
        POTI.nikoladze,
        POTI.chkheidze,
        POTI.rekvava,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    9: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.rekvava,
        POTI.chkheidze,
        POTI.nikoladze,
        POTI.demetreTavdadebuli,
        POTI.androGabunia,
        POTI.dumbadze,
        POTI.petreIberi,
        POTI.gorgasali,
        POTI.gegidze,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    10: {
      mapDate: "2026-07-21",
      streets: [
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.gegidze,
        POTI.gorgasali,
        POTI.kldiashvili,
        POTI.tamarMepe,
        POTI.berdyansk,
        POTI.pushkin,
        POTI.shevchenko,
        POTI.demetreTavdadebuli,
        POTI.nikoladze,
        POTI.chkheidze,
        POTI.rekvava,
        POTI.samegrelo,
        POTI.chavchavadze,
      ],
    },
    11: {
      mapDate: "2026-07-21",
      streets: [
        POTI.saakadze,
        POTI.chavchavadzeLane4,
        POTI.chavchavadze,
        POTI.samegrelo,
        POTI.khobi,
        POTI.grigolKokaia,
        POTI.khobi,
        POTI.chavchavadze,
        POTI.chavchavadzeLane4,
        POTI.saakadze,
      ],
    },
  },
};

/** One route's streets as „A → B → C“ in the page's language (Georgian for an unknown locale), or undefined when not read yet. */
export function routeStreetLine(city: string, no: number, locale: string): string | undefined {
  const lang = routing.locales.find((l) => l === locale) ?? routing.defaultLocale;
  return ROUTE_STREETS[city]?.[no]?.streets.map((street) => street[lang]).join(" → ");
}
