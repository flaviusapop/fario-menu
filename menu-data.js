/* Fario Restaurant — bilingual menu data (single source of truth).
   Transcribed from the official 2025 PDF (see fario-menu.md).
   Prices in lei (RON). Allergen codes a1–a12 -> see ALLERGENS legend.
   Each item carries RO + EN fields: name/nameEn, desc/descEn.
   "*" = produs congelat / frozen product. */

const RESTAURANT = {
  name: "Fario",
  tagline: {
    ro: "Bucătărie cu suflet · Gusturi curate · Experiențe memorabile",
    en: "Cooking with soul · Clean flavours · Memorable experiences"
  },
  address: "Strada Principală 310A, Bunești, jud. Cluj",
  phones: ["0264 212 425", "0722 845 149"],
  reservePhone: "0722 845 149", // mobile — used for the click-to-call reservation button
  web: "www.fario.ro",
  webUrl: "https://www.fario.ro",
  facebook: "https://facebook.com/fariorestaurant",
  // Google rating — values are from Google (via RestaurantGuru). Update periodically; there is no API key.
  rating: { value: 4.5, count: 2697 },
  maps: {
    // turn-by-turn directions to the restaurant pin (opens the Maps app on mobile)
    directions: "https://www.google.com/maps/dir/?api=1&destination=47.0563818%2C23.9038576",
    // the place page (reviews) — clicking the stars opens this
    place: "https://www.google.com/maps/place/Fario+Restaurant/@47.0563818,23.9012827,17z/data=!3m1!4b1!4m6!3m5!1s0x4749bc2afdfc5627:0x1aac1e3a3f416fb9!8m2!3d47.0563818!4d23.9038576!16s%2Fg%2F11c6thwjpg"
  },
  hours: [
    { days: { ro: "Luni – Joi, Duminică", en: "Mon – Thu, Sun" }, time: "10:00 – 22:00" },
    { days: { ro: "Vineri, Sâmbătă", en: "Fri, Sat" }, time: "10:00 – 22:30" }
  ],
  lastOrder: {
    ro: "Ultima comandă la bucătărie: L–J, D 21:00 · V, S 22:30",
    en: "Last kitchen order: Mon–Thu, Sun 21:00 · Fri, Sat 22:30"
  }
};

/* UI strings */
const I18N = {
  ro: {
    eyebrow: "Restaurant",
    viewMenu: "Vezi meniul ↓",
    allergens: "Alergeni",
    allergensIntro: "Conform Directivei 2000/13/CE. „*” = produs congelat.",
    hours: "Program",
    contact: "Contact",
    online: "Online",
    toTop: "Sus",
    navAria: "Categorii meniu",
    tapAllergen: "Atinge pentru alergeni",
    reviews: "recenzii",
    directions: "Indicații",
    call: "Sună",
    reviewsAria: "Vezi Fario pe Google",
    langName: "Română"
  },
  en: {
    eyebrow: "Restaurant",
    viewMenu: "View menu ↓",
    allergens: "Allergens",
    allergensIntro: "As per Directive 2000/13/EC. “*” = frozen product.",
    hours: "Hours",
    contact: "Contact",
    online: "Online",
    toTop: "Top",
    navAria: "Menu categories",
    tapAllergen: "Tap to reveal allergens",
    reviews: "reviews",
    directions: "Directions",
    call: "Call",
    reviewsAria: "View Fario on Google",
    langName: "English"
  }
};

const LANGUAGES = [
  { code: "ro", label: "RO", name: "Română", flag: "🇷🇴" },
  { code: "en", label: "EN", name: "English", flag: "🇬🇧" }
];

const ALLERGENS = [
  { code: "a1",  ro: "Cereale/lupin cu conținut de gluten", en: "Cereals/lupin containing gluten" },
  { code: "a2",  ro: "Crustacee și produse derivate", en: "Crustaceans and derived products" },
  { code: "a3",  ro: "Ouă și produse derivate", en: "Eggs and derived products" },
  { code: "a4",  ro: "Pește și produse derivate", en: "Fish and derived products" },
  { code: "a5",  ro: "Arahide și produse derivate", en: "Peanuts and derived products" },
  { code: "a6",  ro: "Soia și produse derivate", en: "Soy and derived products" },
  { code: "a7",  ro: "Lapte și produse derivate (inclusiv lactoză)", en: "Milk and dairy (incl. lactose)" },
  { code: "a8",  ro: "Fructe nucifere (migdale, alune, nuci, fistic etc.)", en: "Tree nuts (almonds, hazelnuts, walnuts, pistachio etc.)" },
  { code: "a9",  ro: "Țelină și produse derivate", en: "Celery and derived products" },
  { code: "a10", ro: "Muștar și produse derivate", en: "Mustard and derived products" },
  { code: "a11", ro: "Semințe de susan și produse derivate", en: "Sesame seeds and derived products" },
  { code: "a12", ro: "Dioxid de sulf și sulfiți (>10 mg/kg sau mg/l ca SO₂)", en: "Sulphur dioxide and sulphites (>10 mg/kg or mg/l as SO₂)" }
];

/* Each item: { name, nameEn, desc, descEn, price, allergens, note, noteEn }
   - price: string shown as-is (some are "10 lei / 100 gr")
   - allergens: array of codes (optional)
   - note: short extra line (optional, e.g. "* produs congelat") */
const CATEGORIES = [
  {
    id: "bauturi-calde", name: "Băuturi calde", nameEn: "Hot drinks",
    items: [
      { name: "Espresso", nameEn: "Espresso", desc: "60 ml", descEn: "60 ml", price: "10 lei" },
      { name: "Espresso cu frișcă", nameEn: "Espresso with whipped cream", desc: "120 ml", descEn: "120 ml", price: "13 lei", allergens: ["a7"] },
      { name: "Cappuccino italian", nameEn: "Italian cappuccino", desc: "150 ml", descEn: "150 ml", price: "14 lei", allergens: ["a7"] },
      { name: "Cappuccino vienez", nameEn: "Viennese cappuccino", desc: "150 ml", descEn: "150 ml", price: "15 lei", allergens: ["a7"] },
      { name: "Cappuccino spanish", nameEn: "Spanish cappuccino", desc: "150 ml", descEn: "150 ml", price: "16 lei", allergens: ["a7"] },
      { name: "Cappuccino pistacchio", nameEn: "Pistachio cappuccino", desc: "250 ml", descEn: "250 ml", price: "20 lei", allergens: ["a5", "a7"] },
      { name: "Cappuccino deco", nameEn: "Cappuccino deco", desc: "150 ml", descEn: "150 ml", price: "14 lei", allergens: ["a7"] },
      { name: "Latte macchiato", nameEn: "Latte macchiato", desc: "250 ml", descEn: "250 ml", price: "20 lei", allergens: ["a7"] },
      { name: "Flavoured latte", nameEn: "Flavoured latte", desc: "250 ml · vanilie, ciocolată, cocos, caramel, bezele", descEn: "250 ml · vanilla, chocolate, coconut, caramel, marshmallow", price: "23 lei", allergens: ["a7"] },
      { name: "Spanish latte macchiato", nameEn: "Spanish latte macchiato", desc: "250 ml", descEn: "250 ml", price: "23 lei", allergens: ["a7"] },
      { name: "Classic hot chocolate", nameEn: "Classic hot chocolate", desc: "250 ml · albă sau neagră", descEn: "250 ml · white or dark", price: "21 lei", allergens: ["a7"] },
      { name: "Marshmallow hot chocolate", nameEn: "Marshmallow hot chocolate", desc: "250 ml", descEn: "250 ml", price: "22 lei", allergens: ["a7"] },
      { name: "Paradise hot chocolate", nameEn: "Paradise hot chocolate", desc: "250 ml · ciocolată, lapte, frișcă", descEn: "250 ml · chocolate, milk, whipped cream", price: "22 lei", allergens: ["a7"] },
      { name: "Snickers hot chocolate", nameEn: "Snickers hot chocolate", desc: "250 ml · ciocolată, lapte, alune, caramel, frișcă", descEn: "250 ml · chocolate, milk, nuts, caramel, whipped cream", price: "22 lei", allergens: ["a5", "a7"] },
      { name: "Moca hot chocolate", nameEn: "Mocha hot chocolate", desc: "250 ml · ciocolată, espresso, lapte, frișcă", descEn: "250 ml · chocolate, espresso, milk, whipped cream", price: "22 lei", allergens: ["a7"] },
      { name: "Masala chai latte", nameEn: "Masala chai latte", desc: "250 ml", descEn: "250 ml", price: "21 lei", allergens: ["a7"] },
      { name: "Matcha latte", nameEn: "Matcha latte", desc: "250 ml", descEn: "250 ml", price: "21 lei", allergens: ["a7"] },
      { name: "Ceaiuri", nameEn: "Teas", desc: "250 ml · căpșuni-mentă / rodie-cireșe / negru / verde / alb / rooibos-verde / mentă / mușețel / plante / simfonia fructelor / ghimbir-lemongrass / măr-scorțișoară", descEn: "250 ml · strawberry-mint / pomegranate-cherry / black / green / white / rooibos-green / mint / chamomile / herbal / fruit symphony / ginger-lemongrass / apple-cinnamon", price: "17 lei" },
      { name: "Ceai „Vis de iarnă”", nameEn: "“Winter Dream” tea", desc: "350 ml · lămâie, portocală, ghimbir, miere, scorțișoară", descEn: "350 ml · lemon, orange, ginger, honey, cinnamon", price: "22 lei" },
      { name: "Vin fiert cu mirodenii și scorțișoară", nameEn: "Mulled wine with spices and cinnamon", desc: "250 ml · vin, scorțișoară, portocale", descEn: "250 ml · wine, cinnamon, orange", price: "22 lei" }
    ]
  },
  {
    id: "bauturi-reci", name: "Băuturi reci", nameEn: "Cold drinks",
    items: [
      { name: "Limonadă home made", nameEn: "Homemade lemonade", desc: "450 ml · clasică, mentă, ghimbir, căpșuni, zmeură, fructe de pădure, mango, pepene roșu, cireșe, cocos", descEn: "450 ml · classic, mint, ginger, strawberry, raspberry, berries, mango, watermelon, cherry, coconut", price: "19 lei" },
      { name: "Fresh", nameEn: "Fresh juice", desc: "250 ml · portocale, grapefruit, mix", descEn: "250 ml · orange, grapefruit, mix", price: "17 lei" },
      { name: "Pistachio coffee", nameEn: "Pistachio coffee", desc: "espresso, înghețată fistic", descEn: "espresso, pistachio ice cream", price: "21 lei", allergens: ["a7", "a8"] },
      { name: "Snickers coffee", nameEn: "Snickers coffee", desc: "espresso, înghețată caramel, alune zdrobite", descEn: "espresso, caramel ice cream, crushed nuts", price: "21 lei", allergens: ["a7", "a8"] },
      { name: "Ice coffee cream", nameEn: "Ice coffee cream", desc: "350 ml · espresso, lapte rece, înghețată, gheață, frișcă", descEn: "350 ml · espresso, cold milk, ice cream, ice, whipped cream", price: "22 lei", allergens: ["a5", "a7"] }
    ]
  },
  {
    id: "racoritoare", name: "Sucuri & răcoritoare", nameEn: "Sodas",
    items: [
      { name: "Coca-Cola", nameEn: "Coca-Cola", desc: "250 ml", descEn: "250 ml", price: "10 lei" },
      { name: "Coca-Cola Zero", nameEn: "Coca-Cola Zero", desc: "250 ml", descEn: "250 ml", price: "10 lei" },
      { name: "Fanta", nameEn: "Fanta", desc: "250 ml · orange, madness", descEn: "250 ml · orange, madness", price: "10 lei" },
      { name: "Sprite", nameEn: "Sprite", desc: "250 ml", descEn: "250 ml", price: "10 lei" },
      { name: "Schweppes", nameEn: "Schweppes", desc: "250 ml · kinley tonic, lemon, mandarin, pink", descEn: "250 ml · kinley tonic, lemon, mandarin, pink", price: "10 lei" },
      { name: "Fuzetea", nameEn: "Fuzetea", desc: "250 ml · lemongrass, peach hibiscus", descEn: "250 ml · lemongrass, peach hibiscus", price: "10 lei" },
      { name: "Cappy nectar", nameEn: "Cappy nectar", desc: "250 ml · portocale, piersici, pere, vișine, portocale roșii", descEn: "250 ml · orange, peach, pear, sour cherry, blood orange", price: "14 lei" },
      { name: "Dorna plată / minerală", nameEn: "Dorna still / sparkling water", desc: "330 ml", descEn: "330 ml", price: "10 lei" },
      { name: "Dorna plată / minerală", nameEn: "Dorna still / sparkling water", desc: "500 ml", descEn: "500 ml", price: "8 lei" },
      { name: "Dorna plată / minerală", nameEn: "Dorna still / sparkling water", desc: "750 ml", descEn: "750 ml", price: "15 lei" },
      { name: "Burn", nameEn: "Burn", desc: "250 ml", descEn: "250 ml", price: "10 lei" }
    ]
  },
  {
    id: "cocktails-non-alcool", name: "Cocktails fără alcool", nameEn: "Non-alcoholic cocktails",
    items: [
      { name: "Electric lemonade", nameEn: "Electric lemonade", desc: "350 ml · suc de lămâie, sprite, sirop blue curacao, gheață", descEn: "350 ml · lemon juice, sprite, blue curaçao syrup, ice", price: "23 lei" },
      { name: "Classic mojito", nameEn: "Classic mojito", desc: "350 ml · mentă, zahăr brun, lime, sprite, gheață", descEn: "350 ml · mint, brown sugar, lime, sprite, ice", price: "23 lei" },
      { name: "Raspberry mojito", nameEn: "Raspberry mojito", desc: "350 ml · zmeură, mentă, zahăr brun, lime, sprite, gheață", descEn: "350 ml · raspberry, mint, brown sugar, lime, sprite, ice", price: "22 lei" },
      { name: "Nada colada", nameEn: "Nada colada", desc: "350 ml · sirop de cocos, suc de ananas, frișcă lichidă, gheață", descEn: "350 ml · coconut syrup, pineapple juice, whipping cream, ice", price: "23 lei", allergens: ["a7"] },
      { name: "Rosemary passion", nameEn: "Rosemary passion", desc: "350 ml · sirop de rozmarin, piure de fructul pasiunii, rodie, gheață", descEn: "350 ml · rosemary syrup, passion fruit purée, pomegranate, ice", price: "23 lei" }
    ]
  },
  {
    id: "cocktails-alcool", name: "Cocktails cu alcool", nameEn: "Cocktails",
    items: [
      { name: "Hugo", nameEn: "Hugo", desc: "350 ml · vin spumant, sirop de soc, mentă, gheață", descEn: "350 ml · sparkling wine, elderflower syrup, mint, ice", price: "25 lei" },
      { name: "Classic mojito", nameEn: "Classic mojito", desc: "350 ml · rom, mentă, zahăr brun, lime, sprite, gheață", descEn: "350 ml · rum, mint, brown sugar, lime, sprite, ice", price: "25 lei" },
      { name: "Raspberry mojito", nameEn: "Raspberry mojito", desc: "350 ml · rom, zmeură, mentă, zahăr brun, lime, sprite, gheață", descEn: "350 ml · rum, raspberry, mint, brown sugar, lime, sprite, ice", price: "25 lei" },
      { name: "Pina colada", nameEn: "Piña colada", desc: "350 ml · rom, sirop de cocos, suc de ananas, frișcă lichidă, gheață", descEn: "350 ml · rum, coconut syrup, pineapple juice, whipping cream, ice", price: "25 lei", allergens: ["a7"] },
      { name: "Aperol spritz", nameEn: "Aperol spritz", desc: "350 ml · aperol, prosecco", descEn: "350 ml · aperol, prosecco", price: "25 lei" },
      { name: "Strawberry gin & tonic", nameEn: "Strawberry gin & tonic", desc: "350 ml · wembley gin, sirop de căpșuni, schweppes tonic, gheață", descEn: "350 ml · wembley gin, strawberry syrup, schweppes tonic, ice", price: "25 lei" }
    ]
  },
  {
    id: "starter", name: "Starter", nameEn: "Starters",
    items: [
      { name: "Platou mezeluri și brânzeturi nobile cu fructe", nameEn: "Cold cuts & fine cheese platter with fruit", desc: "450 gr · gorgonzola, parmezan, cheddar, gouda, ementaler, ventricina, salam italian, fructe, nuci, dulceață merișoare", descEn: "450 gr · gorgonzola, parmesan, cheddar, gouda, emmentaler, ventricina, Italian salami, fruit, nuts, cranberry jam", price: "68 lei", allergens: ["a7", "a8"] },
      { name: "Cașcaval pane", nameEn: "Breaded cheese (caşcaval pane)", desc: "170 gr · ouă, cașcaval, pesmet", descEn: "170 gr · eggs, cheese, breadcrumbs", price: "31 lei", allergens: ["a1", "a3", "a7"] }
    ]
  },
  {
    id: "mic-dejun", name: "Mic dejun", nameEn: "Breakfast",
    items: [
      { name: "Mic dejun continental", nameEn: "Continental breakfast", desc: "300 gr · ouă scrambled, pâine prăjită, cremă brânză, feta, ceapă verde, avocado, somon fume (sau prosciutto crudo), mix semințe, rodie", descEn: "300 gr · scrambled eggs, toast, cream cheese, feta, green onion, avocado, smoked salmon (or prosciutto crudo), mixed seeds, pomegranate", price: "39 lei", allergens: ["a1", "a3", "a4", "a7", "a8"] },
      { name: "Omletă țărănească", nameEn: "Country omelette", desc: "250 gr · ouă, cârnați, ciuperci, ardei, cașcaval, pătrunjel", descEn: "250 gr · eggs, sausages, mushrooms, peppers, cheese, parsley", price: "29 lei", allergens: ["a3", "a7"] },
      { name: "Omletă cu șuncă și cașcaval", nameEn: "Ham & cheese omelette", desc: "200 gr · ouă, șuncă, cașcaval, pătrunjel", descEn: "200 gr · eggs, ham, cheese, parsley", price: "27 lei", allergens: ["a3", "a7"] },
      { name: "Breakfast englezesc", nameEn: "English breakfast", desc: "300 gr · ouă, cârnați, bacon, fasole în sos tomat, pâine prăjită", descEn: "300 gr · eggs, sausages, bacon, baked beans, toast", price: "33 lei", allergens: ["a3", "a7"] },
      { name: "Mic dejun tradițional", nameEn: "Traditional breakfast", desc: "120/150/50 gr · ouă ochiuri, slăninuță, cartofi pai sau aurii la alegere cu mix brânză", descEn: "120/150/50 gr · fried eggs, bacon, fries or golden potatoes of choice with cheese mix", price: "35 lei", allergens: ["a3", "a7"], note: "* produs congelat", noteEn: "* frozen product" }
    ]
  },
  {
    id: "sandwich", name: "Sandwich", nameEn: "Sandwiches",
    items: [
      { name: "Sandwich cu șnițel de pui și mozzarella", nameEn: "Chicken schnitzel & mozzarella sandwich", desc: "350 gr · pâine homemade, șnițel vienez de pui, mozzarella, varză, roșii, mix salată, sos roșii, maioneză", descEn: "350 gr · homemade bread, Viennese chicken schnitzel, mozzarella, cabbage, tomatoes, salad mix, tomato sauce, mayo", price: "32 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Sandwich cu philadelphia, cotto și mozzarella", nameEn: "Philadelphia, cotto & mozzarella sandwich", desc: "320 gr · pâine homemade, prosciutto cotto, cremă brânză, mix salată, roșii", descEn: "320 gr · homemade bread, prosciutto cotto, cream cheese, salad mix, tomatoes", price: "32 lei", allergens: ["a1", "a7"] }
    ]
  },
  {
    id: "salate-speciale", name: "Salate speciale", nameEn: "Special salads",
    items: [
      { name: "Salată Burrata", nameEn: "Burrata salad", desc: "350 gr · mix salată verde, roșii, roșii cherry, avocado, rucola, burrata, pesto, fistic zdrobit, dressing ulei de măsline și lămâie, bruschete", descEn: "350 gr · mixed greens, tomatoes, cherry tomatoes, avocado, arugula, burrata, pesto, crushed pistachio, olive oil & lemon dressing, bruschetta", price: "43 lei", allergens: ["a1", "a7", "a8"] },
      { name: "Salată fitness", nameEn: "Fitness salad", desc: "300 gr · mix salată verde, roșii, castraveți, morcov, varză, avocado, piept de pui grill, mix semințe, dressing de iaurt, bruschete", descEn: "300 gr · mixed greens, tomatoes, cucumber, carrot, cabbage, avocado, grilled chicken breast, mixed seeds, yogurt dressing, bruschetta", price: "39 lei", allergens: ["a1", "a7", "a11"] },
      { name: "Salată vieneză", nameEn: "Viennese salad", desc: "450 gr · mix salată verde, roșii, castraveți, morcov, varză, ardei, ceapă, șnițel vienez de pui, avocado, dressing ulei de măsline și lămâie, bruschete", descEn: "450 gr · mixed greens, tomatoes, cucumber, carrot, cabbage, peppers, onion, Viennese chicken schnitzel, avocado, olive oil & lemon dressing, bruschetta", price: "39 lei", allergens: ["a1", "a3"] },
      { name: "Salată Atena", nameEn: "Athens salad", desc: "450 gr · mix salată verde, roșii, castraveți, măsline, piept de pui, brânză feta, sos alb cu parmezan, crutoane, bruschete", descEn: "450 gr · mixed greens, tomatoes, cucumber, olives, chicken breast, feta, parmesan white sauce, croutons, bruschetta", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Salată crudo", nameEn: "Crudo salad", desc: "450 gr · mix salată verde, rucola, roșii, castraveți, prosciutto crudo, parmezan, dressing ulei de măsline și lămâie, oregano, bruschete", descEn: "450 gr · mixed greens, arugula, tomatoes, cucumber, prosciutto crudo, parmesan, olive oil & lemon dressing, oregano, bruschetta", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Salată Grecia", nameEn: "Greek salad", desc: "450 gr · mix salată verde, roșii, castraveți, gogoșari, ceapă, brânză feta, oregano, dressing ulei de măsline și lămâie, bruschete", descEn: "450 gr · mixed greens, tomatoes, cucumber, peppers, onion, feta, oregano, olive oil & lemon dressing, bruschetta", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Salată Hawaii", nameEn: "Hawaii salad", desc: "450 gr · mix salată verde, roșii, castraveți, piept de pui, gogoșari, ciuperci, ananas, dressing sos alb, bruschete", descEn: "450 gr · mixed greens, tomatoes, cucumber, chicken breast, peppers, mushrooms, pineapple, white sauce dressing, bruschetta", price: "39 lei", allergens: ["a1", "a7"] }
    ]
  },
  {
    id: "salate", name: "Salate", nameEn: "Salads",
    items: [
      { name: "Salată de varză", nameEn: "Cabbage salad", desc: "170 gr", descEn: "170 gr", price: "10 lei" },
      { name: "Salată de varză cu roșii", nameEn: "Cabbage salad with tomatoes", desc: "200 gr", descEn: "200 gr", price: "11 lei" },
      { name: "Salată asortată de legume", nameEn: "Mixed vegetable salad", desc: "200 gr · roșii, castraveți, ardei, ceapă", descEn: "200 gr · tomatoes, cucumber, peppers, onion", price: "12 lei" },
      { name: "Salată de ardei copți", nameEn: "Roasted pepper salad", desc: "180 gr", descEn: "180 gr", price: "12 lei" },
      { name: "Salată de sfeclă roșie", nameEn: "Beetroot salad", desc: "160 gr", descEn: "160 gr", price: "10 lei" },
      { name: "Salată de murături", nameEn: "Pickle salad", desc: "160 gr", descEn: "160 gr", price: "10 lei", allergens: ["a10"] },
      { name: "Salată coleslaw", nameEn: "Coleslaw", desc: "150 gr · varză albă și roșie, morcovi, țelină, maioneză", descEn: "150 gr · white & red cabbage, carrot, celery, mayo", price: "10 lei", allergens: ["a3", "a10"] }
    ]
  },
  {
    id: "ciorbe", name: "Ciorbe", nameEn: "Soups",
    items: [
      { name: "Ciorbă de burtă", nameEn: "Tripe soup", desc: "350 ml / 90 gr · burtă de vită, smântână, usturoi", descEn: "350 ml / 90 gr · beef tripe, sour cream, garlic", price: "25 lei", allergens: ["a1", "a7"] },
      { name: "Ciorbă țărănească de vită", nameEn: "Country beef soup", desc: "300 ml / 100 gr / 50 gr · carne de vită, legume asortate, sos tomate, pătrunjel", descEn: "300 ml / 100 gr / 50 gr · beef, mixed vegetables, tomato sauce, parsley", price: "25 lei", allergens: ["a9"] },
      { name: "Ciorbă de fasole boabe cu ciolan", nameEn: "Bean soup with smoked pork hock", desc: "350 ml / 90 gr · ciolan de porc afumat, fasole uscată, legume, smântână", descEn: "350 ml / 90 gr · smoked pork hock, dried beans, vegetables, sour cream", price: "25 lei", allergens: ["a7", "a9"] },
      { name: "Ciorbă rădăuțeană", nameEn: "Rădăuți soup", desc: "350 ml / 90 gr · piept de pui, smântână, usturoi, legume asortate, pătrunjel", descEn: "350 ml / 90 gr · chicken breast, sour cream, garlic, mixed vegetables, parsley", price: "25 lei", allergens: ["a1", "a7", "a9"] },
      { name: "Ciorbă a la grec de pui", nameEn: "Greek-style chicken soup", desc: "350 ml / 90 gr · piept de pui, legume, orez, smântână, pătrunjel", descEn: "350 ml / 90 gr · chicken breast, vegetables, rice, sour cream, parsley", price: "24 lei", allergens: ["a7"] }
    ]
  },
  {
    id: "extra", name: "Extra", nameEn: "Extras",
    items: [
      { name: "Chiflă homemade", nameEn: "Homemade bun", desc: "70 gr", descEn: "70 gr", price: "3 lei", allergens: ["a1"] },
      { name: "Focaccia cu rozmarin", nameEn: "Rosemary focaccia", desc: "270 gr", descEn: "270 gr", price: "15 lei", allergens: ["a1"] },
      { name: "Focaccia cu parmezan", nameEn: "Parmesan focaccia", desc: "270 gr", descEn: "270 gr", price: "17 lei", allergens: ["a1", "a7"] },
      { name: "Ardei iute", nameEn: "Chili pepper", desc: "", descEn: "", price: "3 lei" },
      { name: "Smântână", nameEn: "Sour cream", desc: "35 gr", descEn: "35 gr", price: "4 lei", allergens: ["a7"] },
      { name: "Cremă de usturoi", nameEn: "Garlic cream sauce", desc: "60 gr", descEn: "60 gr", price: "3 lei" },
      { name: "Mujdei cu smântână", nameEn: "Garlic sauce with sour cream", desc: "60 gr", descEn: "60 gr", price: "4 lei", allergens: ["a7"] },
      { name: "Salată de ceapă roșie", nameEn: "Red onion salad", desc: "80 gr", descEn: "80 gr", price: "7 lei" }
    ]
  },
  {
    id: "pui", name: "Pui", nameEn: "Chicken",
    items: [
      { name: "Piept de pui la grill", nameEn: "Grilled chicken breast", desc: "160 gr", descEn: "160 gr", price: "30 lei" },
      { name: "Pulpe dezosate de pui la grill", nameEn: "Grilled boneless chicken thighs", desc: "170 gr", descEn: "170 gr", price: "30 lei" },
      { name: "Mix grill imperial", nameEn: "Imperial mixed grill", desc: "190 gr · piept de pui la grill, bacon, cheddar, ciuperci", descEn: "190 gr · grilled chicken breast, bacon, cheddar, mushrooms", price: "39 lei", allergens: ["a7"] },
      { name: "Șnițel vienez de pui", nameEn: "Viennese chicken schnitzel", desc: "190 gr · piept de pui, ou, pesmet", descEn: "190 gr · chicken breast, egg, breadcrumbs", price: "33 lei", allergens: ["a1", "a3"] },
      { name: "Șnițel parizian de pui", nameEn: "Parisian chicken schnitzel", desc: "160 gr · piept de pui, ou", descEn: "160 gr · chicken breast, egg", price: "33 lei", allergens: ["a1", "a3"] },
      { name: "Piept de pui în crustă cu semințe", nameEn: "Seed-crusted chicken breast", desc: "190 gr · piept de pui, ou, pesmet, mix de semințe", descEn: "190 gr · chicken breast, egg, breadcrumbs, seed mix", price: "36 lei", allergens: ["a1", "a3", "a11"] },
      { name: "Piept de pui în crustă cu fulgi de migdale", nameEn: "Almond-crusted chicken breast", desc: "190 gr · piept de pui, ou, pesmet, fulgi de migdale", descEn: "190 gr · chicken breast, egg, breadcrumbs, almond flakes", price: "37 lei", allergens: ["a1", "a3", "a8"] },
      { name: "Cordon bleu", nameEn: "Cordon bleu", desc: "220 gr · piept de pui, șuncă, cașcaval, ou, pesmet", descEn: "220 gr · chicken breast, ham, cheese, egg, breadcrumbs", price: "41 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Piept de pui cu sos de ciuperci și gogoșari", nameEn: "Chicken breast with mushroom & pepper sauce", desc: "150/250 gr · piept de pui, sos alb, ciuperci, gogoșari, smântână", descEn: "150/250 gr · chicken breast, white sauce, mushrooms, peppers, sour cream", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Piept de pui surprise", nameEn: "Chicken breast surprise", desc: "140/250 gr · piept de pui, sos alb, ceapă, smântână, mozzarella", descEn: "140/250 gr · chicken breast, white sauce, onion, sour cream, mozzarella", price: "37 lei", allergens: ["a1", "a7"] },
      { name: "Piept de pui în sos gorgonzola", nameEn: "Chicken breast in gorgonzola sauce", desc: "140/250 gr · piept de pui, sos alb, gorgonzola, smântână", descEn: "140/250 gr · chicken breast, white sauce, gorgonzola, sour cream", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Piept de pui cu sos de gorgonzola și nuci", nameEn: "Chicken breast with gorgonzola & walnut sauce", desc: "140/250/50 gr · piept de pui, sos alb de smântână, gorgonzola, nuci", descEn: "140/250/50 gr · chicken breast, white cream sauce, gorgonzola, walnuts", price: "41 lei", allergens: ["a1", "a7", "a8"] },
      { name: "Escalop de pui cu ciuperci", nameEn: "Chicken escalope with mushrooms", desc: "140/250 gr · piept de pui, ciuperci, șuncă, sos de roșii, smântână", descEn: "140/250 gr · chicken breast, mushrooms, ham, tomato sauce, sour cream", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Meniu crispy homemade", nameEn: "Homemade crispy menu", desc: "150/150/50 gr · fâșii de pui crocant, fulgi de porumb, cartofi pai, sosuri", descEn: "150/150/50 gr · crispy chicken strips, cornflakes, fries, sauces", price: "38 lei", allergens: ["a1", "a3", "a7"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Tigaie picantă cu pui", nameEn: "Spicy chicken pan", desc: "160/180 gr · piept de pui, legume asortate, sos soia, ardei iute", descEn: "160/180 gr · chicken breast, mixed vegetables, soy sauce, chili pepper", price: "45 lei", allergens: ["a6"] }
    ]
  },
  {
    id: "porc", name: "Porc", nameEn: "Pork",
    items: [
      { name: "Cotlet de porc la grill", nameEn: "Grilled pork chop", desc: "170 gr", descEn: "170 gr", price: "30 lei" },
      { name: "Ceafă de porc la grill", nameEn: "Grilled pork neck", desc: "170 gr", descEn: "170 gr", price: "30 lei" },
      { name: "Ceafă marinată la tigaie", nameEn: "Pan-fried marinated pork neck", desc: "170 gr", descEn: "170 gr", price: "31 lei" },
      { name: "Mix grill asortat", nameEn: "Assorted mixed grill", desc: "220 gr · cotlet, ceafă, piept de pui", descEn: "220 gr · pork chop, pork neck, chicken breast", price: "39 lei" },
      { name: "Mușchiuleț de porc la grill", nameEn: "Grilled pork tenderloin", desc: "200 gr", descEn: "200 gr", price: "34 lei" },
      { name: "Șnițel vienez de porc", nameEn: "Viennese pork schnitzel", desc: "180 gr · cotlet, ou, pesmet", descEn: "180 gr · pork chop, egg, breadcrumbs", price: "33 lei", allergens: ["a1", "a3"] },
      { name: "Șnițel parizian de porc", nameEn: "Parisian pork schnitzel", desc: "160 gr · cotlet, ou", descEn: "160 gr · pork chop, egg", price: "33 lei", allergens: ["a1", "a3"] },
      { name: "Cordon bleu", nameEn: "Cordon bleu", desc: "230 gr · cotlet, șuncă, cașcaval, ou, pesmet", descEn: "230 gr · pork chop, ham, cheese, egg, breadcrumbs", price: "41 lei", allergens: ["a1", "a3"] },
      { name: "Mușchiuleț de porc cu sos de piper verde", nameEn: "Pork tenderloin in green pepper sauce", desc: "150/100 gr · mușchiuleț, sos alb de smântână, piper verde", descEn: "150/100 gr · tenderloin, white cream sauce, green pepper", price: "39 lei", allergens: ["a7"] },
      { name: "Mușchiuleț de porc cu sos de hribi", nameEn: "Pork tenderloin in porcini sauce", desc: "150/100 gr · mușchiuleț, sos alb de smântână, hribi", descEn: "150/100 gr · tenderloin, white cream sauce, porcini", price: "41 lei", allergens: ["a1", "a7"] },
      { name: "Cotlet de porc cu sos de ciuperci și cașcaval", nameEn: "Pork chop with mushroom & cheese sauce", desc: "140/250 gr · cotlet, ciuperci, sos alb cu smântână, cașcaval", descEn: "140/250 gr · pork chop, mushrooms, white cream sauce, cheese", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Escalop de porc cu ciuperci", nameEn: "Pork escalope with mushrooms", desc: "140/250 gr · cotlet, șuncă, ciuperci, sos de roșii, smântână", descEn: "140/250 gr · pork chop, ham, mushrooms, tomato sauce, sour cream", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Specialitate boierească", nameEn: "Boyar's specialty", desc: "cotlet, piept porc cu os, slănină și șoric", descEn: "pork chop, bone-in pork belly, bacon and crackling", price: "10 lei / 100 gr" },
      { name: "Ceafă haiducească", nameEn: "Outlaw's pork neck", desc: "ceafă cu os și slănină", descEn: "bone-in pork neck and bacon", price: "10 lei / 100 gr" }
    ]
  },
  {
    id: "burger", name: "Burger", nameEn: "Burgers",
    items: [
      { name: "Burger vită, bacon și cheddar", nameEn: "Beef, bacon & cheddar burger", desc: "90/190 gr · chiflă homemade, cartofi pai, chiftea vită, bacon, cheddar, salată, castraveți murați, ceapă roșie, sos burger · cu cartofi pai, pătrunjel și parmezan", descEn: "90/190 gr · homemade bun, fries, beef patty, bacon, cheddar, lettuce, pickles, red onion, burger sauce · with fries, parsley & parmesan", price: "54 lei", allergens: ["a1", "a7"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Burger cu pui crispy și cheddar", nameEn: "Crispy chicken & cheddar burger", desc: "90/100 gr · chiflă homemade, piept pui, fulgi porumb, salată, cheddar, castraveți murați, roșii, sos burger · cu cartofi pai, pătrunjel și parmezan", descEn: "90/100 gr · homemade bun, chicken breast, cornflakes, lettuce, cheddar, pickles, tomatoes, burger sauce · with fries, parsley & parmesan", price: "49 lei", allergens: ["a1", "a7"] },
      { name: "Burger vită cu camembert pane", nameEn: "Beef burger with breaded camembert", desc: "90/190/150 gr · chiflă homemade, chiftea vită, camembert pane, parmezan, salată, ceapă, roșii, sos burger · cu cartofi pai, pătrunjel și parmezan", descEn: "90/190/150 gr · homemade bun, beef patty, breaded camembert, parmesan, lettuce, onion, tomatoes, burger sauce · with fries, parsley & parmesan", price: "54 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Burger Royal 1, 2, 3", nameEn: "Royal burger 1, 2, 3", desc: "una din variantele de burgeri de mai sus, acoperit cu sos de brânză cheddar", descEn: "one of the burgers above, topped with cheddar cheese sauce", price: "61 lei" },
      { name: "Sos de brânză cheddar", nameEn: "Cheddar cheese sauce", desc: "100 gr", descEn: "100 gr", price: "7 lei", allergens: ["a7"] }
    ]
  },
  {
    id: "vita", name: "Vită", nameEn: "Beef",
    items: [
      { name: "Șnițel vienez de vită", nameEn: "Viennese beef schnitzel", desc: "190 gr · vrăbioară de vită, făină, ou, pesmet, sos merișoare", descEn: "190 gr · beef sirloin, flour, egg, breadcrumbs, cranberry sauce", price: "64 lei", allergens: ["a1", "a3"] },
      { name: "Tigaie picantă cu vită", nameEn: "Spicy beef pan", desc: "160/80 gr · vrăbioară de vită, legume, sos soia, ardei iute", descEn: "160/80 gr · beef sirloin, vegetables, soy sauce, chili pepper", price: "69 lei", allergens: ["a6"] }
    ]
  },
  {
    id: "traditionale", name: "Preparate tradiționale", nameEn: "Traditional dishes",
    items: [
      { name: "Iahnie de fasole cu ciolan afumat", nameEn: "Bean stew with smoked pork hock", desc: "600/400 gr · fasole uscată boabe, mix de legume, ciolan de porc afumat", descEn: "600/400 gr · dried beans, mixed vegetables, smoked pork hock", price: "61 lei", allergens: ["a1", "a9"] },
      { name: "Tochitură moldovenească cu mămăliguță", nameEn: "Moldavian tochitură with polenta", desc: "600 gr · pulpă, piept, slănină, cârnați de porc, mămăliguță, ou, brânză, murături", descEn: "600 gr · pork leg, belly, bacon, pork sausages, polenta, egg, cheese, pickles", price: "57 lei", allergens: ["a3", "a7", "a10"] },
      { name: "Costițe de porc glazurate", nameEn: "Glazed pork ribs", desc: "410/200/50 gr · costiță porc, cartofi wedges, sos bbq", descEn: "410/200/50 gr · pork ribs, potato wedges, bbq sauce", price: "61 lei" },
      { name: "Platou tradițional", nameEn: "Traditional platter", desc: "650 gr · cartofi pai, rulou de pui, cordon bleu pui, ceafă de porc la grill, piept de pui la grill, caș pane, legume", descEn: "650 gr · fries, chicken roll, chicken cordon bleu, grilled pork neck, grilled chicken breast, breaded cheese, vegetables", price: "63 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Platou țărănesc", nameEn: "Country platter", desc: "650 gr · cartofi cu legume la tigaie, ceafă de porc la grill, piept de pui la grill, mititei, cârnați, bacon, murături, muștar", descEn: "650 gr · pan potatoes with vegetables, grilled pork neck, grilled chicken breast, mititei, sausages, bacon, pickles, mustard", price: "63 lei", allergens: ["a10"] },
      { name: "Platou haiducesc", nameEn: "Outlaw's platter", desc: "600 gr · ciolan de porc afumat, scăriță de porc, cârnați grill la tavă, cartofi pai, murături, sosuri", descEn: "600 gr · smoked pork hock, pork ribs, oven-grilled sausages, fries, pickles, sauces", price: "63 lei", allergens: ["a10"] },
      { name: "Mămăliguță tradițională", nameEn: "Traditional polenta", desc: "600 gr · mix de brânză, parmezan, smântână, bacon, cârnați afumați, slăninuță", descEn: "600 gr · cheese mix, parmesan, sour cream, bacon, smoked sausages, bacon", price: "39 lei", allergens: ["a7"] },
      { name: "Mititei la grătar", nameEn: "Grilled mititei (minced meat rolls)", desc: "50 gr / buc.", descEn: "50 gr / piece", price: "9 lei", allergens: ["a10"] }
    ]
  },
  {
    id: "peste", name: "Pește", nameEn: "Fish",
    items: [
      { name: "Păstrăv la tigaie în făină de porumb", nameEn: "Pan-fried trout in cornmeal", desc: "păstrăv, făină de porumb", descEn: "trout, cornmeal", price: "14 lei / 100 gr", allergens: ["a4"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "File de șalău în crustă cu susan", nameEn: "Sesame-crusted pike-perch fillet", desc: "250 gr · șalău, ou, susan, pesmet", descEn: "250 gr · pike-perch, egg, sesame, breadcrumbs", price: "39 lei", allergens: ["a1", "a3", "a4", "a11"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Păstrăv la grătar", nameEn: "Grilled trout", desc: "păstrăv", descEn: "trout", price: "14 lei / 100 gr", allergens: ["a4"], note: "* produs congelat", noteEn: "* frozen product" }
    ]
  },
  {
    id: "garnituri", name: "Garnituri", nameEn: "Sides",
    items: [
      { name: "Cartofi pai", nameEn: "Fries", desc: "150 gr", descEn: "150 gr", price: "12 lei", note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Cartofi pai și mozzarella", nameEn: "Fries with mozzarella", desc: "175 gr", descEn: "175 gr", price: "14 lei", allergens: ["a7"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Cartofi pai cu parmezan și pătrunjel", nameEn: "Fries with parmesan & parsley", desc: "180 gr", descEn: "180 gr", price: "17 lei", allergens: ["a7"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Cartofi pai dulci", nameEn: "Sweet potato fries", desc: "150 gr", descEn: "150 gr", price: "17 lei", note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Cartofi wedges", nameEn: "Potato wedges", desc: "150 gr", descEn: "150 gr", price: "12 lei", note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Cartofi aurii", nameEn: "Golden roasted potatoes", desc: "200 gr", descEn: "200 gr", price: "12 lei" },
      { name: "Cartofi pai dulci cu parmezan și pătrunjel", nameEn: "Sweet potato fries with parmesan & parsley", desc: "180 gr", descEn: "180 gr", price: "23 lei" },
      { name: "Cartofi țărănești cu bacon și ceapă caramelizată", nameEn: "Rustic potatoes with bacon & caramelized onion", desc: "300 gr", descEn: "300 gr", price: "16 lei" },
      { name: "Cartofi piure", nameEn: "Mashed potatoes", desc: "200 gr · cartofi, unt", descEn: "200 gr · potato, butter", price: "14 lei", allergens: ["a7"] },
      { name: "Cartofi piure cu trufe", nameEn: "Truffle mashed potatoes", desc: "trufe, cartofi, unt", descEn: "truffle, potato, butter", price: "16 lei", allergens: ["a7"] },
      { name: "Orez basmati cu unt și pătrunjel", nameEn: "Basmati rice with butter & parsley", desc: "150 gr · orez basmati, unt, pătrunjel", descEn: "150 gr · basmati rice, butter, parsley", price: "12 lei", allergens: ["a7"] },
      { name: "Legume sote", nameEn: "Sautéed vegetables", desc: "200 gr", descEn: "200 gr", price: "14 lei" },
      { name: "Legume de sezon la grătar", nameEn: "Grilled seasonal vegetables", desc: "vinete, dovlecei, ciuperci, ceapă, roșii, dressing ulei măsline, usturoi, pătrunjel", descEn: "eggplant, zucchini, mushrooms, onion, tomatoes, olive oil dressing, garlic, parsley", price: "16 lei" },
      { name: "Mămăligă", nameEn: "Polenta", desc: "450 gr · făină mălai, apă, sare", descEn: "450 gr · cornmeal, water, salt", price: "11 lei" }
    ]
  },
  {
    id: "paste", name: "Paste", nameEn: "Pasta",
    items: [
      { name: "Spaghete Carbonara", nameEn: "Spaghetti Carbonara", desc: "400 gr · pancetta, ou, parmezan, smântână dulce", descEn: "400 gr · pancetta, egg, parmesan, cooking cream", price: "39 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Spaghete Formaggi", nameEn: "Spaghetti Formaggi", desc: "400 gr · gorgonzola, parmezan, mascarpone, smântână dulce", descEn: "400 gr · gorgonzola, parmesan, mascarpone, cooking cream", price: "37 lei", allergens: ["a1", "a7"] },
      { name: "Spaghete cu ciuperci și fulgi de migdale", nameEn: "Spaghetti with mushrooms & almond flakes", desc: "400 gr · ciuperci, smântână dulce, migdale fulgi, parmezan", descEn: "400 gr · mushrooms, cooking cream, almond flakes, parmesan", price: "37 lei", allergens: ["a1", "a3", "a7", "a8"] },
      { name: "Penne cu roșii și busuioc", nameEn: "Penne with tomato & basil", desc: "350 gr · sos de roșii, busuioc", descEn: "350 gr · tomato sauce, basil", price: "37 lei", allergens: ["a1"] },
      { name: "Penne Bolognese", nameEn: "Penne Bolognese", desc: "400 gr · parmezan, sos ragu, mix carne de vită și porc", descEn: "400 gr · parmesan, ragù sauce, beef & pork mix", price: "38 lei", allergens: ["a1", "a3", "a9"] },
      { name: "Penne Pasticciato", nameEn: "Penne Pasticciato", desc: "400 gr · sos ragu, mix carne de vită și porc, smântână dulce, parmezan", descEn: "400 gr · ragù sauce, beef & pork mix, cooking cream, parmesan", price: "39 lei", allergens: ["a1", "a3", "a7", "a9"] },
      { name: "Penne Alla Arrabbiata", nameEn: "Penne all'Arrabbiata", desc: "350 gr · parmezan, sos de roșii, chilli, usturoi, pătrunjel verde", descEn: "350 gr · parmesan, tomato sauce, chili, garlic, parsley", price: "37 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Penne al Tonno", nameEn: "Penne al Tonno", desc: "400 gr · ton, sos de roșii, capere, ceapă, anchoa", descEn: "400 gr · tuna, tomato sauce, capers, onion, anchovy", price: "38 lei", allergens: ["a1", "a3", "a4"] },
      { name: "Penne Alfredo", nameEn: "Penne Alfredo", desc: "400 gr · piept de pui, parmezan, smântână dulce", descEn: "400 gr · chicken breast, parmesan, cooking cream", price: "39 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Tagliatelle cu creveți și spanac în sos alb", nameEn: "Tagliatelle with shrimp & spinach in white sauce", desc: "550 gr · creveți, spanac, smântână dulce, roșii cherry", descEn: "550 gr · shrimp, spinach, cooking cream, cherry tomatoes", price: "54 lei", allergens: ["a1", "a2", "a3", "a7"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Tagliatelle cu vită și cremă trufe", nameEn: "Tagliatelle with beef & truffle cream", desc: "600 gr · mușchi de vită, unt, smântână dulce, cremă de trufe", descEn: "600 gr · beef tenderloin, butter, cooking cream, truffle cream", price: "62 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Tagliatelle cu sos pesto", nameEn: "Tagliatelle with pesto", desc: "350 gr · sos pesto, parmezan, busuioc", descEn: "350 gr · pesto, parmesan, basil", price: "38 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Tagliatelle cu vită și sos pesto", nameEn: "Tagliatelle with beef & pesto", desc: "550 gr · mușchi de vită, unt, sos pesto, parmezan, busuioc", descEn: "550 gr · beef tenderloin, butter, pesto, parmesan, basil", price: "61 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Tagliatelle cu somon afumat", nameEn: "Tagliatelle with smoked salmon", desc: "550 gr · somon afumat, smântână dulce", descEn: "550 gr · smoked salmon, cooking cream", price: "54 lei", allergens: ["a1", "a3", "a4", "a7"] }
    ]
  },
  {
    id: "pizza", name: "Pizza", nameEn: "Pizza",
    items: [
      { name: "Caprese", nameEn: "Caprese", desc: "600 gr · pomodoro, mozzarella, roșii cherry, rucola, parmezan", descEn: "600 gr · pomodoro, mozzarella, cherry tomatoes, arugula, parmesan", price: "37 lei", allergens: ["a1", "a7"] },
      { name: "Capricciosa", nameEn: "Capricciosa", desc: "560 gr · pomodoro, mozzarella, salam, cabanos, ciuperci, măsline", descEn: "560 gr · pomodoro, mozzarella, salami, kabanos, mushrooms, olives", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Canibale", nameEn: "Canibale", desc: "650 gr · pomodoro, mozzarella, salam, șuncă, bacon, cabanos, salam chorizo, măsline", descEn: "650 gr · pomodoro, mozzarella, salami, ham, bacon, kabanos, chorizo, olives", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Carbonara", nameEn: "Carbonara", desc: "550 gr · pomodoro, mozzarella, bacon, gorgonzola", descEn: "550 gr · pomodoro, mozzarella, bacon, gorgonzola", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Carbonara Specială", nameEn: "Carbonara Special", desc: "550 gr · pomodoro, mozzarella, bacon, gorgonzola, ceapă, ardei iute", descEn: "550 gr · pomodoro, mozzarella, bacon, gorgonzola, onion, chili", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Prosciutto", nameEn: "Prosciutto", desc: "550 gr · pomodoro, șuncă, mozzarella", descEn: "550 gr · pomodoro, ham, mozzarella", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Prosciutto Funghi", nameEn: "Prosciutto Funghi", desc: "560 gr · pomodoro, șuncă, mozzarella, ciuperci", descEn: "560 gr · pomodoro, ham, mozzarella, mushrooms", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Prosciutto Crudo", nameEn: "Prosciutto Crudo", desc: "700 gr · pomodoro, prosciutto crudo, ciuperci, gorgonzola, mozzarella", descEn: "700 gr · pomodoro, prosciutto crudo, mushrooms, gorgonzola, mozzarella", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Crudo & Rucola", nameEn: "Crudo & Rucola", desc: "600 gr · pomodoro, mozzarella, prosciutto crudo, roșii, rucola", descEn: "600 gr · pomodoro, mozzarella, prosciutto crudo, tomatoes, arugula", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Bianco", nameEn: "Bianco", desc: "600 gr · mozzarella, prosciutto crudo, ciuperci, roșii cherry", descEn: "600 gr · mozzarella, prosciutto crudo, mushrooms, cherry tomatoes", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Porchini", nameEn: "Porcini", desc: "600 gr · pomodoro, mozzarella, șunculiță de porc, ciuperci de pădure, ciuperci", descEn: "600 gr · pomodoro, mozzarella, pork tenderloin, wild mushrooms, mushrooms", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Picantă", nameEn: "Spicy", desc: "650 gr · pomodoro, mozzarella, bacon, salam chorizo, ardei iute", descEn: "650 gr · pomodoro, mozzarella, bacon, chorizo, chili peppers", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Mexicana", nameEn: "Mexicana", desc: "680 gr · pomodoro, mozzarella, șuncă, gogoșari, salam chorizo, ciuperci, porumb", descEn: "680 gr · pomodoro, mozzarella, ham, peppers, chorizo, mushrooms, corn", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Quattro Stagioni", nameEn: "Quattro Stagioni", desc: "550 gr · pomodoro, mozzarella, salam, șuncă, ciuperci, măsline", descEn: "550 gr · pomodoro, mozzarella, salami, ham, mushrooms, olives", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Quattro Formaggi", nameEn: "Quattro Formaggi", desc: "450 gr · mozzarella, parmezan, gorgonzola, brânză topită", descEn: "450 gr · mozzarella, parmesan, gorgonzola, processed cheese", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Quattro Formaggi cu roșii și rucola", nameEn: "Quattro Formaggi with tomato & arugula", desc: "450 gr · pomodoro, mozzarella, parmezan, gorgonzola, brânză topită, roșii cherry, rucola", descEn: "450 gr · pomodoro, mozzarella, parmesan, gorgonzola, processed cheese, cherry tomatoes, arugula", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Verde Eleganza", nameEn: "Verde Eleganza", desc: "550 gr · unt, mozzarella, roșii uscate felii, rucola, parmezan, pesto", descEn: "550 gr · butter, mozzarella, sliced sun-dried tomatoes, arugula, parmesan, pesto", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Salami", nameEn: "Salami", desc: "540 gr · pomodoro, mozzarella, diverse sortimente de salam", descEn: "540 gr · pomodoro, mozzarella, assorted salami", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Napoletana", nameEn: "Napoletana", desc: "600 gr · pomodoro, mozzarella, salam, șuncă, bacon, cabanos, porumb, ciuperci, măsline", descEn: "600 gr · pomodoro, mozzarella, salami, ham, bacon, kabanos, corn, mushrooms, olives", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Carciofi", nameEn: "Carciofi", desc: "750 gr · pomodoro, mozzarella, șuncă, salam picant, anghinare marinată", descEn: "750 gr · pomodoro, mozzarella, ham, spicy salami, marinated artichoke", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Calzone (închisă)", nameEn: "Calzone (folded)", desc: "750 gr · pomodoro, mozzarella, șuncă, ciuperci, bacon", descEn: "750 gr · pomodoro, mozzarella, ham, mushrooms, bacon", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Hawaii", nameEn: "Hawaii", desc: "560 gr · pomodoro, mozzarella, șuncă, ananas", descEn: "560 gr · pomodoro, mozzarella, ham, pineapple", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Țărănească", nameEn: "Country pizza", desc: "560 gr · pomodoro, mozzarella, salam, cârnați, ciuperci, măsline, porumb, ardei iute", descEn: "560 gr · pomodoro, mozzarella, salami, sausages, mushrooms, olives, corn, chili", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Rustică", nameEn: "Rustic", desc: "550 gr · pomodoro, mozzarella, salam, șuncă, ciuperci, bacon, măsline, ceapă, usturoi", descEn: "550 gr · pomodoro, mozzarella, salami, ham, mushrooms, bacon, olives, onion, garlic", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Chicken", nameEn: "Chicken", desc: "550 gr · pomodoro, mozzarella, piept pui", descEn: "550 gr · pomodoro, mozzarella, chicken breast", price: "38 lei", allergens: ["a1", "a7"] },
      { name: "Chicken Suprem", nameEn: "Chicken Supreme", desc: "750 gr · pomodoro, mozzarella, piept pui, șuncă, ciuperci, gorgonzola", descEn: "750 gr · pomodoro, mozzarella, chicken breast, ham, mushrooms, gorgonzola", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Delicips pui", nameEn: "Chicken Delicips", desc: "700 gr · pomodoro, mozzarella, cartofi pai, piept pui, ciuperci, usturoi, porumb", descEn: "700 gr · pomodoro, mozzarella, fries, chicken breast, mushrooms, garlic, corn", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Tonno", nameEn: "Tonno", desc: "560 gr · pomodoro, mozzarella, ton, porumb", descEn: "560 gr · pomodoro, mozzarella, tuna, corn", price: "39 lei", allergens: ["a1", "a4", "a7"] },
      { name: "Pescara", nameEn: "Pescara", desc: "700 gr · pomodoro, mozzarella, porumb, ceapă, ton, somon afumat", descEn: "700 gr · pomodoro, mozzarella, corn, onion, tuna, smoked salmon", price: "39 lei", allergens: ["a1", "a4", "a7"] },
      { name: "Margherita", nameEn: "Margherita", desc: "460 gr · pomodoro, busuioc, mozzarella", descEn: "460 gr · pomodoro, basil, mozzarella", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Junior", nameEn: "Junior", desc: "350 gr · salam, șuncă, porumb, mozzarella", descEn: "350 gr · salami, ham, corn, mozzarella", price: "34 lei", allergens: ["a1", "a7"] },
      { name: "Picante con formaggio", nameEn: "Picante con formaggio", desc: "700 gr · pomodoro, șuncă, ciuperci, salam chorizo, brânză philadelphia, gorgonzola, mozzarella", descEn: "700 gr · pomodoro, ham, mushrooms, chorizo, philadelphia, gorgonzola, mozzarella", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Vegetariană", nameEn: "Vegetarian", desc: "550 gr · pomodoro, mozzarella, ceapă, ciuperci, măsline, porumb, roșii, legume de sezon", descEn: "550 gr · pomodoro, mozzarella, onion, mushrooms, olives, corn, tomatoes, seasonal vegetables", price: "37 lei", allergens: ["a1"] },
      { name: "Pizza Casei", nameEn: "House pizza", desc: "750 gr · pomodoro, piept de pui, șunculiță, cabanos, gorgonzola, ciuperci, gogoșari, roșii cherry, mozzarella", descEn: "750 gr · pomodoro, chicken breast, ham, kabanos, gorgonzola, mushrooms, peppers, cherry tomatoes, mozzarella", price: "39 lei", allergens: ["a1", "a7"] },
      { name: "Pizza la metru", nameEn: "One-metre pizza", desc: "2400 gr · combină până la 4 sortimente de pizza", descEn: "2400 gr · combines up to 4 pizza types", price: "135 lei", allergens: ["a1", "a7"] },
      { name: "Pizza la juma' de metru", nameEn: "Half-metre pizza", desc: "1300 gr · combină până la 2 sortimente de pizza", descEn: "1300 gr · combines up to 2 pizza types", price: "80 lei", allergens: ["a1", "a7"] },
      { name: "Pizza Burrata", nameEn: "Burrata pizza", desc: "650 gr · mozzarella, șuncă, burrata, fistic", descEn: "650 gr · mozzarella, ham, burrata, pistachio", price: "49 lei", allergens: ["a1", "a7"] }
    ]
  },
  {
    id: "sosuri", name: "Sosuri", nameEn: "Sauces",
    items: [
      { name: "Sos dulce", nameEn: "Sweet sauce", desc: "", descEn: "", price: "3 lei" },
      { name: "Sos maioneză", nameEn: "Mayonnaise sauce", desc: "", descEn: "", price: "3 lei" },
      { name: "Sos picant", nameEn: "Spicy sauce", desc: "", descEn: "", price: "3 lei" },
      { name: "Sos pomodoro", nameEn: "Tomato sauce", desc: "", descEn: "", price: "3 lei" }
    ]
  },
  {
    id: "desert", name: "Desert", nameEn: "Desserts",
    items: [
      { name: "Papanași cu dulceață și smântână", nameEn: "Papanași with jam & sour cream", desc: "350/80/80 gr · făină, ou, brânză vaci, dulceață, smântână", descEn: "350/80/80 gr · flour, egg, cottage cheese, jam, sour cream", price: "29 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Papanași cu ciocolată și frișcă", nameEn: "Papanași with chocolate & whipped cream", desc: "350/80/80 gr · făină, ou, brânză vaci, ciocolată, frișcă", descEn: "350/80/80 gr · flour, egg, cottage cheese, chocolate, whipped cream", price: "29 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Papanași cu înghețată și frișcă", nameEn: "Papanași with ice cream & whipped cream", desc: "350/80/80 gr · făină, ou, brânză vaci, înghețată, frișcă", descEn: "350/80/80 gr · flour, egg, cottage cheese, ice cream, whipped cream", price: "29 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Papanași cu fistic și ciocolată albă", nameEn: "Papanași with pistachio & white chocolate", desc: "350/80/80 gr · făină, brânză vaci, ou, cremă fistic, ciocolată albă", descEn: "350/80/80 gr · flour, cottage cheese, egg, pistachio cream, white chocolate", price: "30 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Lava Cake cu înghețată", nameEn: "Lava cake with ice cream", desc: "320 gr · chocolate lava cake, înghețată", descEn: "320 gr · chocolate lava cake, ice cream", price: "29 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Pavlova roll cu fructe", nameEn: "Pavlova roll with fruit", desc: "200 gr · blat de bezea, cremă de mascarpone și frișcă, vanilie, fructe, fulgi de migdale", descEn: "200 gr · meringue base, mascarpone & whipped cream, vanilla, fruit, almond flakes", price: "29 lei", allergens: ["a1", "a3", "a7", "a8"] },
      { name: "Înghețată", nameEn: "Ice cream", desc: "1 glob", descEn: "1 scoop", price: "6 lei / glob" }
    ]
  },
  {
    id: "waffles", name: "Waffles", nameEn: "Waffles",
    items: [
      { name: "Choco fruit waffle", nameEn: "Choco fruit waffle", desc: "330 gr · waffle, cremă ciocolată, fructe de sezon, frișcă", descEn: "330 gr · waffle, chocolate cream, seasonal fruit, whipped cream", price: "33 lei", allergens: ["a1", "a3", "a7"] },
      { name: "White waffle", nameEn: "White waffle", desc: "330 gr · waffle, cremă cu mascarpone, fructe de sezon, ciocolată albă", descEn: "330 gr · waffle, mascarpone cream, seasonal fruit, white chocolate", price: "33 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Caramel waffle", nameEn: "Caramel waffle", desc: "330 gr · waffle, cremă ciocolată, caramel sărat, banane, granola mix", descEn: "330 gr · waffle, chocolate cream, salted caramel, banana, granola mix", price: "34 lei", allergens: ["a1", "a3", "a5", "a7", "a8"] },
      { name: "Raffaello waffle", nameEn: "Raffaello waffle", desc: "330 gr · waffle, cremă cu mascarpone, ciocolată albă, fulgi cocos, mix alune, napolitană", descEn: "330 gr · waffle, mascarpone cream, white chocolate, coconut flakes, mixed nuts, wafer", price: "34 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Snickers waffle", nameEn: "Snickers waffle", desc: "330 gr · waffle, cremă ciocolată, mix sărat de alune, caramel", descEn: "330 gr · waffle, chocolate cream, salted mixed nuts, caramel", price: "34 lei", allergens: ["a1", "a3", "a5", "a7"] },
      { name: "Pistachio waffle", nameEn: "Pistachio waffle", desc: "330 gr · waffle, cremă cu fistic, ciocolată albă, fistic", descEn: "330 gr · waffle, pistachio cream, white chocolate, pistachio", price: "36 lei", allergens: ["a1", "a3", "a5", "a7", "a8"] },
      { name: "Waffle cu mere coapte și înghețată", nameEn: "Waffle with baked apple & ice cream", desc: "330 gr · waffle, măr copt, înghețată, frișcă, topping caramel", descEn: "330 gr · waffle, baked apple, ice cream, whipped cream, caramel topping", price: "35 lei", allergens: ["a1", "a3", "a7"] },
      { name: "Ice cream waffle", nameEn: "Ice cream waffle", desc: "330 gr", descEn: "330 gr", price: "34 lei", allergens: ["a1", "a3", "a7"] }
    ]
  },
  {
    id: "de-post", name: "De post", nameEn: "Fasting / Lenten",
    items: [
      { name: "Salată al tonno", nameEn: "Al tonno salad", desc: "450 gr · mix salată verde, roșii cherry, castraveți, ardei roșu, ceapă roșie, măsline, ton, porumb, dressing ulei de măsline și lămâie, bruschete", descEn: "450 gr · mixed greens, cherry tomatoes, cucumber, red pepper, red onion, olives, tuna, corn, olive oil & lemon dressing, bruschetta", price: "39 lei", allergens: ["a1", "a4"] },
      { name: "Salată vieneză cu șnițel de soia", nameEn: "Viennese salad with soy schnitzel", desc: "450 gr · mix salată verde, avocado, roșii, castraveți, morcovi, varză, ardei, ceapă, șnițel din soia, dressing vinaigrette", descEn: "450 gr · mixed greens, avocado, tomatoes, cucumber, carrot, cabbage, peppers, onion, soy schnitzel, vinaigrette dressing", price: "33 lei", allergens: ["a1", "a6"] },
      { name: "Mămăliguță cu sos de ciuperci de post", nameEn: "Polenta with Lenten mushroom sauce", desc: "600 gr", descEn: "600 gr", price: "32 lei" },
      { name: "Mămăliguță cu sos de hribi", nameEn: "Polenta with porcini sauce", desc: "600 gr", descEn: "600 gr", price: "35 lei" },
      { name: "Mămăliguță cu hribi sote și usturoi", nameEn: "Polenta with sautéed porcini & garlic", desc: "600 gr", descEn: "600 gr", price: "37 lei" },
      { name: "Cartofi wedges", nameEn: "Potato wedges", desc: "150 gr", descEn: "150 gr", price: "12 lei" },
      { name: "Cartofi aurii", nameEn: "Golden roasted potatoes", desc: "150 gr", descEn: "150 gr", price: "12 lei" },
      { name: "Salată orientală", nameEn: "Oriental potato salad", desc: "450 gr · cartofi, ceapă, gogoșari, măsline, ulei, ciuperci, ulei măsline", descEn: "450 gr · potato, onion, peppers, olives, oil, mushrooms, olive oil", price: "25 lei" },
      { name: "Orez cu legume sote", nameEn: "Rice with sautéed vegetables", desc: "200/200 gr", descEn: "200/200 gr", price: "26 lei" },
      { name: "Orez cu ciuperci la tigaie", nameEn: "Rice with pan-fried mushrooms", desc: "200/150 gr", descEn: "200/150 gr", price: "26 lei" },
      { name: "Orez cu legume de sezon la grătar", nameEn: "Rice with grilled seasonal vegetables", desc: "300 gr · legume proaspete, usturoi", descEn: "300 gr · fresh vegetables, garlic", price: "28 lei" },
      { name: "Orez basmati la wok cu legume și sos de soia", nameEn: "Wok basmati rice with vegetables & soy sauce", desc: "350 gr · orez, vinete, ciuperci, dovlecel, morcov, ardei, ghimbir, usturoi, ulei susan, sos soia, pătrunjel, ceapă verde", descEn: "350 gr · rice, eggplant, mushrooms, zucchini, carrot, pepper, ginger, garlic, sesame oil, soy sauce, parsley, green onion", price: "35 lei", allergens: ["a6", "a11"] },
      { name: "Șnițel de soia în crustă cu migdale", nameEn: "Almond-crusted soy schnitzel", desc: "200 gr", descEn: "200 gr", price: "27 lei", allergens: ["a1", "a5", "a6"] },
      { name: "File de șalău în crustă cu susan", nameEn: "Sesame-crusted pike-perch fillet", desc: "200 gr · șalău, susan, pesmet", descEn: "200 gr · pike-perch, sesame, breadcrumbs", price: "39 lei", allergens: ["a1", "a4", "a11"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Păstrăv la tigaie / grătar", nameEn: "Pan-fried / grilled trout", desc: "100 gr", descEn: "100 gr", price: "14 lei", allergens: ["a4"] },
      { name: "Penne cu roșii și busuioc", nameEn: "Penne with tomato & basil", desc: "350 gr · paste, sos de roșii, busuioc", descEn: "350 gr · pasta, tomato sauce, basil", price: "37 lei", allergens: ["a1"] },
      { name: "Penne alla arrabbiata", nameEn: "Penne all'Arrabbiata", desc: "350 gr · sos de roșii, chili, usturoi, pătrunjel verde", descEn: "350 gr · tomato sauce, chili, garlic, parsley", price: "37 lei", allergens: ["a1"] },
      { name: "Penne al tonno", nameEn: "Penne al Tonno", desc: "400 gr · paste, ton, sos roșii, capere, ceapă, anchoa", descEn: "400 gr · pasta, tuna, tomato sauce, capers, onion, anchovy", price: "38 lei", allergens: ["a1", "a4"] },
      { name: "Penne siciliene", nameEn: "Sicilian penne", desc: "400 gr · paste, dovlecel, vinete, ardei, morcov, ciuperci, măsline, roșii cherry, usturoi, oregano, rucola", descEn: "400 gr · pasta, zucchini, eggplant, pepper, carrot, mushrooms, olives, cherry tomatoes, garlic, oregano, arugula", price: "38 lei", allergens: ["a1"] },
      { name: "Guacamole cu semințe", nameEn: "Guacamole with seeds", desc: "250/250 gr · avocado, roșii, usturoi, semințe – servit cu focaccia", descEn: "250/250 gr · avocado, tomatoes, garlic, seeds – served with focaccia", price: "38 lei", allergens: ["a1", "a11"] },
      { name: "Pizza vegetariană cu legume", nameEn: "Vegetarian pizza with vegetables", desc: "500 gr", descEn: "500 gr", price: "36 lei", allergens: ["a1"] },
      { name: "Burger vegetal", nameEn: "Plant-based burger", desc: "90/80/150 gr · chiflă homemade, chiftea vegetală, salată, roșie, sos burger, cartofi pai, pătrunjel, tofu", descEn: "90/80/150 gr · homemade bun, plant patty, lettuce, tomato, burger sauce, fries, parsley, tofu", price: "44 lei", allergens: ["a1", "a6"], note: "* produs congelat", noteEn: "* frozen product" },
      { name: "Ciorbă de legume", nameEn: "Vegetable soup", desc: "300/100 gr · legume asortate, orez, verdeață", descEn: "300/100 gr · mixed vegetables, rice, greens", price: "24 lei" }
    ]
  },
  {
    id: "bere-cidru", name: "Cidru și bere", nameEn: "Cider & beer",
    items: [
      { name: "Blanc", nameEn: "Blanc", desc: "330 ml", descEn: "330 ml", price: "16 lei" },
      { name: "Carlsberg", nameEn: "Carlsberg", desc: "500 ml", descEn: "500 ml", price: "16 lei" },
      { name: "Guinness", nameEn: "Guinness", desc: "440 ml", descEn: "440 ml", price: "19 lei" },
      { name: "Bucur brună", nameEn: "Bucur dark", desc: "350 ml", descEn: "350 ml", price: "16 lei" },
      { name: "Bucur blondă", nameEn: "Bucur lager", desc: "350 ml", descEn: "350 ml", price: "16 lei" },
      { name: "Tuborg", nameEn: "Tuborg", desc: "500 ml", descEn: "500 ml", price: "16 lei" },
      { name: "Carlsberg fără alcool", nameEn: "Carlsberg non-alcoholic", desc: "330 ml", descEn: "330 ml", price: "16 lei" },
      { name: "Tuborg fără alcool", nameEn: "Tuborg non-alcoholic", desc: "330 ml", descEn: "330 ml", price: "16 lei" },
      { name: "Ciuc Radler fără alcool", nameEn: "Ciuc Radler non-alcoholic", desc: "500 ml", descEn: "500 ml", price: "16 lei" },
      { name: "Somersby", nameEn: "Somersby", desc: "330 ml", descEn: "330 ml", price: "16 lei" }
    ]
  },
  {
    id: "spirtoase", name: "Coniac, whiskey & vodka", nameEn: "Spirits",
    items: [
      { name: "Boiar", nameEn: "Boiar brandy", desc: "200 ml", descEn: "200 ml", price: "70 lei" },
      { name: "Versailles", nameEn: "Versailles brandy", desc: "250 ml", descEn: "250 ml", price: "75 lei" },
      { name: "Marele Logofăt", nameEn: "Marele Logofăt brandy", desc: "250 ml", descEn: "250 ml", price: "75 lei" },
      { name: "Marele Logofăt", nameEn: "Marele Logofăt brandy", desc: "500 ml", descEn: "500 ml", price: "140 lei" },
      { name: "Legenda Moldovei", nameEn: "Legenda Moldovei brandy", desc: "200 ml", descEn: "200 ml", price: "70 lei" },
      { name: "Legenda Moldovei", nameEn: "Legenda Moldovei brandy", desc: "500 ml", descEn: "500 ml", price: "140 lei" },
      { name: "Boiar", nameEn: "Boiar brandy", desc: "500 ml", descEn: "500 ml", price: "140 lei" },
      { name: "Roua Moldovei", nameEn: "Roua Moldovei brandy", desc: "100 ml", descEn: "100 ml", price: "40 lei" },
      { name: "Tezaur Divin", nameEn: "Tezaur Divin brandy", desc: "200 ml", descEn: "200 ml", price: "70 lei" },
      { name: "Whiskey Wilson", nameEn: "Wilson whiskey", desc: "500 ml", descEn: "500 ml", price: "120 lei" },
      { name: "Vodka", nameEn: "Vodka", desc: "500 ml", descEn: "500 ml", price: "160 lei" }
    ]
  },
  {
    id: "vin", name: "Vin", nameEn: "Wine",
    items: [
      { name: "Beciul Domnesc", nameEn: "Beciul Domnesc", desc: "187 ml · alb/roșu/rose – sec/demisec/demidulce", descEn: "187 ml · white/red/rosé – dry/semi-dry/semi-sweet", price: "21 lei" },
      { name: "Prosecco", nameEn: "Prosecco", desc: "200 ml", descEn: "200 ml", price: "36 lei" },
      { name: "Muscat", nameEn: "Muscat", desc: "750 ml · alb – dulce", descEn: "750 ml · white – sweet", price: "70 lei" },
      { name: "Pastoral", nameEn: "Pastoral", desc: "750 ml · alb/roșu – licoros/dulce", descEn: "750 ml · white/red – liqueur/sweet", price: "70 lei" },
      { name: "Barriquello", nameEn: "Barriquello", desc: "750 ml · roze / roșu sec, Syrah / Saperavi roșu sec", descEn: "750 ml · rosé / dry red, Syrah / Saperavi dry red", price: "80 lei" },
      { name: "Univers", nameEn: "Univers", desc: "750 ml · roșu sec / alb demisec", descEn: "750 ml · dry red / semi-dry white", price: "80 lei" },
      { name: "Perla Neagră Chardonnay", nameEn: "Perla Neagră Chardonnay", desc: "750 ml · demidulce alb", descEn: "750 ml · semi-sweet white", price: "110 lei" },
      { name: "Negru Comrat", nameEn: "Negru Comrat", desc: "750 ml · roșu – sec", descEn: "750 ml · red – dry", price: "60 lei" },
      { name: "Saperavi Sec", nameEn: "Saperavi Dry", desc: "750 ml · roșu – sec", descEn: "750 ml · red – dry", price: "60 lei" },
      { name: "Comrat Rose", nameEn: "Comrat Rosé", desc: "750 ml · rose – sec/demisec/demidulce", descEn: "750 ml · rosé – dry/semi-dry/semi-sweet", price: "60 lei" },
      { name: "Cramele Moldovei", nameEn: "Cramele Moldovei", desc: "750 ml · alb/roșu – demidulce/demisec", descEn: "750 ml · white/red – semi-sweet/semi-dry", price: "70 lei" },
      { name: "Vin spumant Moldova", nameEn: "Moldova sparkling wine", desc: "750 ml · roșu, alb, rose", descEn: "750 ml · red, white, rosé", price: "100 lei" },
      { name: "Vin spumant fără alcool", nameEn: "Non-alcoholic sparkling wine", desc: "750 ml", descEn: "750 ml", price: "100 lei" },
      { name: "Vin de colecție", nameEn: "Collection wine", desc: "750 ml", descEn: "750 ml", price: "450 lei" }
    ]
  }
];

/* Logical groups for the sticky nav (keeps the tab bar short on mobile). */
const NAV_GROUPS = [
  { label: { ro: "Mâncare", en: "Food" }, ids: ["starter", "mic-dejun", "sandwich", "salate-speciale", "salate", "ciorbe", "extra"] },
  { label: { ro: "Fel principal", en: "Mains" }, ids: ["pui", "porc", "burger", "vita", "traditionale", "peste", "garnituri"] },
  { label: { ro: "Paste & Pizza", en: "Pasta & Pizza" }, ids: ["paste", "pizza", "sosuri"] },
  { label: { ro: "Desert", en: "Dessert" }, ids: ["desert", "waffles"] },
  { label: { ro: "De post", en: "Lenten" }, ids: ["de-post"] },
  { label: { ro: "Băuturi", en: "Drinks" }, ids: ["bauturi-calde", "bauturi-reci", "racoritoare", "cocktails-non-alcool", "cocktails-alcool", "bere-cidru", "spirtoase", "vin"] }
];
