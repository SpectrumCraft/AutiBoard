/* =====================================================================
   COUNT 1 TO 10 — the things Erisha counts.
   ---------------------------------------------------------------------
   Each line is one object:
     one   = name for 1      ("strawberry")
     many  = name for 2+     ("strawberries")
     img   = your picture in images/count/  (PNG with a clear background works best)
     emoji = shown until the picture file exists

   To add your own: put the picture in images/count/, then copy a line,
   change the names and the file name. Delete lines you don't want.
   ===================================================================== */

window.COUNT_OBJECTS = [
  { one: "strawberry", many: "strawberries", oneNo: "jordbær", manyNo: "jordbær", img: "images/count/strawberry.png", emoji: "🍓" },
  { one: "monkey",     many: "monkeys", oneNo: "ape", manyNo: "aper",      img: "images/count/monkey.png",     emoji: "🐒" },
  { one: "apple",      many: "apples", oneNo: "eple", manyNo: "epler",       img: "images/count/apple.png",      emoji: "🍎" },
  { one: "balloon",    many: "balloons", oneNo: "ballong", manyNo: "ballonger",     img: "images/count/balloon.png",    emoji: "🎈" },
  { one: "star",       many: "stars", oneNo: "stjerne", manyNo: "stjerner",        img: "images/count/star.png",       emoji: "⭐" },
  { one: "duck",       many: "ducks", oneNo: "and", manyNo: "ender",        img: "images/count/duck.png",       emoji: "🦆" },
  { one: "car",        many: "cars", oneNo: "bil", manyNo: "biler",         img: "images/count/car.png",        emoji: "🚗" },
  { one: "butterfly",  many: "butterflies", oneNo: "sommerfugl", manyNo: "sommerfugler",  img: "images/count/butterfly.png",  emoji: "🦋" },
  { one: "watermelon", many: "watermelons", oneNo: "vannmelon", manyNo: "vannmeloner",  img: "images/count/watermelon.png", emoji: "🍉" },
  { one: "fish",       many: "fish", oneNo: "fisk", manyNo: "fisker",         img: "images/count/fish.png",       emoji: "🐟" },
  { one: "avocado",    many: "avocados", oneNo: "avokado", manyNo: "avokadoer",     img: "images/count/avocado.png",    emoji: "🥑" },
  { one: "pumpkin",    many: "pumpkins", oneNo: "gresskar", manyNo: "gresskar",     img: "images/count/pumpkin.png",    emoji: "🎃" },
  { one: "toast",      many: "toasts", oneNo: "brødskive", manyNo: "brødskiver",       img: "images/count/toast.png",      emoji: "🍞" },
  { one: "cupcake",    many: "cupcakes", oneNo: "cupcake", manyNo: "cupcakes",    img: "images/count/cupcake.png", emoji: "🧁" },
  { one: "potato",     many: "potatoes", oneNo: "potet", manyNo: "poteter",    img: "images/count/potato.png", emoji: "🥔" },
  { one: "cookie",     many: "cookies", oneNo: "kjeks", manyNo: "kjeks",     img: "images/count/cookie.png", emoji: "🍪" },
  { one: "carrot",     many: "carrots", oneNo: "gulrot", manyNo: "gulrøtter",     img: "images/count/carrot.png", emoji: "🥕" },
  { one: "banana",     many: "bananas", oneNo: "banan", manyNo: "bananer",     img: "images/count/banana.png", emoji: "🍌" },
  { one: "mango",      many: "mangoes", oneNo: "mango", manyNo: "mangoer",     img: "images/count/mango.png", emoji: "🥭" },
  { one: "donut",      many: "donuts", oneNo: "smultring", manyNo: "smultringer",      img: "images/count/donut.png", emoji: "🍩" },
  { one: "broccoli",   many: "broccoli", oneNo: "brokkoli", manyNo: "brokkoli",    img: "images/count/broccoli.png", emoji: "🥦" },
  { one: "orange",     many: "oranges", oneNo: "appelsin", manyNo: "appelsiner",     img: "images/count/orange.png", emoji: "🍊" },
  { one: "lollipop",   many: "lollipops", oneNo: "slikkepinne", manyNo: "slikkepinner",   img: "images/count/lollipop.png", emoji: "🍭" },
  { one: "corn",       many: "corn cobs", oneNo: "maiskolbe", manyNo: "maiskolber",   img: "images/count/corn.png", emoji: "🌽" },
  { one: "ice cream",  many: "ice creams", oneNo: "is", manyNo: "is",  img: "images/count/ice-cream.png", emoji: "🍧" },
  { one: "helicopter",       many: "helicopters", oneNo: "helikopter", manyNo: "helikoptre",       img: "images/count/helicopter.png", emoji: "🚁" },
  { one: "airplane",         many: "airplanes", oneNo: "fly", manyNo: "fly",         img: "images/count/airplane.png", emoji: "✈️" },
  { one: "toothbrush",       many: "toothbrushes", oneNo: "tannbørste", manyNo: "tannbørster",      img: "images/count/toothbrush.png", emoji: "🪥" },
  { one: "bucket",           many: "buckets", oneNo: "bøtte", manyNo: "bøtter",           img: "images/count/bucket.png", emoji: "🪣" },
  { one: "pair of scissors", many: "pairs of scissors", oneNo: "saks", manyNo: "sakser", img: "images/count/scissors.png", emoji: "✂️" },
  { one: "tablet",           many: "tablets", oneNo: "nettbrett", manyNo: "nettbrett",           img: "images/count/tablet.png", emoji: "📱" },
  { one: "bell",             many: "bells", oneNo: "bjelle", manyNo: "bjeller",             img: "images/count/bell.png", emoji: "🔔" },
  { one: "lipstick",         many: "lipsticks", oneNo: "leppestift", manyNo: "leppestifter",         img: "images/count/lipstick.png", emoji: "💄" },
  { one: "shoe",             many: "shoes", oneNo: "sko", manyNo: "sko",             img: "images/count/shoe.png", emoji: "👟" },
  { one: "slipper",          many: "slippers", oneNo: "tøffel", manyNo: "tøfler",          img: "images/count/slipper.png", emoji: "🩴" },
  { one: "pair of socks",    many: "pairs of socks", oneNo: "par sokker", manyNo: "par sokker",    img: "images/count/socks.png", emoji: "🧦" },
  { one: "pair of gloves",   many: "pairs of gloves", oneNo: "par votter", manyNo: "par votter",   img: "images/count/gloves.png", emoji: "🧤" },
  { one: "pair of jeans",    many: "pairs of jeans", oneNo: "olabukse", manyNo: "olabukser",    img: "images/count/jeans.png", emoji: "👖" },
  { one: "T-shirt",          many: "T-shirts", oneNo: "T-skjorte", manyNo: "T-skjorter",          img: "images/count/t-shirt.png", emoji: "👕" }
];
