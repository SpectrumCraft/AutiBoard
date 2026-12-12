/* =====================================================================
   VOCABULARY → ROOMS
   ---------------------------------------------------------------------
   Each room: id, title / titleNo, colour, cover, items[]
   Each item: en = English word, no = Norsk word (with en/ei/et),
              icon = an emoji, or "svg:name" for a drawing below.
              at = where it stands in the room picture: [centre left %, bottom %, width %]
                   flat: true = lies on the floor (drawn behind everything)
                   on: true   = sits on top of furniture (drawn in front)
              easy: true = one of the 6–7 words shown on the Easy level
              scene = the part of the drawn room picture (rooms-scenes.js) for this word;
                      when a room has a drawn picture, it is used instead of "at"
   To add a word, copy a line. Order = slide order.
   ===================================================================== */

/* simple flat drawings for things that have no emoji */
(function () {
  var S = 'stroke="#5B4636" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function svg(inner) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + inner + "</svg>"; }
  window.ROOM_SVG = {
    "coffee-table": svg(
      '<rect x="10" y="44" width="80" height="10" rx="4" fill="#C68B59" ' + S + '/>' +
      '<rect x="18" y="54" width="7" height="24" rx="2" fill="#A86E43" ' + S + '/><rect x="75" y="54" width="7" height="24" rx="2" fill="#A86E43" ' + S + '/>'),
    "side-table": svg(
      '<ellipse cx="50" cy="38" rx="30" ry="7" fill="#C68B59" ' + S + '/>' +
      '<rect x="46" y="44" width="8" height="34" fill="#A86E43" ' + S + '/>' +
      '<ellipse cx="50" cy="80" rx="18" ry="5" fill="#A86E43" ' + S + '/>'),
    "bedside-table": svg(
      '<rect x="20" y="36" width="60" height="42" rx="4" fill="#C68B59" ' + S + '/>' +
      '<line x1="20" y1="57" x2="80" y2="57" ' + S + '/><circle cx="50" cy="47" r="2.5" fill="#5B4636"/><circle cx="50" cy="68" r="2.5" fill="#5B4636"/>' +
      '<rect x="24" y="78" width="6" height="8" fill="#A86E43" ' + S + '/><rect x="70" y="78" width="6" height="8" fill="#A86E43" ' + S + '/>'),
    "study-table": svg(
      '<rect x="8" y="40" width="84" height="9" rx="3" fill="#C68B59" ' + S + '/>' +
      '<rect x="60" y="49" width="28" height="34" rx="2" fill="#B57A4D" ' + S + '/><line x1="60" y1="66" x2="88" y2="66" ' + S + '/>' +
      '<circle cx="74" cy="57" r="2" fill="#5B4636"/><circle cx="74" cy="75" r="2" fill="#5B4636"/>' +
      '<rect x="14" y="49" width="6" height="34" fill="#A86E43" ' + S + '/>'),
    "floor-lamp": svg(
      '<path d="M34 12h32l8 22H26z" fill="#FFE08A" ' + S + '/>' +
      '<line x1="50" y1="34" x2="50" y2="82" ' + S + '/>' +
      '<ellipse cx="50" cy="84" rx="16" ry="5" fill="#7A8A99" ' + S + '/>'),
    "table-lamp": svg(
      '<path d="M32 16h36l8 24H24z" fill="#FFE08A" ' + S + '/>' +
      '<path d="M42 40h16q8 12 4 26H38q-4-14 4-26z" fill="#5BA8A0" ' + S + '/>' +
      '<rect x="32" y="66" width="36" height="8" rx="3" fill="#A86E43" ' + S + '/>'),
    "rug": svg(
      '<rect x="14" y="26" width="72" height="48" rx="3" fill="#7FB3D5" ' + S + '/>' +
      '<rect x="22" y="34" width="56" height="32" rx="2" fill="none" stroke="#fff" stroke-width="2.5"/>' +
      '<path d="M50 40l8 10-8 10-8-10z" fill="#fff"/>' +
      '<path d="M18 74v6M26 74v6M34 74v6M42 74v6M50 74v6M58 74v6M66 74v6M74 74v6M82 74v6M18 20v6M26 20v6M34 20v6M42 20v6M50 20v6M58 20v6M66 20v6M74 20v6M82 20v6" stroke="#5B4636" stroke-width="2"/>'),
    "cushion": svg(
      '<path d="M20 24q30-8 60 0q8 26 0 52q-30 8-60 0q-8-26 0-52z" fill="#F5B940" ' + S + '/>' +
      '<g fill="#fff"><circle cx="50" cy="40" r="7"/><circle cx="60" cy="50" r="7"/><circle cx="50" cy="60" r="7"/><circle cx="40" cy="50" r="7"/></g><circle cx="50" cy="50" r="5" fill="#F08C3A"/>'),
    "pillow": svg(
      '<path d="M12 34q38-10 76 0q6 16 0 32q-38 10-76 0q-6-16 0-32z" fill="#F4A6BD" ' + S + '/>' +
      '<g fill="#fff"><circle cx="30" cy="44" r="3"/><circle cx="50" cy="52" r="3"/><circle cx="70" cy="44" r="3"/><circle cx="38" cy="60" r="3"/><circle cx="64" cy="60" r="3"/></g>'),
    "blanket": svg(
      '<rect x="14" y="56" width="72" height="20" rx="8" fill="#E77F9B" ' + S + '/>' +
      '<rect x="18" y="40" width="64" height="20" rx="8" fill="#F4A6BD" ' + S + '/>' +
      '<rect x="22" y="24" width="56" height="20" rx="8" fill="#F8C4D3" ' + S + '/>' +
      '<g fill="#fff"><circle cx="36" cy="34" r="2.5"/><circle cx="56" cy="32" r="2.5"/><circle cx="46" cy="50" r="2.5"/><circle cx="66" cy="50" r="2.5"/><circle cx="34" cy="66" r="2.5"/><circle cx="60" cy="66" r="2.5"/></g>'),
    "wardrobe": svg(
      '<rect x="22" y="10" width="56" height="74" rx="3" fill="#C68B59" ' + S + '/>' +
      '<line x1="50" y1="10" x2="50" y2="84" ' + S + '/>' +
      '<line x1="45" y1="40" x2="45" y2="52" stroke="#5B4636" stroke-width="3" stroke-linecap="round"/><line x1="55" y1="40" x2="55" y2="52" stroke="#5B4636" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="26" y="84" width="6" height="6" fill="#A86E43" ' + S + '/><rect x="68" y="84" width="6" height="6" fill="#A86E43" ' + S + '/>'),
    "curtains": svg(
      '<line x1="10" y1="14" x2="90" y2="14" stroke="#7A8A99" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="30" y="18" width="40" height="56" fill="#CFE8F7" ' + S + '/>' +
      '<path d="M14 16h20q-2 30 4 40l-4 30H14z" fill="#F4A6BD" ' + S + '/>' +
      '<path d="M86 16H66q2 30-4 40l4 30h20z" fill="#F4A6BD" ' + S + '/>' +
      '<rect x="18" y="54" width="18" height="5" rx="2" fill="#F5B940"/><rect x="64" y="54" width="18" height="5" rx="2" fill="#F5B940"/>'),
    "ceiling-fan": svg(
      '<rect x="30" y="8" width="40" height="5" rx="2" fill="#C9D3DC" ' + S + '/>' +
      '<line x1="50" y1="13" x2="50" y2="38" ' + S + '/>' +
      '<path d="M50 44L12 52q-6 6 2 8l36-8z" fill="#E9C46A" ' + S + '/>' +
      '<path d="M50 44l38 8q6 6-2 8l-36-8z" fill="#E9C46A" ' + S + '/>' +
      '<ellipse cx="50" cy="46" rx="10" ry="7" fill="#F5D48A" ' + S + '/><circle cx="50" cy="58" r="5" fill="#FFF4CC" ' + S + '/>'),
    "toy-box": svg(
      '<rect x="16" y="44" width="68" height="38" rx="4" fill="#6EA8DC" ' + S + '/>' +
      '<circle cx="34" cy="38" r="10" fill="#E8584F" ' + S + '/>' +
      '<rect x="48" y="28" width="16" height="16" rx="2" fill="#F5B940" ' + S + '/>' +
      '<path d="M70 44l6-14 6 14" fill="#7BC47F" ' + S + '/>' +
      '<path d="M50 56l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#FFE08A" ' + S + '/>'),
    "photo-frame": svg(
      '<rect x="22" y="14" width="56" height="64" rx="4" fill="#5E8FC7" ' + S + '/>' +
      '<rect x="30" y="22" width="40" height="48" fill="#E6F2FA" ' + S + '/>' +
      '<circle cx="42" cy="40" r="6" fill="#F2C9A0" ' + S + '/><path d="M32 70q0-16 10-16t10 16z" fill="#E77F9B" ' + S + '/>' +
      '<circle cx="58" cy="44" r="5" fill="#F2C9A0" ' + S + '/><path d="M50 70q0-13 8-13t8 13z" fill="#7BC47F" ' + S + '/>' +
      '<path d="M60 78l10 10" ' + S + '/>'),
    "armchair": svg(
      '<rect x="26" y="18" width="48" height="40" rx="10" fill="#F5B940" ' + S + '/>' +
      '<rect x="12" y="40" width="18" height="36" rx="8" fill="#F5B940" ' + S + '/><rect x="70" y="40" width="18" height="36" rx="8" fill="#F5B940" ' + S + '/>' +
      '<rect x="28" y="52" width="44" height="18" rx="6" fill="#F8CD6B" ' + S + '/>' +
      '<rect x="18" y="76" width="6" height="8" fill="#A86E43" ' + S + '/><rect x="76" y="76" width="6" height="8" fill="#A86E43" ' + S + '/>'),
    "remote": svg(
      '<rect x="36" y="10" width="28" height="80" rx="12" fill="#3D4652" ' + S + '/>' +
      '<circle cx="50" cy="24" r="4" fill="#E8584F"/>' +
      '<g fill="#C9D3DC"><circle cx="43" cy="40" r="3"/><circle cx="50" cy="40" r="3"/><circle cx="57" cy="40" r="3"/><circle cx="43" cy="50" r="3"/><circle cx="50" cy="50" r="3"/><circle cx="57" cy="50" r="3"/><circle cx="43" cy="60" r="3"/><circle cx="50" cy="60" r="3"/><circle cx="57" cy="60" r="3"/></g>' +
      '<rect x="42" y="70" width="16" height="8" rx="3" fill="#6EA8DC"/>'),
    "speaker": svg(
      '<rect x="28" y="10" width="44" height="80" rx="6" fill="#3D4652" ' + S + '/>' +
      '<circle cx="50" cy="32" r="9" fill="#7A8A99" ' + S + '/><circle cx="50" cy="32" r="3" fill="#3D4652"/>' +
      '<circle cx="50" cy="64" r="15" fill="#7A8A99" ' + S + '/><circle cx="50" cy="64" r="5" fill="#3D4652"/>'),
    "vase": svg(
      '<path d="M38 50h24q8 14 2 32q-2 6-14 6t-14-6q-6-18 2-32z" fill="#4F8FC0" ' + S + '/>' +
      '<line x1="50" y1="50" x2="50" y2="30" stroke="#5E9E57" stroke-width="3"/>' +
      '<path d="M50 40q-10-2-12-10q10 0 12 10z" fill="#7BC47F" ' + S + '/>' +
      '<g fill="#F28AA8" ' + S + '><circle cx="50" cy="16" r="6"/><circle cx="58" cy="22" r="6"/><circle cx="55" cy="31" r="6"/><circle cx="45" cy="31" r="6"/><circle cx="42" cy="22" r="6"/></g><circle cx="50" cy="24" r="5" fill="#F5B940"/>'),
    "magazine": svg(
      '<rect x="24" y="16" width="52" height="68" rx="3" fill="#fff" ' + S + '/>' +
      '<rect x="30" y="22" width="40" height="8" fill="#E8584F"/>' +
      '<rect x="30" y="36" width="40" height="22" fill="#9CCB8B" ' + S + '/><circle cx="62" cy="42" r="4" fill="#F5B940"/>' +
      '<line x1="30" y1="66" x2="70" y2="66" stroke="#9AA5B1" stroke-width="2.5"/><line x1="30" y1="73" x2="60" y2="73" stroke="#9AA5B1" stroke-width="2.5"/>')
  };
})();

window.ROOMS = [
  {
    id: "living-room", title: "Living room", titleNo: "Stue", inNo: "i stua", colour: "#4F8FC0", bg: "#EEF5FB", wall: "#E3EEF7", floor: "#E9D6BE", shelves: [[56.5, 33, 13]], cover: "🛋️",
    items: [
      { en: "Sofa",          no: "en sofa",         icon: "🛋️", at: [40, 86, 26], scene: "obj-sofa", easy: true },
      { en: "Coffee table",  no: "et salongbord",   icon: "svg:coffee-table", at: [46, 100, 16], scene: "obj-coffee-table" },
      { en: "Television",    no: "en TV",           icon: "📺", at: [66, 54, 11], scene: "obj-tv", easy: true },
      { en: "Armchair",      no: "en lenestol",     icon: "svg:armchair", at: [70, 92, 12], scene: "obj-armchair" },
      { en: "Lamp",          no: "en lampe",        icon: "svg:floor-lamp", at: [83, 86, 11], scene: "obj-lamp", easy: true },
      { en: "Window",        no: "et vindu",        icon: "🪟", at: [18, 48, 12], scene: "obj-window", easy: true },
      { en: "Wall picture",  no: "et bilde",        icon: "🖼️", at: [40, 40, 9], scene: "obj-wall-art" },
      { en: "Clock",         no: "en klokke",       icon: "🕰️", at: [53, 33, 5], scene: "obj-clock", easy: true },
      { en: "Bookshelf",     no: "en bokhylle",     icon: "📚", at: [60, 33, 5], scene: "obj-bookshelf" },
      { en: "Indoor plant",  no: "en potteplante",  icon: "🪴", at: [22, 97, 8], scene: "obj-plant", easy: true },
      { en: "Mirror",        no: "et speil",        icon: "🪞", at: [80, 42, 6], scene: "obj-mirror" },
      { en: "Rug",           no: "et teppe",        icon: "svg:rug", at: [46, 105, 30], flat: true, scene: "obj-rug" },
      { en: "Remote control",no: "en fjernkontroll",icon: "svg:remote", at: [52, 85.5, 3.5], on: true, scene: "obj-remote" },
      { en: "Speaker",       no: "en høyttaler",    icon: "svg:speaker", at: [77, 54, 5], scene: "obj-speaker" },
      { en: "Flower vase",   no: "en blomstervase", icon: "svg:vase", at: [10, 79.5, 7], on: true, scene: "obj-vase" },
      { en: "Cushion",       no: "en pute",         icon: "svg:cushion", at: [32, 72, 6], on: true, scene: "obj-cushion" },
      { en: "Door",          no: "en dør",          icon: "🚪", at: [94, 90, 13], scene: "obj-door", easy: true },
      { en: "Candle",        no: "et lys",          icon: "🕯️", at: [48, 85, 3], on: true, scene: "obj-candle" },
      { en: "Magazine",      no: "et blad",         icon: "svg:magazine", at: [42, 85.5, 4], on: true, scene: "obj-magazine" },
      { en: "Side table",    no: "et sidebord",     icon: "svg:side-table", at: [10, 88, 9], scene: "obj-side-table" }
    ]
  },
  {
    id: "kitchen", title: "Kitchen", titleNo: "Kjøkken", inNo: "på kjøkkenet", colour: "#5E8B6A", bg: "#EEF5EF", wall: "#EEF3EC", floor: "#E7E2D8", cover: "🍳",
    items: [
      { en: "Fridge",         no: "et kjøleskap",   icon: "🧊", scene: "obj-fridge", easy: true },
      { en: "Stove",          no: "en komfyr",      icon: "🍳", scene: "obj-stove", easy: true },
      { en: "Cooker hood",    no: "en kjøkkenvifte",icon: "💨", scene: "obj-hood" },
      { en: "Sink",           no: "en vask",        icon: "🚰", scene: "obj-sink", easy: true },
      { en: "Tap",            no: "en kran",        icon: "🚰", scene: "obj-tap", easy: true },
      { en: "Cupboards",      no: "kjøkkenskap",    icon: "🗄️", scene: "obj-cabinets", easy: true },
      { en: "Window",         no: "et vindu",       icon: "🪟", scene: "obj-window", easy: true },
      { en: "Herbs",          no: "urter",          icon: "🌿", scene: "obj-herbs" },
      { en: "Coffee machine", no: "en kaffemaskin", icon: "☕", scene: "obj-coffee-station" },
      { en: "Kitchen island", no: "en kjøkkenøy",   icon: "🟫", scene: "obj-island" },
      { en: "Cutting board",  no: "et skjærebrett", icon: "🪵", scene: "obj-board" },
      { en: "Fruit bowl",     no: "en fruktskål",   icon: "🍊", scene: "obj-bowl" },
      { en: "Frying pan",     no: "en stekepanne",  icon: "🍳", scene: "obj-pan", easy: true },
      { en: "Stools",         no: "krakker",        icon: "🪑", scene: "obj-bar-stools" },
      { en: "Lamps",          no: "lamper",         icon: "💡", scene: "obj-pendant-lights" },
      { en: "Rug",            no: "et teppe",       icon: "🟨", scene: "obj-runner-rug" }
    ]
  },
  {
    id: "kids-room", title: "Kids' room", titleNo: "Barnerom", inNo: "på barnerommet", colour: "#D07A62", bg: "#FBEFEA", wall: "#F7F2EA", floor: "#EAD7BC", cover: "🧸",
    items: [
      { en: "Bed",          no: "en seng",       icon: "🛏️", scene: "obj-bunk-bed", easy: true },
      { en: "Pillow",       no: "en pute",       icon: "svg:pillow", scene: "obj-pillow", easy: true },
      { en: "Ladder",       no: "en stige",      icon: "🪜", scene: "obj-ladder" },
      { en: "Window",       no: "et vindu",      icon: "🪟", scene: "obj-window", easy: true },
      { en: "Curtains",     no: "gardiner",      icon: "svg:curtains", scene: "obj-curtains" },
      { en: "Wardrobe",     no: "et klesskap",   icon: "svg:wardrobe", scene: "obj-wardrobe", easy: true },
      { en: "Bookshelf",    no: "en bokhylle",   icon: "📚", scene: "obj-bookshelf", easy: true },
      { en: "Pictures",     no: "bilder",        icon: "🖼️", scene: "obj-pictures" },
      { en: "Flags",        no: "flagg",         icon: "🎏", scene: "obj-flags" },
      { en: "Desk",         no: "et skrivebord", icon: "svg:study-table", scene: "obj-desk" },
      { en: "Chair",        no: "en stol",       icon: "🪑", scene: "obj-chair", easy: true },
      { en: "Lamp",         no: "en lampe",      icon: "svg:table-lamp", scene: "obj-desk-lamp" },
      { en: "Pencils",      no: "blyanter",      icon: "✏️", scene: "obj-pencils" },
      { en: "Drawing book", no: "en tegnebok",   icon: "📒", scene: "obj-drawing-book" },
      { en: "Tent",         no: "et telt",       icon: "⛺", scene: "obj-play-tent" },
      { en: "Toy box",      no: "en lekekasse",  icon: "svg:toy-box", scene: "obj-toy-chest" },
      { en: "Teddy bear",   no: "en teddybjørn", icon: "🧸", scene: "obj-teddy", easy: true },
      { en: "Easel",        no: "et staffeli",   icon: "🎨", scene: "obj-easel" },
      { en: "Rug",          no: "et teppe",      icon: "svg:rug", scene: "obj-rug" }
    ]
  }
];
