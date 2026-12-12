/* =====================================================================
   STORY BOOK → "The Bear and the Bee"
   ---------------------------------------------------------------------
   Each page:
     img   = picture (in images/stories/bear-bee/)
     text  = the sentence  { en, no }
     find  = things to find in the picture. x / y = centre (% of the
             picture's width / height), r = size (% of width).
             say = what is said when she finds it.
     feel  = "How does Bear feel?" choices; answer = the story's feeling
     tip   = small idea for the grown-up (shown when 👪 is on)
   page type "breathe" = the calm breathing page, "end" = last page.
   ===================================================================== */

window.STORY = {
  title: { en: "The Bear and the Bee", no: "Bjørnen og bien" },
  who:   { en: "Bear", no: "Bjørnen" },
  dir: "images/stories/bear-bee/",
  pages: [
    { img: "beehive.jpg", cover: true,
      text: { en: "The Bear and the Bee", no: "Bjørnen og bien" },
      tip:  { en: "Sit close together. Let her press ▶ to turn the page.",
              no: "Sitt tett sammen. La henne trykke ▶ for å bla." } },

    { img: "cupboard.jpg",
      text: { en: "Bear wants honey. But the jar is empty!", no: "Bjørnen vil ha honning. Men glasset er tomt!" },
      find: [
        { en: "the empty jar", no: "det tomme glasset", icon: "🫙", x: 24, y: 68, r: 7,
          say: { en: "Empty! No honey.", no: "Tomt! Ingen honning." } },
        { en: "the cat", no: "katten", icon: "🐱", x: 70, y: 81, r: 7,
          say: { en: "The cat is sleeping. Shh!", no: "Katten sover. Hysj!" } }
      ],
      feel: { choices: ["sad", "happy", "scared"], answer: "sad" },
      tip:  { en: "Make a sad face like Bear. Turn an empty cup upside down together.",
              no: "Lag et trist ansikt som Bjørnen. Snu en tom kopp opp ned sammen." } },

    { img: "beehive.jpg",
      text: { en: "Bear finds a beehive in a tree. Mmm, honey!", no: "Bjørnen finner en bikube i et tre. Mmm, honning!" },
      find: [
        { en: "the beehive", no: "bikuben", icon: "🍯", x: 82, y: 21, r: 8,
          say: { en: "The beehive. The honey is inside.", no: "Bikuben. Honningen er inni." } },
        { en: "the bee", no: "bien", icon: "🐝", x: 75, y: 32, r: 5,
          say: { en: "Bzzz! Go away, Bear! This is not your honey!", no: "Bzzz! Gå vekk, Bjørn! Dette er ikke din honning!" } }
      ],
      feel: { choices: ["happy", "sad", "angry"], answer: "happy" },
      tip:  { en: "Rub your tummy and say “Mmm!”. Make a buzzing sound together.",
              no: "Gni på magen og si «Mmm!». Lag en summelyd sammen." } },

    { img: "beehive.jpg",
      text: { en: "Bear does not listen. The bee stings his nose. Ouch!", no: "Bjørnen hører ikke etter. Bien stikker ham på nesen. Au!" },
      find: [
        { en: "Bear's nose", no: "nesen til Bjørnen", icon: "👃", x: 73, y: 36, r: 5,
          say: { en: "Ouch! My nose!", no: "Au! Nesen min!" } },
        { en: "the beehive", no: "bikuben", icon: "🍯", x: 82, y: 21, r: 8,
          say: { en: "This is the bees' home.", no: "Dette er biene sitt hjem." } }
      ],
      feel: { choices: ["angry", "happy", "sad"], answer: "angry" },
      tip:  { en: "Touch your own nose, then hers, gently. “Ouch!”",
              no: "Ta forsiktig på din egen nese, så hennes. «Au!»" } },

    { img: "chase.jpg",
      text: { en: "Bear gets very angry. He breaks the beehive. Lots of bees chase him!", no: "Bjørnen blir veldig sint. Han knuser bikuben. Mange bier jager ham!" },
      find: [
        { en: "the broken beehive", no: "den knuste bikuben", icon: "🍯", x: 20, y: 61, r: 9,
          say: { en: "Crash! The beehive is broken.", no: "Krasj! Bikuben er knust." } },
        { en: "the bees", no: "biene", icon: "🐝", x: 46, y: 36, r: 11,
          say: { en: "Bzzz bzzz bzzz! So many bees!", no: "Bzzz bzzz bzzz! Så mange bier!" } },
        { en: "Bear's red nose", no: "den røde nesen", icon: "🔴", x: 80, y: 31, r: 5,
          say: { en: "His nose is red. Ouch!", no: "Nesen hans er rød. Au!" } }
      ],
      feel: { choices: ["scared", "happy", "sad"], answer: "scared" },
      tip:  { en: "Run your fingers up her arm like busy bees: “bzzz!”",
              no: "La fingrene løpe opp armen hennes som travle bier: «bzzz!»" } },

    { img: "medicine.jpg",
      text: { en: "Bear runs home. Mrs. Bear helps him with medicine.", no: "Bjørnen løper hjem. Fru Bjørn hjelper ham med medisin." },
      find: [
        { en: "the medicine", no: "medisinen", icon: "🧴", x: 55, y: 54, r: 6,
          say: { en: "Medicine for the stings.", no: "Medisin for stikkene." } },
        { en: "Mrs. Bear", no: "Fru Bjørn", icon: "🐻", x: 65, y: 24, r: 8,
          say: { en: "Mrs. Bear is kind. She helps.", no: "Fru Bjørn er snill. Hun hjelper." } },
        { en: "the cat", no: "katten", icon: "🐱", x: 95, y: 81, r: 5,
          say: { en: "Meow! The cat is sleeping.", no: "Mjau! Katten sover." } }
      ],
      feel: { choices: ["sad", "happy", "angry"], answer: "sad" },
      tip:  { en: "Give a gentle hug, like Mrs. Bear. Pretend to put cream on her arm.",
              no: "Gi en myk klem, som Fru Bjørn. Lat som du smører krem på armen hennes." } },

    { img: "medicine.jpg",
      text: { en: "And look! There is honey at home!", no: "Og se! Det er honning hjemme!" },
      find: [
        { en: "the honey", no: "honningen", icon: "🍯", x: 62, y: 69, r: 6,
          say: { en: "Honey! Yum yum!", no: "Honning! Nam nam!" } },
        { en: "little Bear", no: "lille Bjørn", icon: "🐻", x: 38, y: 45, r: 8,
          say: { en: "Bear feels better now.", no: "Bjørnen har det bedre nå." } }
      ],
      feel: { choices: ["happy", "sad", "scared"], answer: "happy" },
      tip:  { en: "Big smiles! Share a real taste of something sweet together.",
              no: "Store smil! Smak på noe søtt sammen." } },

    { type: "breathe",
      text: { en: "When we feel angry, we stop and breathe.", no: "Når vi blir sinte, stopper vi og puster." },
      tip:  { en: "Breathe together, hand on tummy. Then let her tap how she feels.",
              no: "Pust sammen, hånd på magen. La henne så trykke på hvordan hun har det." } },

    { type: "end", text: { en: "The end", no: "Slutt" } }
  ]
};
