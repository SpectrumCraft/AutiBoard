/* =====================================================================
   FIRST & THEN — the picture cards to choose from.
   ---------------------------------------------------------------------
   Each card:
     label = word on the card            say = what is spoken (optional)
     labelNo / sayNo = the same in Norsk
     img   = picture file (optional)     emoji = shown if no picture
   Real photos of Erisha's own things work best — add them as img.
   You can also add your own cards on the page with "➕ Add my own".
   ===================================================================== */

window.FT_GROUPS = [
  { id: "routine", title: "Daily routine", titleNo: "Daglig rutine", icon: "🏠", items: [
    { label: "Eat", labelNo: "Spise", sayNo: "spise mat",          say: "eat food",      emoji: "🍽️" },
    { label: "Drink water", labelNo: "Drikke vann",                         emoji: "🥛" },
    { label: "Brush teeth", labelNo: "Pusse tenner",  img: "images/count/toothbrush.png", emoji: "🪥" },
    { label: "Bath", labelNo: "Bade", sayNo: "badetid",         say: "bath time",     emoji: "🛁" },
    { label: "Toilet", labelNo: "Do", sayNo: "gå på do",                              emoji: "🚽" },
    { label: "Wash hands", labelNo: "Vaske hender",                          emoji: "🧼" },
    { label: "Get dressed", labelNo: "Kle på seg",  img: "images/count/t-shirt.png",    emoji: "👕" },
    { label: "Shoes on", labelNo: "Sko på",     img: "images/count/shoe.png",       emoji: "👟" },
    { label: "Comb hair", labelNo: "Gre håret",                           emoji: "💇" },
    { label: "Medicine", labelNo: "Medisin",                            emoji: "💊" },
    { label: "Tidy up", labelNo: "Rydde", sayNo: "rydde leker",      say: "tidy up toys",  emoji: "🧺" },
    { label: "Sleep", labelNo: "Sove",                               emoji: "🛏️" }
  ]},
  { id: "learn", title: "Learning", titleNo: "Læring", icon: "✏️", items: [
    { label: "Homework", labelNo: "Lekser",                            emoji: "✏️" },
    { label: "Read a book", labelNo: "Lese bok",                         emoji: "📖" },
    { label: "Writing", labelNo: "Skrive",                             emoji: "✍️" },
    { label: "Puzzle", labelNo: "Puslespill",                              emoji: "🧩" },
    { label: "Colouring", labelNo: "Fargelegge",                           emoji: "🖍️" },
    { label: "Therapy", labelNo: "Terapi", sayNo: "terapitime",      say: "therapy time",  emoji: "🗣️" },
    { label: "Sit and wait", labelNo: "Sitte og vente",                        emoji: "🪑" },
    { label: "Quiet hands", labelNo: "Rolige hender",                         emoji: "🙌" },
    { label: "Listen", labelNo: "Lytte",                              emoji: "👂" },
    { label: "School", labelNo: "Skole",                              emoji: "🏫" }
  ]},
  { id: "out", title: "Going out", titleNo: "Ut på tur", icon: "🚗", items: [
    { label: "Car", labelNo: "Bil", sayNo: "kjøre bil",          say: "car ride",      emoji: "🚗" },
    { label: "School bus", labelNo: "Skolebuss",                          emoji: "🚌" },
    { label: "Doctor", labelNo: "Lege",                              emoji: "🩺" },
    { label: "Shop", labelNo: "Butikk",                                emoji: "🛒" },
    { label: "Haircut", labelNo: "Frisør",                             emoji: "💈" },
    { label: "Walk", labelNo: "Gå tur",                                emoji: "🚶" },
    { label: "Park", labelNo: "Park",                                emoji: "🌳" },
    { label: "Home", labelNo: "Hjem", sayNo: "gå hjem",         say: "go home",       emoji: "🏡" }
  ]},
  { id: "fun", title: "Fun & treats", titleNo: "Moro og godbiter", icon: "⭐", items: [
    { label: "Ice cream", labelNo: "Is",    img: "images/count/ice-cream.png", emoji: "🍦" },
    { label: "Cookie", labelNo: "Kjeks",       img: "images/count/cookie.png",    emoji: "🍪" },
    { label: "Cupcake", labelNo: "Cupcake",      img: "images/count/cupcake.png",   emoji: "🧁" },
    { label: "Chocolate", labelNo: "Sjokolade",                           emoji: "🍫" },
    { label: "CoComelon", labelNo: "CoComelon",    img: "images/cocomelon-cover.png", emoji: "🍉" },
    { label: "Tablet", labelNo: "Nettbrett", sayNo: "nettbrett-tid",       say: "tablet time", img: "images/count/tablet.png", emoji: "📱" },
    { label: "TV", labelNo: "TV", sayNo: "TV-tid",           say: "TV time",       emoji: "📺" },
    { label: "Music", labelNo: "Musikk",                               emoji: "🎵" },
    { label: "Dance", labelNo: "Danse",                               emoji: "💃" },
    { label: "Sing", labelNo: "Synge",                                emoji: "🎤" },
    { label: "Bubbles", labelNo: "Såpebobler",                             emoji: "🫧" },
    { label: "Swing", labelNo: "Huske",                               emoji: "🛝" },
    { label: "Play", labelNo: "Leke", sayNo: "leketid",         say: "play time",     emoji: "🧸" },
    { label: "Ball", labelNo: "Ball",                                emoji: "⚽" },
    { label: "Outside", labelNo: "Ute", sayNo: "leke ute",      say: "play outside",  emoji: "🌞" },
    { label: "Big hug", labelNo: "Stor klem",                             emoji: "🤗" },
    { label: "Sticker", labelNo: "Klistremerke",                             emoji: "⭐" }
  ]}
];
