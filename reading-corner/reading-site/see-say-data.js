/* =====================================================================
   SEE & SAY — "I see a red ___" pages.
   ---------------------------------------------------------------------
   Each colour page:
     colour = the word shown in colour     hex = its colour
     items  = the things around the sentence (4–6 works best)
   Norsk: no/noT/noPl = colour word (en rød / et rødt / de røde),
          nameNo = item name, et: true when it is an "et" word (et eple).
   Each item:
     name  = said and shown ("apple")
     img   = picture file (PNG with a clear background), or leave out
     emoji = shown when there's no picture
   ===================================================================== */

window.SEE_SAY = [
  { colour: "red", hex: "#E0242E", no: "rød", noT: "rødt", noPl: "røde", items: [
    { name: "apple", nameNo: "eple", et: true,      emoji: "🍎" },
    { name: "strawberry", nameNo: "jordbær", et: true, emoji: "🍓" },
    { name: "tomato", nameNo: "tomat",     emoji: "🍅" },
    { name: "crab", nameNo: "krabbe",       emoji: "🦀" },
    { name: "car", nameNo: "bil",        emoji: "🚗" },
    { name: "rose", nameNo: "rose",       emoji: "🌹" }
  ]},
  { colour: "blue", hex: "#1E6FE0", no: "blå", noT: "blått", noPl: "blå", items: [
    { name: "bucket", nameNo: "bøtte",    img: "images/count/bucket.png",  emoji: "🪣" },
    { name: "slipper", nameNo: "tøffel",   img: "images/count/slipper.png", emoji: "🩴" },
    { name: "whale", nameNo: "hval",     emoji: "🐳" },
    { name: "butterfly", nameNo: "sommerfugl", emoji: "🦋" }
  ]},
  { colour: "yellow", hex: "#E6A800", no: "gul", noT: "gult", noPl: "gule", items: [
    { name: "banana", nameNo: "banan",    img: "images/count/banana.png", emoji: "🍌" },
    { name: "bell", nameNo: "bjelle",      img: "images/count/bell.png",   emoji: "🔔" },
    { name: "lemon", nameNo: "sitron",     emoji: "🍋" },
    { name: "chick", nameNo: "kylling",     emoji: "🐥" },
    { name: "sunflower", nameNo: "solsikke", emoji: "🌻" }
  ]},
  { colour: "green", hex: "#2E9E4A", no: "grønn", noT: "grønt", noPl: "grønne", items: [
    { name: "broccoli", nameNo: "brokkoli", img: "images/count/broccoli.png", emoji: "🥦" },
    { name: "T-shirt", nameNo: "T-skjorte",  img: "images/count/t-shirt.png",  emoji: "👕" },
    { name: "frog", nameNo: "frosk",     emoji: "🐸" },
    { name: "turtle", nameNo: "skilpadde",   emoji: "🐢" },
    { name: "cactus", nameNo: "kaktus",   emoji: "🌵" }
  ]},
  { colour: "orange", hex: "#F07A10", no: "oransje", noT: "oransje", noPl: "oransje", items: [
    { name: "carrot", nameNo: "gulrot",     img: "images/count/carrot.png",     emoji: "🥕" },
    { name: "orange", nameNo: "appelsin",     img: "images/count/orange.png",     emoji: "🍊" },
    { name: "pumpkin", nameNo: "gresskar", et: true,    img: "images/count/pumpkin.png",    emoji: "🎃" },
    { name: "helicopter", nameNo: "helikopter", et: true, img: "images/count/helicopter.png", emoji: "🚁" },
    { name: "basketball", nameNo: "basketball", emoji: "🏀" }
  ]},
  { colour: "pink", hex: "#E8407F", no: "rosa", noT: "rosa", noPl: "rosa", items: [
    { name: "cupcake", nameNo: "cupcake",  img: "images/count/cupcake.png",  emoji: "🧁" },
    { name: "lipstick", nameNo: "leppestift", img: "images/count/lipstick.png", emoji: "💄" },
    { name: "flamingo", nameNo: "flamingo", emoji: "🦩" },
    { name: "pig", nameNo: "gris",      emoji: "🐷" },
    { name: "flower", nameNo: "blomst",   emoji: "🌸" }
  ]}
];
