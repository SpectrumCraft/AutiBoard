# Content files

Each activity reads one JSON file from this folder. Edit the file, commit and push; the site updates on the next deploy and is cached for offline use.

Rules for every file:

- Text is an object keyed by language: `{ "en": "Clothes", "no": "Klær" }`. English (`en`) is the main language and the fallback; Norsk (`no`) is the second; other codes such as `hi` are optional.
- Every item has an `id`. Never change an id once it is published (saved progress will point at it). New items need a new, unique id.
- JSON is strict: double quotes, commas between items, no comma after the last one.
- `{child}` in any text is replaced by the child's name from the parent's account.
- Check your edit with `python3 reading-corner/tools/check_data.py` (GitHub runs it on every pull request): it validates each file against `reading-corner/schema/data.schema.json`, finds duplicate ids, and checks that picture files exist.

## Family content (from the account, not this folder)

- The child's name and family photos are private, so they live in each parent's account (D1 + R2), not in git. Parents manage them on `account.html`.
- `/api/profile` returns `{ "child": { "name": "…" }, "packs": { "vocab": "/api/vocab" } }`; `/api/vocab` is a pack built from the family's photos.
- A pack adds items to a shared file: `{ "before": "rooms", "items": [ … ] }` puts the items before the item with id `rooms` (or at the end).

## framework.json (skills framework)

AutiBoard's own framework for check-ins: 8 `dimensions`, each with `skills`, each with `questions`. Written from scratch for AutiBoard; do not copy or paraphrase questions from published assessments.

- Ids nest and never change once published, because saved answers point at them: dimension `express`, skill `express.asking`, question `express.asking.1`.
- Each question has `text` and four `examples`, one per answer (`not-yet`, `starting`, `getting-there`, `got-it`), in `en` and `no`. "Not sure" needs no example.
- `source` names an entry in `sources` (where the topic came from).
- `scale` is fixed: the four answers score 0 to 3, `not-sure` is not scored. `checkinWeeks` is the default time between check-ins.
- After editing, run `python3 reading-corner/tools/framework_doc.py` to refresh `reading-corner/FRAMEWORK.md`, the readable copy. GitHub checks that it is up to date.

## Other files

- `blends.json`: two-letter blends. `word`, `parts` (the sounds read for each letter), `say`.
- `colours.json`: the 12 colours. `en` / `no` = the word, `hex` = fill, `edge` = letter outline.
- `color-count.json`: `numbers` (number words 0–10 per language) and `objects` (name for one / many per picture; the drawings stay in color-count.html).
- `count-images.json`: the counting pictures in order, `{ "id", "img" }`.
- `together.json`: do-together cards for together.html (off-screen activities). `cards`, each with `id`, `emoji`, `minutes`, `skills`, `title`, `steps` (read one at a time) and `everyday` (a tip for daily life). The plan suggests them by skill; their activity id is `together:<id>`.
- `choices.json`: the word board in choice.html. `id`, `emoji`, `word`.
- `story-<id>.json`: a story book for story.html?s=<id>. `title`, `who`, `dir` (picture folder), `pages` with `img`, `text`, `find`, `feel`, `tip`.

The notes below were written for the old `.js` files. Where they say `word` / `wordNo` (or `title` / `titleNo` etc.), that is now one field: `"word": { "en": ..., "no": ... }`.

## stories.json (home page)

Each story: `id`, `category`, `title`, `cover` (emoji) or `coverImg`, optional `link` and `countLabel`, and `slides`. Each slide: `id`, `pic` (emoji) or `img`, `text`, optional `color`, and for See & Say cards `q`: a list of `{ "text": question, "a": answer }`.

## vocab.json

```
VOCABULARY — the word groups inside the Vocabulary card.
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
```

## see-say.json

```
SEE & SAY — "I see a red ___" pages.
Each colour page:
colour = the word shown in colour     hex = its colour
items  = the things around the sentence (4–6 works best)
Norsk: no/noT/noPl = colour word (en rød / et rødt / de røde),
nameNo = item name, et: true when it is an "et" word (et eple).
Each item:
name  = said and shown ("apple")
img   = picture file (PNG with a clear background), or leave out
emoji = shown when there's no picture
```

## first-then.json

```
FIRST & THEN — the picture cards to choose from.
Each card:
label = word on the card            say = what is spoken (optional)
labelNo / sayNo = the same in Norsk
img   = picture file (optional)     emoji = shown if no picture
Real photos of Erisha's own things work best — add them as img.
You can also add your own cards on the page with "➕ Add my own".
```

## sing.json

```
GAMES → SING ALONG ("Finish the rhyme")
Each rhyme:
id      = short name, no spaces
scene   = the big picture at the top (an emoji)
lead    = the words read aloud, stopping before the missing word
answer  = the missing word            pic = its emoji
rest    = the rest of the line, read after she finds the word
others  = 2 other picture cards  [word, emoji]
You can also add your own rhymes from the ⚙️ grown-up panel in the game.
```

## i-see.json

```
READING → "I see" slides.
Easy:  "I see a banana."          Hard: "I see a yellow banana."
Each slide:
name / nameNo = the thing (English / Norsk)
et: true      = Norsk "et" word (et eple → et rødt eple)
colour        = colour key from COLOURS below
emoji         = the picture  (or svg: "fish" for the drawn fish,
or img: "images/…png" for your own picture)
To add a slide, copy one line and change it. Order = slide order.
```

## count-objects.json

```
COUNT 1 TO 10 — the things Erisha counts.
Each line is one object:
one   = name for 1      ("strawberry")
many  = name for 2+     ("strawberries")
img   = your picture in images/count/  (PNG with a clear background works best)
emoji = shown until the picture file exists

To add your own: put the picture in images/count/, then copy a line,
change the names and the file name. Delete lines you don't want.
```

## shapes.json

`names`: each shape's name, `{ "one": text, "many": text, "article": { "no": "en" | "et" } }`. `objects`: real things per shape, as below.


```
MATCH THE SHAPES — real things that have each shape.
nameNo = the Norsk name with "the" (klokka = the clock).
Pictures live in images/shape-objects/ named  <shape>-<object>.png
e.g. circle-clock.png. Add a line under the right shape to use a new one.
Shapes: circle, oval, triangle, diamond, square, rectangle, star,
heart, hexagon, pentagon
```

## rooms.json

```
VOCABULARY → ROOMS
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
```

## norsk-vocab.json

```
NORSK VOCABULARY (B1) — flashcard words, grouped by topic.
Each card:
no   = Norwegian (Bokmål) word, with en/ei/et for nouns, å for verbs
en   = English meaning
e    = picture (emoji)   — or img: "images/norsk/xxx.png" for your own
ex   = example sentence in Norwegian     exEn = the same in English
g    = grammar note shown on the back (optional)
To add a word: copy a line inside a topic and change it.
```
