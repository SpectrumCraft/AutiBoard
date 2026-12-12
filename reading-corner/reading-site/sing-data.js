/* =====================================================================
   GAMES → SING ALONG ("Finish the rhyme")
   ---------------------------------------------------------------------
   Each rhyme:
     id      = short name, no spaces
     scene   = the big picture at the top (an emoji)
     lead    = the words read aloud, stopping before the missing word
     answer  = the missing word            pic = its emoji
     rest    = the rest of the line, read after she finds the word
     others  = 2 other picture cards  [word, emoji]
   You can also add your own rhymes from the ⚙️ grown-up panel in the game.
   ===================================================================== */

window.SING_RHYMES = [
  { id: "twinkle",  scene: "🌙", lead: "Twinkle, twinkle, little",        answer: "star",   pic: "⭐",
    rest: "How I wonder what you are.",            others: [["car", "🚗"], ["dog", "🐶"]] },
  { id: "humpty",   scene: "🥚", lead: "Humpty Dumpty sat on a",          answer: "wall",   pic: "🧱",
    rest: "Humpty Dumpty had a great fall.",       others: [["ball", "⚽"], ["hat", "🎩"]] },
  { id: "baa",      scene: "🐑", lead: "Baa, baa, black sheep, have you any", answer: "wool", pic: "🧶",
    rest: "Yes sir, yes sir, three bags full.",    others: [["cup", "☕"], ["sun", "☀️"]] },
  { id: "hickory",  scene: "🐭", lead: "Hickory, dickory, dock. The mouse ran up the", answer: "clock", pic: "🕰️",
    rest: "The clock struck one, the mouse ran down.", others: [["tree", "🌳"], ["car", "🚗"]] },
  { id: "jack",     scene: "🪣", lead: "Jack and Jill went up the",       answer: "hill",   pic: "⛰️",
    rest: "To fetch a pail of water.",             others: [["boat", "⛵"], ["bed", "🛏️"]] },
  { id: "spider",   scene: "🕷️", lead: "The itsy bitsy spider climbed up the water", answer: "spout", pic: "🚰",
    rest: "Down came the rain and washed the spider out.", others: [["apple", "🍎"], ["fish", "🐟"]] },
  { id: "row",      scene: "🌊", lead: "Row, row, row your",              answer: "boat",   pic: "⛵",
    rest: "Gently down the stream.",               others: [["bike", "🚲"], ["car", "🚗"]] },
  { id: "macdonald",scene: "👨‍🌾", lead: "Old MacDonald had a",            answer: "farm",   pic: "🚜",
    rest: "E, I, E, I, O!",                        others: [["shop", "🏪"], ["ball", "⚽"]] },
  { id: "diddle",   scene: "🐄", lead: "Hey diddle diddle, the cat and the", answer: "fiddle", pic: "🎻",
    rest: "The cow jumped over the moon.",         others: [["hat", "🎩"], ["cake", "🎂"]] },
  { id: "mary",     scene: "🌼", lead: "Mary had a little",               answer: "lamb",   pic: "🐑",
    rest: "Its fleece was white as snow.",         others: [["cat", "🐱"], ["bus", "🚌"]] }
];
