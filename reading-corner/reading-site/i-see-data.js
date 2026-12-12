/* =====================================================================
   READING → "I see" slides.
   ---------------------------------------------------------------------
   Easy:  "I see a banana."          Hard: "I see a yellow banana."
   Each slide:
     name / nameNo = the thing (English / Norsk)
     et: true      = Norsk "et" word (et eple → et rødt eple)
     colour        = colour key from COLOURS below
     emoji         = the picture  (or svg: "fish" for the drawn fish,
                     or img: "images/…png" for your own picture)
   To add a slide, copy one line and change it. Order = slide order.
   ===================================================================== */

window.I_SEE_COLOURS = {
  yellow: { en: "yellow", no: "gul",     noT: "gult",    hex: "#F5B800", edge: "#9A6B00" },
  red:    { en: "red",    no: "rød",     noT: "rødt",    hex: "#E0242E", edge: "#8A1218" },
  orange: { en: "orange", no: "oransje", noT: "oransje", hex: "#F07A10", edge: "#9A4600" },
  green:  { en: "green",  no: "grønn",   noT: "grønt",   hex: "#2E9E4A", edge: "#17602A" },
  blue:   { en: "blue",   no: "blå",     noT: "blått",   hex: "#1E6FE0", edge: "#0F3F85" },
  pink:   { en: "pink",   no: "rosa",    noT: "rosa",    hex: "#E8407F", edge: "#8E1D49" },
  purple: { en: "purple", no: "lilla",   noT: "lilla",   hex: "#8A3FC7", edge: "#4E1F78" },
  brown:  { en: "brown",  no: "brun",    noT: "brunt",   hex: "#8B5A2B", edge: "#4F3016" }
};

window.I_SEE = [
  { name: "banana",     nameNo: "banan",      colour: "yellow", emoji: "🍌" },
  { name: "apple",      nameNo: "eple",       colour: "red",    emoji: "🍎", et: true },
  { name: "frog",       nameNo: "frosk",      colour: "green",  emoji: "🐸" },
  { name: "fish",       nameNo: "fisk",       colour: "orange", svg: "fish" },
  { name: "whale",      nameNo: "hval",       colour: "blue",   emoji: "🐳" },
  { name: "pig",        nameNo: "gris",       colour: "pink",   emoji: "🐷" },
  { name: "sun",        nameNo: "sol",        colour: "yellow", emoji: "☀️" },
  { name: "strawberry", nameNo: "jordbær",    colour: "red",    emoji: "🍓", et: true },
  { name: "carrot",     nameNo: "gulrot",     colour: "orange", emoji: "🥕" },
  { name: "eggplant",   nameNo: "aubergine",  colour: "purple", emoji: "🍆" },
  { name: "duckling",   nameNo: "andunge",    colour: "yellow", emoji: "🐥" },
  { name: "butterfly",  nameNo: "sommerfugl", colour: "blue",   emoji: "🦋" },
  { name: "teddy bear", nameNo: "teddybjørn", colour: "brown",  emoji: "🧸" },
  { name: "broccoli",   nameNo: "brokkoli",   colour: "green",  emoji: "🥦" },
  { name: "pumpkin",    nameNo: "gresskar",   colour: "orange", emoji: "🎃", et: true }
];
