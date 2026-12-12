/* =====================================================================
   MATCH THE SHAPES — real things that have each shape.
   ---------------------------------------------------------------------
   nameNo = the Norsk name with "the" (klokka = the clock).
   Pictures live in images/shape-objects/ named  <shape>-<object>.png
   e.g. circle-clock.png. Add a line under the right shape to use a new one.
   Shapes: circle, oval, triangle, diamond, square, rectangle, star,
           heart, hexagon, pentagon
   ===================================================================== */

window.SHAPE_OBJECTS = {
  circle: [
    { name: "clock", nameNo: "klokka",  img: "images/shape-objects/circle-clock.png" },
    { name: "cookie", nameNo: "kjeksen", img: "images/shape-objects/circle-cookie.png" },
    { name: "sun", nameNo: "sola",    img: "images/shape-objects/circle-sun.png" },
    { name: "ball", nameNo: "ballen",   img: "images/shape-objects/circle-ball.png" },
    { name: "donut", nameNo: "smultringen",  img: "images/shape-objects/circle-donut.png" }
    // orange left out for now: that picture has a stock-photo watermark — send a clean one to add it
  ]
};
