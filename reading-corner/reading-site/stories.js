/* =====================================================================
   STORIES — this is the only file you edit to add or change content.
   ---------------------------------------------------------------------
   Each story looks like this:

   {
     id: "brushing-teeth",            // unique, lowercase, no spaces
     category: "social",              // "social" | "reading" | "favourites" | "seesay"
     title:    { en: "Brushing my teeth", hi: "दाँत साफ़ करना" },
     cover: "🪥",                     // emoji shown on the library card
     slides: [
       { pic: "☀️", en: "Morning time.", hi: "सुबह हो गई।" },
       { img: "images/my-toothbrush.jpg", en: "My toothbrush.", hi: "मेरा टूथब्रश।" }
     ]
   },

   Per slide:
     pic   = an emoji picture  (use this OR img)
     img   = a photo you put in the /images folder (real photos of your
             own home, school, bathroom work best for social stories)
     en    = English text  (keep it to 1–3 words for a pre-reader)
     hi    = Hindi text
     color = optional text colour, e.g. "#C0392B" (used in Colours)

   Copy an existing story, change the text, save, upload. That's it.
   ===================================================================== */

window.STORIES = [

  {
    id: "see-and-say",
    category: "seesay",
    title: { en: "CoComelon", hi: "कोकोमेलन" },
    coverImg: "images/cocomelon-cover.png",
    cover: "🖼️",
    slides: [
      /* ---- Potty time ---- */
      {
        img: "images/see-say/potty-time.jpg",
        pic: "👩🚽\n👶",
        en: "Mom shows JJ his new potty.",
        hi: "माँ जेजे को उसकी नई पॉटी दिखाती हैं।",
        q: [
          { en: "Where are they?", hi: "वे कहाँ हैं?",
            a: { en: "In the bathroom.", hi: "बाथरूम में।" } },
          { en: "What is Mom showing JJ?", hi: "माँ जेजे को क्या दिखा रही हैं?",
            a: { en: "The potty.", hi: "पॉटी।" } },
          { en: "What colour is the potty?", hi: "पॉटी किस रंग की है?",
            a: { en: "Blue.", hi: "नीली।" } },
          { en: "What is on the wall?", hi: "दीवार पर क्या है?",
            a: { en: "An octopus and fish.", hi: "ऑक्टोपस और मछलियाँ।" } }
        ]
      },
      /* ---- Watermelon in the park ---- */
      {
        img: "images/see-say/watermelon-park.jpg",
        pic: "👶🍉\n🌳🎒",
        en: "JJ is eating watermelon in the park.",
        hi: "जेजे पार्क में तरबूज़ खा रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the park.", hi: "पार्क में।" } },
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Eating watermelon.", hi: "तरबूज़ खा रहा है।" } },
          { en: "What's the weather like?", hi: "मौसम कैसा है?",
            a: { en: "Sunny.", hi: "धूप वाला।" } },
          { en: "What colour is the bag?", hi: "बैग किस रंग का है?",
            a: { en: "Blue.", hi: "नीला।" } }
        ]
      },
      /* ---- Playing at the beach ---- */
      {
        img: "images/see-say/beach-play.jpg",
        pic: "👶🏖️\n🪣🐚",
        en: "JJ is playing in the sand at the beach.",
        hi: "जेजे समुद्र किनारे रेत में खेल रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "At the beach.", hi: "समुद्र किनारे।" } },
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Playing in the sand.", hi: "रेत में खेल रहा है।" } },
          { en: "What colour is the bucket?", hi: "बाल्टी किस रंग की है?",
            a: { en: "Green.", hi: "हरी।" } },
          { en: "What can you see in the sand?", hi: "रेत में क्या दिख रहा है?",
            a: { en: "Seashells.", hi: "सीपियाँ।" } }
        ]
      },
      /* ---- Eating broccoli ---- */
      {
        img: "images/see-say/broccoli-lunch.jpg",
        pic: "👶🥦\n🍽️",
        en: "JJ eats broccoli in his high chair.",
        hi: "जेजे अपनी ऊँची कुर्सी पर बैठकर ब्रोकली खा रहा है।",
        q: [
          { en: "Where is JJ sitting?", hi: "जेजे कहाँ बैठा है?",
            a: { en: "In his high chair.", hi: "अपनी ऊँची कुर्सी पर।" } },
          { en: "What is JJ eating?", hi: "जेजे क्या खा रहा है?",
            a: { en: "Broccoli.", hi: "ब्रोकली।" } },
          { en: "What colour is the broccoli?", hi: "ब्रोकली किस रंग की है?",
            a: { en: "Green.", hi: "हरी।" } },
          { en: "What is JJ holding?", hi: "जेजे के हाथ में क्या है?",
            a: { en: "A fork.", hi: "काँटा।" } }
        ]
      },
      /* ---- Building a snowman ---- */
      {
        img: "images/see-say/snowman.jpg",
        shape: "tall",
        pic: "👶⛄\n❄️🥕",
        en: "JJ is building a snowman.",
        hi: "जेजे बर्फ़ का पुतला बना रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the snow.", hi: "बर्फ़ में।" } },
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Building a snowman.", hi: "बर्फ़ का पुतला बना रहा है।" } },
          { en: "What is the snowman's nose?", hi: "पुतले की नाक किससे बनी है?",
            a: { en: "A carrot.", hi: "गाजर से।" } },
          { en: "What colour is JJ's hat?", hi: "जेजे की टोपी किस रंग की है?",
            a: { en: "Blue.", hi: "नीली।" } }
        ]
      },
      /* ---- Christmas tree ---- */
      {
        img: "images/see-say/christmas-tree.jpg",
        shape: "tall",
        pic: "👶🎄\n🎁",
        en: "JJ decorates the Christmas tree.",
        hi: "जेजे क्रिसमस ट्री सजा रहा है।",
        q: [
          { en: "What festival is it?", hi: "कौन सा त्योहार है?",
            a: { en: "Christmas.", hi: "क्रिसमस।" } },
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Decorating the tree.", hi: "पेड़ सजा रहा है।" } },
          { en: "What colour is the ball in his hand?", hi: "उसके हाथ वाली गेंद किस रंग की है?",
            a: { en: "Red.", hi: "लाल।" } },
          { en: "What is under the tree?", hi: "पेड़ के नीचे क्या है?",
            a: { en: "Presents.", hi: "तोहफ़े।" } }
        ]
      },
      /* ---- Washing dishes ---- */
      {
        img: "images/see-say/washing-dishes.jpg",
        shape: "tall",
        pic: "👶🍽️\n🧽🚰",
        en: "JJ is washing the dishes.",
        hi: "जेजे बर्तन धो रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the kitchen.", hi: "रसोई में।" } },
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Washing the dishes.", hi: "बर्तन धो रहा है।" } },
          { en: "What is JJ using?", hi: "जेजे किससे धो रहा है?",
            a: { en: "A sponge.", hi: "स्पंज से।" } },
          { en: "What colour is the sponge?", hi: "स्पंज किस रंग का है?",
            a: { en: "Blue and yellow.", hi: "नीला और पीला।" } }
        ]
      },
      /* ---- Playing the piano ---- */
      {
        img: "images/see-say/piano.jpg",
        shape: "tall",
        pic: "👶🎹\n🥁",
        en: "JJ is playing the piano.",
        hi: "जेजे पियानो बजा रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the playroom.", hi: "खेलने वाले कमरे में।" } },
          { en: "What is JJ playing?", hi: "जेजे क्या बजा रहा है?",
            a: { en: "The piano.", hi: "पियानो।" } },
          { en: "What colour is the piano?", hi: "पियानो किस रंग का है?",
            a: { en: "Yellow.", hi: "पीला।" } },
          { en: "What other instrument is on the floor?", hi: "ज़मीन पर और कौन सा बाजा है?",
            a: { en: "A drum.", hi: "ढोल।" } }
        ]
      },
      /* ---- Dragon boat ---- */
      {
        img: "images/see-say/dragon-boat.jpg",
        shape: "tall",
        pic: "👶🚣\n🐉🌊",
        en: "The children are rowing a dragon boat.",
        hi: "बच्चे ड्रैगन नाव चला रहे हैं।",
        q: [
          { en: "Where are the children?", hi: "बच्चे कहाँ हैं?",
            a: { en: "On the water.", hi: "पानी पर।" } },
          { en: "What are the children doing?", hi: "बच्चे क्या कर रहे हैं?",
            a: { en: "Rowing a boat.", hi: "नाव चला रहे हैं।" } },
          { en: "What is JJ holding?", hi: "जेजे के हाथ में क्या है?",
            a: { en: "A paddle.", hi: "चप्पू।" } },
          { en: "What colour is the dragon's head?", hi: "ड्रैगन का सिर किस रंग का है?",
            a: { en: "Blue.", hi: "नीला।" } }
        ]
      },
      /* ---- Camping ---- */
      {
        img: "images/see-say/camping.jpg",
        shape: "tall",
        pic: "👶🏕️\n🔥🍢",
        en: "The children are camping by the lake.",
        hi: "बच्चे झील के किनारे कैंपिंग कर रहे हैं।",
        q: [
          { en: "Where are the children?", hi: "बच्चे कहाँ हैं?",
            a: { en: "By the lake.", hi: "झील के किनारे।" } },
          { en: "What is JJ cooking?", hi: "जेजे क्या पका रहा है?",
            a: { en: "Food on the grill.", hi: "ग्रिल पर खाना।" } },
          { en: "What is the girl playing?", hi: "लड़की क्या बजा रही है?",
            a: { en: "A guitar.", hi: "गिटार।" } },
          { en: "What colours is the tent?", hi: "तंबू किस रंग का है?",
            a: { en: "Green, orange and blue.", hi: "हरा, नारंगी और नीला।" } }
        ]
      },
      /* ---- Walk in the park ---- */
      {
        img: "images/see-say/park-walk.jpg",
        shape: "tall",
        pic: "👶🌳\n🦋🚂",
        en: "JJ is walking in the park.",
        hi: "जेजे पार्क में घूम रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the park.", hi: "पार्क में।" } },
          { en: "What toy is on the path?", hi: "रास्ते पर कौन सा खिलौना है?",
            a: { en: "A train.", hi: "रेलगाड़ी।" } },
          { en: "What is flying near the flower?", hi: "फूल के पास क्या उड़ रहा है?",
            a: { en: "A butterfly.", hi: "तितली।" } },
          { en: "What is next to the path?", hi: "रास्ते के पास क्या है?",
            a: { en: "A bench.", hi: "बेंच।" } }
        ]
      },
      /* ---- Flying a kite ---- */
      {
        img: "images/see-say/kite-flying.jpg",
        shape: "tall",
        pic: "👶🪁\n🌳",
        en: "JJ is flying a kite in the park.",
        hi: "जेजे पार्क में पतंग उड़ा रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the park.", hi: "पार्क में।" } },
          { en: "What is JJ flying?", hi: "जेजे क्या उड़ा रहा है?",
            a: { en: "A kite.", hi: "पतंग।" } },
          { en: "What is JJ holding?", hi: "जेजे के हाथ में क्या है?",
            a: { en: "The kite string.", hi: "पतंग की डोर।" } },
          { en: "What colours is the kite?", hi: "पतंग किस रंग की है?",
            a: { en: "Many colours.", hi: "कई रंगों की।" } }
        ]
      },
      /* ---- Swimming pool ---- */
      {
        img: "images/see-say/swimming-pool.jpg",
        shape: "tall",
        pic: "👶🏊\n🐙🦆",
        en: "JJ is playing in the swimming pool.",
        hi: "जेजे स्विमिंग पूल में खेल रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "In the swimming pool.", hi: "स्विमिंग पूल में।" } },
          { en: "What animal is on his swim ring?", hi: "उसके तैरने वाले छल्ले पर कौन सा जानवर है?",
            a: { en: "An octopus.", hi: "ऑक्टोपस।" } },
          { en: "How many ducks can you see?", hi: "कितनी बत्तखें दिख रही हैं?",
            a: { en: "Two.", hi: "दो।" } },
          { en: "What colour are the ducks?", hi: "बत्तखें किस रंग की हैं?",
            a: { en: "Yellow.", hi: "पीली।" } }
        ]
      },
      /* ---- Sandcastle ---- */
      {
        img: "images/see-say/sandcastle.jpg",
        shape: "tall",
        pic: "👶🏰\n🪣🏖️",
        en: "JJ is building a sandcastle at the beach.",
        hi: "जेजे समुद्र किनारे रेत का किला बना रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "At the beach.", hi: "समुद्र किनारे।" } },
          { en: "What is JJ making?", hi: "जेजे क्या बना रहा है?",
            a: { en: "A sandcastle.", hi: "रेत का किला।" } },
          { en: "What is on top of the castle?", hi: "किले के ऊपर क्या है?",
            a: { en: "A flag.", hi: "झंडा।" } },
          { en: "What colour is the spade?", hi: "फावड़ा किस रंग का है?",
            a: { en: "Yellow.", hi: "पीला।" } }
        ]
      },
      /* ---- Ice cream ---- */
      {
        img: "images/see-say/ice-cream.jpg",
        shape: "tall",
        pic: "👶🍦\n🏖️",
        en: "JJ is eating ice cream at the beach.",
        hi: "जेजे समुद्र किनारे आइसक्रीम खा रहा है।",
        q: [
          { en: "Where is JJ?", hi: "जेजे कहाँ है?",
            a: { en: "At the beach.", hi: "समुद्र किनारे।" } },
          { en: "What is JJ eating?", hi: "जेजे क्या खा रहा है?",
            a: { en: "Ice cream.", hi: "आइसक्रीम।" } },
          { en: "What is JJ sitting on?", hi: "जेजे किस पर बैठा है?",
            a: { en: "A wooden bench.", hi: "लकड़ी की बेंच पर।" } },
          { en: "What colour is the bucket?", hi: "बाल्टी किस रंग की है?",
            a: { en: "Blue.", hi: "नीली।" } }
        ]
      },
      /* ---- Train in the snow ---- */
      {
        img: "images/see-say/polar-express.jpg",
        shape: "wide",
        pic: "🚂❄️\n👨‍👩‍👦",
        en: "JJ and his family wait for the train in the snow.",
        hi: "जेजे और उसका परिवार बर्फ़ में ट्रेन का इंतज़ार कर रहे हैं।",
        q: [
          { en: "Where are they?", hi: "वे कहाँ हैं?",
            a: { en: "At the train station.", hi: "रेलवे स्टेशन पर।" } },
          { en: "What is coming?", hi: "क्या आ रहा है?",
            a: { en: "A big black train.", hi: "एक बड़ी काली ट्रेन।" } },
          { en: "Is it day or night?", hi: "दिन है या रात?",
            a: { en: "Night.", hi: "रात।" } },
          { en: "What is falling from the sky?", hi: "आसमान से क्या गिर रहा है?",
            a: { en: "Snow.", hi: "बर्फ़।" } }
        ]
      },
      /* ---- Looking at the snow ---- */
      {
        img: "images/see-say/cabin-window.jpg",
        shape: "wide",
        pic: "👶🪟\n❄️🌲",
        en: "JJ looks out of the window at the snow.",
        hi: "जेजे खिड़की से बाहर बर्फ़ देख रहा है।",
        q: [
          { en: "What is JJ standing on?", hi: "जेजे किस पर खड़ा है?",
            a: { en: "A stool.", hi: "एक स्टूल पर।" } },
          { en: "What is JJ looking at?", hi: "जेजे क्या देख रहा है?",
            a: { en: "The snow.", hi: "बर्फ़।" } },
          { en: "Who is holding JJ?", hi: "जेजे को किसने पकड़ा है?",
            a: { en: "Mom.", hi: "माँ ने।" } },
          { en: "What is TomTom playing with?", hi: "टॉमटॉम किससे खेल रहा है?",
            a: { en: "A red truck.", hi: "एक लाल ट्रक से।" } }
        ]
      },
      /* ---- Picnic in the snow ---- */
      {
        img: "images/see-say/winter-picnic.jpg",
        shape: "wide",
        pic: "🧺☕\n🌲❄️",
        en: "The family has a picnic in the snow.",
        hi: "परिवार बर्फ़ में पिकनिक कर रहा है।",
        q: [
          { en: "Where are they?", hi: "वे कहाँ हैं?",
            a: { en: "In the forest.", hi: "जंगल में।" } },
          { en: "What is Dad pouring?", hi: "पापा क्या डाल रहे हैं?",
            a: { en: "Hot cocoa.", hi: "गरम कोको।" } },
          { en: "What is Mom holding?", hi: "माँ ने क्या पकड़ा है?",
            a: { en: "A sandwich.", hi: "एक सैंडविच।" } },
          { en: "What colour is the blanket?", hi: "कंबल किस रंग का है?",
            a: { en: "Red and blue.", hi: "लाल और नीला।" } }
        ]
      },
      /* ---- Decorating the tree ---- */
      {
        img: "images/see-say/christmas-decorating.jpg",
        shape: "wide",
        pic: "🎄⭐\n🎁",
        en: "The family decorates the Christmas tree.",
        hi: "परिवार क्रिसमस ट्री सजा रहा है।",
        q: [
          { en: "What is Dad putting on top?", hi: "पापा ऊपर क्या लगा रहे हैं?",
            a: { en: "A star.", hi: "एक तारा।" } },
          { en: "Where are the presents?", hi: "तोहफ़े कहाँ हैं?",
            a: { en: "Under the tree.", hi: "पेड़ के नीचे।" } },
          { en: "What is JJ holding?", hi: "जेजे ने क्या पकड़ा है?",
            a: { en: "A present.", hi: "एक तोहफ़ा।" } },
          { en: "What is in the fireplace?", hi: "चिमनी में क्या है?",
            a: { en: "Fire.", hi: "आग।" } }
        ]
      },
      /* ---- Ice skating ---- */
      {
        img: "images/see-say/ice-skating.jpg",
        shape: "wide",
        pic: "⛸️👶\n🐧❄️",
        en: "JJ is ice skating with his family.",
        hi: "जेजे अपने परिवार के साथ आइस स्केटिंग कर रहा है।",
        q: [
          { en: "What is JJ doing?", hi: "जेजे क्या कर रहा है?",
            a: { en: "Ice skating.", hi: "आइस स्केटिंग।" } },
          { en: "Who is skating with JJ?", hi: "जेजे के साथ कौन स्केटिंग कर रहा है?",
            a: { en: "The penguin.", hi: "पेंगुइन।" } },
          { en: "What colour is YoYo's coat?", hi: "योयो का कोट किस रंग का है?",
            a: { en: "Pink.", hi: "गुलाबी।" } },
          { en: "Is it cold or hot?", hi: "ठंड है या गर्मी?",
            a: { en: "Cold.", hi: "ठंड।" } }
        ]
      },
      /* ---- Sledging ---- */
      {
        img: "images/see-say/sledging.jpg",
        shape: "wide",
        pic: "🛷👨‍👩‍👧‍👦\n❄️",
        en: "The family goes down the hill on a sled.",
        hi: "परिवार स्लेज पर पहाड़ी से नीचे जा रहा है।",
        q: [
          { en: "What are they sitting on?", hi: "वे किस पर बैठे हैं?",
            a: { en: "A sled.", hi: "स्लेज पर।" } },
          { en: "How many people are on the sled?", hi: "स्लेज पर कितने लोग हैं?",
            a: { en: "Five.", hi: "पाँच।" } },
          { en: "Who is waving?", hi: "कौन हाथ हिला रहा है?",
            a: { en: "Dad.", hi: "पापा।" } },
          { en: "Is JJ happy?", hi: "क्या जेजे खुश है?",
            a: { en: "Yes!", hi: "हाँ!" } }
        ]
      },
      /* ---- Making a snowman ---- */
      {
        img: "images/see-say/building-snowman.jpg",
        shape: "wide",
        pic: "⛄👶\n🥕❄️",
        en: "JJ, YoYo and TomTom build a snowman.",
        hi: "जेजे, योयो और टॉमटॉम स्नोमैन बना रहे हैं।",
        q: [
          { en: "What are they making?", hi: "वे क्या बना रहे हैं?",
            a: { en: "A snowman.", hi: "एक स्नोमैन।" } },
          { en: "What is the snowman's nose?", hi: "स्नोमैन की नाक किसकी है?",
            a: { en: "A carrot.", hi: "गाजर।" } },
          { en: "Who is waving?", hi: "कौन हाथ हिला रहा है?",
            a: { en: "Dad.", hi: "पापा।" } },
          { en: "What colour is YoYo's hat?", hi: "योयो की टोपी किस रंग की है?",
            a: { en: "Pink.", hi: "गुलाबी।" } }
        ]
      }
    ]
  },

  /* ---------------- COUNT 1 TO 10 (opens its own page) ---------------- */
  {
    id: "count-1-to-10",
    category: "count",
    title: { en: "Counting", hi: "गिनती" },
    cover: "🔢",
    link: "counting.html",
    countLabel: { en: "3 games", hi: "3 spill" },
    slides: []
  },

  /* ---------------- VOCABULARY (opens its own page; groups are in vocab-data.js) ---------------- */
  {
    id: "vocabulary",
    category: "vocab",
    title: { en: "Vocabulary", hi: "शब्द" },
    cover: "🗂️",
    link: "vocab.html",
    countLabel: { en: "4 groups", hi: "4 grupper" },
    slides: []
  },

  /* ---------------- MATCH THE SHAPES (opens its own page) ---------------- */
  {
    id: "match-shapes",
    category: "shapes",
    title: { en: "Match the Shapes", hi: "आकार मिलाओ" },
    cover: "🔷",
    link: "shapes.html",
    countLabel: { en: "10 per game", hi: "हर खेल में 10" },
    slides: []
  },

  /* ---------------- SEE & SAY folder: Colours + Fun game ("I see a red ___", in see-say-data.js) ---------------- */
  {
    id: "i-see-colours",
    category: "seesay-colours",
    title: { en: "See & Say", hi: "देखो और बोलो" },
    cover: "🔴",
    link: "see-say-folder.html",
    countLabel: { en: "1 game", hi: "1 spill" },
    slides: []
  },

  /* ---------------- COLOURS (opens its own page: 12 colour circles) ---------------- */
  {
    id: "colours",
    category: "colours",
    title: { en: "Colours", hi: "Farger" },
    cover: "🎨",
    link: "colours.html",
    countLabel: { en: "12 colours", hi: "12 farger" },
    slides: []
  },

  /* ---------------- FIRST & THEN board (opens its own page; cards in first-then-data.js) ---------------- */
  {
    id: "first-then",
    category: "first-then",
    title: { en: "First & Then", hi: "पहले और फिर" },
    cover: "➡️",
    link: "first-then.html",
    countLabel: { en: "Picture board", hi: "चित्र बोर्ड" },
    slides: []
  },

  /* ---------------- READING folder (opens its own page; "I see" slides in i-see-data.js) ---------------- */
  {
    id: "reading",
    category: "reading",
    title: { en: "Reading", hi: "Lesing" },
    cover: "📖",
    link: "reading.html",
    countLabel: { en: "1 book", hi: "1 bok" },
    slides: []
  },

  /* ---------------- STORY BOOK folder (stories play in story.html; each story is story-<name>.js) ---------------- */
  {
    id: "story-book",
    category: "stories",
    title: { en: "Story Book", hi: "Eventyrbok" },
    cover: "📚",
    link: "storybook.html",
    countLabel: { en: "1 story", hi: "1 eventyr" },
    slides: []
  },

  /* ---------------- GAMES folder (games.html; Sing Along is sing.html + sing-data.js) ---------------- */
  {
    id: "games",
    category: "games",
    title: { en: "Games", hi: "Spill" },
    cover: "🎮",
    link: "games.html",
    countLabel: { en: "1 game", hi: "1 spill" },
    slides: []
  },

  /* ---------------- NORSK VOCABULARY (B1 flashcards for grown-ups; words in norsk-vocab-data.js) ---------------- */
  {
    id: "norsk-vocab",
    category: "norsk",
    title: { en: "Norsk Vocabulary", hi: "Norsk ordforråd" },
    cover: "🇳🇴",
    link: "norsk-vocab.html",
    countLabel: { en: "145 words · B1", hi: "145 ord · B1" },
    slides: []
  }
];
