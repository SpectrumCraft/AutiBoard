/* =====================================================================
   VOCABULARY — the word groups inside the Vocabulary card.
   ---------------------------------------------------------------------
   Each group:
     id     = short name, no spaces (used in the web address)
     title  = name on the card
     cover  = picture shown on the card
     words  = the word cards inside it
   Each word:
     word   = what is shown and spoken      wordNo = the same in Norsk
     img    = picture file (PNG with a clear background works best)
     emoji  = shown until the picture file exists

   To add a word: put the picture in images/count/ (or images/vocab/),
   then copy a line and change the word and file name.
   To add a group: copy a whole { id: ... } block.
   ===================================================================== */

window.VOCAB = [
  {
    id: "clothes",
    title: "Clothes",
    titleNo: "Klær",
    cover: "images/vocab/clothes/t-shirt.jpg",
    words: [
      { word: "Pant",        wordNo: "Bukse",     img: "images/vocab/clothes/pant.jpg",        emoji: "👖" },
      { word: "Socks",       wordNo: "Sokker",    img: "images/vocab/clothes/socks.jpg",       emoji: "🧦" },
      { word: "Gloves",      wordNo: "Votter",    img: "images/vocab/clothes/gloves.jpg",      emoji: "🧤" },
      { word: "Skirt",       wordNo: "Skjørt",    img: "images/vocab/clothes/skirt.jpg",       emoji: "👗" },
      { word: "T-shirt",     wordNo: "T-skjorte", img: "images/vocab/clothes/t-shirt.jpg",     emoji: "👕" },
      { word: "Dress",       wordNo: "Kjole",     img: "images/vocab/clothes/dress.jpg",       emoji: "👗" },
      { word: "Night dress", wordNo: "Nattøy",    img: "images/vocab/clothes/night-dress.jpg", emoji: "🛌" },
      { word: "Winter cap",  wordNo: "Vinterlue", img: "images/vocab/clothes/winter-cap.jpg",  emoji: "🧢" }
    ]
  },
  {
    id: "daily-objects",
    title: "Daily objects",
    titleNo: "Ting hjemme",
    cover: "images/count/toothbrush.png",
    words: [
      { word: "Toothbrush", wordNo: "Tannbørste", img: "images/count/toothbrush.png", emoji: "🪥" },
      { word: "Bucket", wordNo: "Bøtte",     img: "images/count/bucket.png",     emoji: "🪣" },
      { word: "Scissors", wordNo: "Saks",   img: "images/count/scissors.png",   emoji: "✂️" },
      { word: "Tablet", wordNo: "Nettbrett",     img: "images/count/tablet.png",     emoji: "📱" },
      { word: "Bell", wordNo: "Bjelle",       img: "images/count/bell.png",       emoji: "🔔" },
      { word: "Lipstick", wordNo: "Leppestift",   img: "images/count/lipstick.png",   emoji: "💄" }
    ]
  },
  {
    id: "family",
    title: "Family",
    titleNo: "Familie",
    countLabel: "7 words · 7 photos", countLabelNo: "7 ord · 7 bilder",
    cover: "images/vocab/family/erisha.jpg",
    words: [
      { word: "Erisha", wordNo: "Erisha", img: "images/vocab/family/erisha.jpg", emoji: "👧" },
      { word: "Mummy", wordNo: "Mamma",  img: "images/vocab/family/mummy.jpg",  emoji: "👩" },
      { word: "Papa", wordNo: "Pappa",   img: "images/vocab/family/papa.jpg",   emoji: "👨" },
      { word: "Dadi", wordNo: "Farmor",   img: "images/vocab/family/dadi.jpg",   emoji: "👵" },
      { word: "Dada", wordNo: "Farfar",   img: "images/vocab/family/dada.jpg",   emoji: "👴" },
      { word: "Nani", wordNo: "Mormor",   img: "images/vocab/family/nani.jpg",   emoji: "👵" },
      { word: "Nana", wordNo: "Morfar",   img: "images/vocab/family/nana.jpg",   emoji: "👴" },
      { word: "", photo: true, img: "images/vocab/family/photo-1.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-2.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-3.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-4.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-5.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-6.jpg", emoji: "📷" },
      { word: "", photo: true, img: "images/vocab/family/photo-7.jpg", emoji: "📷" }
    ]
  },
  {
    id: "rooms",
    title: "Rooms",
    titleNo: "Rom",
    link: "rooms.html",          /* opens its own page; words are in rooms-data.js */
    emoji: "🏠",
    countLabel: "3 rooms", countLabelNo: "3 rom",
    words: []
  }
];
