/* Room pictures (SVG). Each thing has a <g id="obj-..."> that data/rooms.json links to with  scene: "obj-..." */
window.ROOM_SCENES = {
  "living-room": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 -60 780 690">
<defs>
<pattern id="oak-planks" width="60" height="34.64" patternUnits="userSpaceOnUse"><path d="M 0 17.32 L 30 0 L 60 17.32 L 30 34.64 Z" fill="none" stroke="#C9AD88" stroke-width="0.7" opacity="0.55"/><line x1="15" y1="8.66" x2="45" y2="25.98" stroke="#C9AD88" stroke-width="0.6" opacity="0.4"/></pattern>
<pattern id="rug-weave" width="12" height="6.93" patternUnits="userSpaceOnUse"><path d="M 0 3.46 L 6 0 L 12 3.46 L 6 6.93 Z" fill="none" stroke="#B7AEA0" stroke-width="0.6" opacity="0.5"/></pattern>
</defs>
<g id="room-architecture">
<polygon points="450,595 110,398 110,416 450,613 790,416 790,398" fill="#C7B299" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,202 790,398 450,595 110,398" fill="#E6CFAF" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,202 790,398 450,595 110,398" fill="url(#oak-planks)"/>
<polygon points="110,168 450,-28 450,202 110,398" fill="#F8F6F1" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="98,161 450,-42 450,-28 110,168" fill="#E5DFD5" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="110,384 450,188 450,202 110,398" fill="#EAE4DA" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="450,-28 790,168 790,398 450,202" fill="#EFECE6" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,-42 802,161 790,168 450,-28" fill="#DCD5C9" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,188 790,384 790,398 450,202" fill="#DFD8CC" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<line x1="450" y1="-28" x2="450" y2="202" stroke="#1E242B" stroke-width="2"/>
</g>
<g id="obj-rug">
<polygon points="455,288 655,403 455,519 255,403" fill="#1E242B" opacity="0.08"/>
<polygon points="450,284 650,399 450,515 250,399" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="450,284 650,399 450,515 250,399" fill="url(#rug-weave)"/>
<polygon points="450,298 626,399 450,501 274,399" fill="none" stroke="#C86D51" stroke-width="2" stroke-dasharray="6 4"/>
<polygon points="450,355 526,399 450,443 374,399" fill="none" stroke="#2B3A4A" stroke-width="1.5" opacity="0.45"/>
</g>
<g id="obj-window">
<polygon points="185,172 345,80 345,222 185,314" fill="#D5B895" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="195,177 335,96 335,216 195,297" fill="#DCEBF2" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="195,274 245,235 288,242 335,198 335,216 195,297" fill="#B5D0DC"/>
<circle cx="295" cy="148" r="14" fill="#FFFDF7" opacity="0.85"/>
<polygon points="210,168 232,155 212,287 195,297" fill="#FFFFFF" opacity="0.45"/>
<polygon points="244,149 254,143 234,274 224,280" fill="#FFFFFF" opacity="0.35"/>
<line x1="265" y1="136" x2="265" y2="256" stroke="#1E242B" stroke-width="2.2"/>
<line x1="195" y1="237" x2="335" y2="156" stroke="#1E242B" stroke-width="2"/>
<polygon points="178,318 352,218 360,223 186,323" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-vase">
<path d="M 318 222 L 318 206 M 322 222 L 326 202 M 314 222 L 308 206" stroke="#546E58" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="318" cy="201" r="5" fill="#E8A0B4" stroke="#1E242B" stroke-width="1.2"/>
<circle cx="327" cy="198" r="5" fill="#D4A359" stroke="#1E242B" stroke-width="1.2"/>
<circle cx="307" cy="203" r="5" fill="#E8A0B4" stroke="#1E242B" stroke-width="1.2"/>
<path d="M 310 220 Q 308 236 314 240 L 326 240 Q 332 236 330 220 Z" fill="#7A917D" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="320" cy="220" rx="10" ry="3.5" fill="#8BA38E" stroke="#1E242B" stroke-width="1.2"/>
</g>
<g id="obj-candle">
<rect x="283" y="238" width="14" height="18" rx="2" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.4"/>
<rect x="283" y="244" width="14" height="4" fill="#C86D51" opacity="0.7"/>
<line x1="290" y1="238" x2="290" y2="233" stroke="#1E242B" stroke-width="1.2"/>
<path d="M 290 222 Q 296 229 290 234 Q 284 229 290 222 Z" fill="#F7C548" stroke="#1E242B" stroke-width="1.1"/>
</g>
<g id="obj-tv" transform="translate(400,112) skewY(-30)">
<rect x="-42" y="-30" width="84" height="54" rx="4" fill="#2B3A4A" stroke="#1E242B" stroke-width="2"/>
<rect x="-37" y="-25" width="74" height="44" rx="2" fill="#3B4F63" stroke="#1E242B" stroke-width="1.2"/>
<polygon points="-30,-20 -14,-20 -30,8" fill="#FFFFFF" opacity="0.18"/>
<circle cx="34" cy="21.5" r="1.4" fill="#D4A359"/>
</g>
<g id="obj-mirror" transform="translate(146,252) skewY(-30)">
<ellipse cx="0" cy="0" rx="19" ry="36" fill="#C99E6B" stroke="#1E242B" stroke-width="2"/>
<ellipse cx="0" cy="0" rx="14" ry="30" fill="#DCEBF2" stroke="#1E242B" stroke-width="1.2"/>
<line x1="-6" y1="-14" x2="4" y2="-22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
<line x1="-7" y1="-4" x2="6" y2="-14" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
</g>
<g id="obj-clock" transform="translate(530,62) skewY(30)">
<circle cx="0" cy="0" r="21" fill="#FAF8F5" stroke="#1E242B" stroke-width="2"/>
<circle cx="0" cy="0" r="17" fill="none" stroke="#D4A359" stroke-width="2"/>
<line x1="0" y1="0" x2="0" y2="-11" stroke="#1E242B" stroke-width="2.2" stroke-linecap="round"/>
<line x1="0" y1="0" x2="8" y2="3" stroke="#1E242B" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="0" cy="0" r="2" fill="#C86D51"/>
</g>
<g id="obj-door" transform="translate(530,183) skewY(30)">
<rect x="-26" y="-70" width="52" height="136" fill="#C99E6B" stroke="#1E242B" stroke-width="2"/>
<rect x="-21" y="-64" width="42" height="130" fill="#D8B68C" stroke="#1E242B" stroke-width="1.4"/>
<rect x="-15" y="-56" width="30" height="46" rx="2" fill="none" stroke="#B99164" stroke-width="1.6"/>
<rect x="-15" y="2" width="30" height="50" rx="2" fill="none" stroke="#B99164" stroke-width="1.6"/>
<circle cx="14" cy="-2" r="3" fill="#D4A359" stroke="#1E242B" stroke-width="1.1"/>
</g>
<g id="obj-wall-art">
<polygon points="562,92 672,155 672,262 562,199" fill="#1E242B" opacity="0.1"/>
<polygon points="556,88 668,153 668,260 556,195" fill="#C99E6B" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="564,100 660,156 660,248 564,192" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M 584 203 L 584 156 C 584 134, 626 158, 626 180 L 626 227 Z" fill="#C86D51" stroke="#1E242B" stroke-width="1.4"/>
<ellipse cx="632" cy="176" rx="14" ry="18" transform="rotate(-28 632 176)" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.4"/>
<line x1="578" y1="190" x2="646" y2="229" stroke="#D4A359" stroke-width="2.5"/>
</g>
<g id="obj-bookshelf">
<polygon points="665,332 765,390 735,408 635,350" fill="#1E242B" opacity="0.12"/>
<polygon points="668,162 762,216 762,388 668,334" fill="#B99164" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="642,177 668,162 668,334 642,349" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="642,336 668,321 762,375 736,390" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="642,276 668,261 762,315 736,330" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="642,218 668,203 762,257 736,272" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="642,177 668,162 762,216 736,231" fill="#EBD7BC" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="674,264 684,258 684,292 674,298" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.2"/>
<polygon points="684,268 694,262 694,298 684,304" fill="#C86D51" stroke="#1E242B" stroke-width="1.2"/>
<polygon points="694,275 704,269 704,304 694,310" fill="#7A917D" stroke="#1E242B" stroke-width="1.2"/>
<polygon points="704,282 713,277 713,309 704,314" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.2"/>
<ellipse cx="715" cy="232" rx="10" ry="13" fill="#C86D51" stroke="#1E242B" stroke-width="1.4"/>
<rect x="711" y="215" width="8" height="6" rx="2" fill="#C86D51" stroke="#1E242B" stroke-width="1.4"/>
<polygon points="736,231 762,216 762,388 736,403" fill="#C9A276" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-speaker">
<ellipse cx="612" cy="380" rx="18" ry="7" fill="#1E242B" opacity="0.14"/>
<polygon points="598,322 612,314 626,322 612,330" fill="#3B4F63" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="598,322 612,330 612,382 598,374" fill="#23303D" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="612,330 626,322 626,374 612,382" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<g transform="translate(605,345) skewY(30)"><circle r="4.5" fill="#7A8A99" stroke="#1E242B" stroke-width="1"/></g>
<g transform="translate(605,362) skewY(30)"><circle r="5.5" fill="#7A8A99" stroke="#1E242B" stroke-width="1"/></g>
</g>
<g id="obj-lamp">
<ellipse cx="185" cy="368" rx="24" ry="14" fill="#1E242B" opacity="0.14"/>
<polygon points="245,222 185,365 305,365" fill="#FDE68A" opacity="0.22"/>
<ellipse cx="185" cy="364" rx="20" ry="11" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8"/>
<ellipse cx="185" cy="360" rx="18" ry="9" fill="#D4A359" stroke="#1E242B" stroke-width="1.5"/>
<path d="M 185 360 L 185 210 Q 185 168 232 188 L 245 196" fill="none" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<path d="M 185 360 L 185 210 Q 185 168 232 188 L 245 196" fill="none" stroke="#D4A359" stroke-width="2.5" stroke-linecap="round"/>
<path d="M 225 214 C 225 192, 265 192, 265 214 Z" fill="#D4A359" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="245" cy="214" rx="20" ry="7" fill="#FFFBEB" stroke="#1E242B" stroke-width="1.5"/>
</g>
<g id="obj-sofa">
<polygon points="245,358 435,248 510,292 320,402" fill="#1E242B" opacity="0.14"/>
<polygon points="262,360 270,356 266,382 259,384" fill="#C99E6B" stroke="#1E242B" stroke-width="1.5"/>
<polygon points="322,394 330,390 326,416 319,418" fill="#C99E6B" stroke="#1E242B" stroke-width="1.5"/>
<polygon points="488,298 496,294 492,320 485,322" fill="#C99E6B" stroke="#1E242B" stroke-width="1.5"/>
<polygon points="252,350 432,246 502,286 322,390" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="248,282 428,178 452,192 272,296" fill="#3B4F63" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="272,296 452,192 452,256 272,360" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="242,306 268,291 324,323 298,338" fill="#3B4F63" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="242,306 298,338 298,376 242,344" fill="#23303D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="298,338 324,323 324,361 298,376" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="298,334 382,285 424,309 340,358" fill="#35485C" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="382,285 464,238 506,262 424,309" fill="#35485C" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="324,350 486,256 506,268 344,362" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="424,202 450,187 506,219 480,234" fill="#3B4F63" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="480,234 506,219 506,282 480,297" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="424,202 480,234 480,297 424,265" fill="#23303D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-cushion">
<ellipse cx="315" cy="336" rx="18" ry="8" fill="#1E242B" opacity="0.18"/>
<path d="M 294 316 Q 312 296 330 302 Q 338 322 326 336 Q 306 340 294 316 Z" fill="#C86D51" stroke="#1E242B" stroke-width="1.7" stroke-linejoin="round"/>
<circle cx="313" cy="318" r="2.5" fill="#FAF8F5" stroke="#1E242B" stroke-width="1"/>
</g>
<g id="obj-side-table">
<ellipse cx="536" cy="322" rx="28" ry="16" fill="#1E242B" opacity="0.12"/>
<line x1="536" y1="286" x2="518" y2="322" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="536" y1="286" x2="518" y2="322" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<line x1="536" y1="286" x2="554" y2="322" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="536" y1="286" x2="554" y2="322" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<line x1="536" y1="286" x2="536" y2="328" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="536" y1="286" x2="536" y2="328" stroke="#D8B68C" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="536" cy="285" rx="30" ry="17" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8"/>
<ellipse cx="536" cy="281" rx="30" ry="17" fill="#EBD7BC" stroke="#1E242B" stroke-width="1.8"/>
<rect x="530" y="268" width="11" height="12" rx="2" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.3"/>
<path d="M 541 271 Q 546 271 546 274 Q 546 277 541 277" fill="none" stroke="#1E242B" stroke-width="1.3"/>
</g>
<g id="obj-coffee-table">
<polygon points="385,408 468,360 545,404 462,452" fill="#1E242B" opacity="0.12"/>
<line x1="406" y1="398" x2="396" y2="424" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="406" y1="398" x2="396" y2="424" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<line x1="464" y1="432" x2="464" y2="458" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="464" y1="432" x2="464" y2="458" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<line x1="524" y1="398" x2="534" y2="424" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="524" y1="398" x2="534" y2="424" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<polygon points="382,394 465,346 548,394 465,442" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="382,388 465,340 548,388 465,436" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="436,386 468,368 492,382 460,400" fill="#7A917D" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="478" cy="396" rx="12" ry="7" fill="#D4A359" stroke="#1E242B" stroke-width="1.3"/>
</g>
<g id="obj-magazine">
<polygon points="400,394 422,381 440,391 418,404" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="404,393 421,383 427,386 410,396" fill="#C86D51"/>
<polygon points="412,398 425,390 433,395 420,403" fill="#B5D0DC"/>
</g>
<g id="obj-remote">
<polygon points="497,412 518,400 523,403 502,415" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="516" cy="403" r="1.3" fill="#C86D51"/>
<circle cx="508" cy="408" r="1" fill="#C9D3DC"/><circle cx="504" cy="410" r="1" fill="#C9D3DC"/>
</g>
<g id="obj-armchair">
<ellipse cx="592" cy="480" rx="50" ry="19" fill="#1E242B" opacity="0.13"/>
<line x1="552" y1="462" x2="552" y2="474" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<line x1="590" y1="485" x2="590" y2="497" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<line x1="628" y1="462" x2="628" y2="474" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<polygon points="590,419 630,442 630,398 590,375" fill="#C86D51" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="590,375 630,398 638,393 598,370" fill="#D67C60" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="590,419 550,442 550,424 590,401" fill="#B5614A" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="550,442 590,419 630,442 590,465" fill="#D67C60" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="550,442 590,465 590,485 550,462" fill="#A85A42" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="590,465 630,442 630,462 590,485" fill="#B5614A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="630,442 590,465 590,447 630,424" fill="#C86D51" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="630,424 590,447 584,443 624,420" fill="#D67C60" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
</g>
<g id="obj-plant">
<ellipse cx="268" cy="462" rx="28" ry="16" fill="#1E242B" opacity="0.14"/>
<line x1="252" y1="444" x2="248" y2="464" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<line x1="284" y1="444" x2="288" y2="464" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<line x1="268" y1="450" x2="268" y2="470" stroke="#1E242B" stroke-width="4" stroke-linecap="round"/>
<path d="M 246 414 L 252 448 C 258 454, 278 454, 284 448 L 290 414 Z" fill="#C86D51" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="268" cy="414" rx="22" ry="11" fill="#D67C60" stroke="#1E242B" stroke-width="1.8"/>
<ellipse cx="268" cy="414" rx="17" ry="8" fill="#4A3B32"/>
<path d="M 268 414 Q 245 385 224 394 Q 238 416 268 414 Z" fill="#5D7861" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M 268 414 Q 292 384 314 392 Q 300 416 268 414 Z" fill="#6D8A71" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M 268 414 Q 242 365 258 344 Q 278 364 268 414 Z" fill="#7A917D" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M 268 414 Q 286 360 296 350 Q 298 382 268 414 Z" fill="#546E58" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M 268 414 Q 266 378 268 364 Q 276 384 268 414 Z" fill="#8BA38E" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
</g>
</svg>`,
  "kitchen": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 -75 760 710">
<defs>
<pattern id="kitchen-tiles" width="60" height="34.64" patternUnits="userSpaceOnUse">
<path d="M 0 17.32 L 30 0 L 60 17.32 L 30 34.64 Z" fill="none" stroke="#C5BDB0" stroke-width="0.85" opacity="0.65"/>
<circle cx="30" cy="17.32" r="1.2" fill="#B5ACA0" opacity="0.5"/>
</pattern>
<pattern id="subway-tile" width="24" height="14" patternUnits="userSpaceOnUse">
<rect width="24" height="14" fill="none" stroke="#D5CFC5" stroke-width="0.6" opacity="0.5"/>
<line x1="12" y1="0" x2="12" y2="7" stroke="#D5CFC5" stroke-width="0.6" opacity="0.5"/>
<line x1="0" y1="7" x2="24" y2="7" stroke="#D5CFC5" stroke-width="0.6" opacity="0.5"/>
</pattern>
<pattern id="runner-weave" width="12" height="6.93" patternUnits="userSpaceOnUse">
<path d="M 0 3.46 L 6 0 L 12 3.46 L 6 6.93 Z" fill="none" stroke="#B7AEA0" stroke-width="0.6" opacity="0.55"/>
</pattern>
</defs>
<g id="kitchen-architecture">
<polygon points="450,602 100,400 100,418 450,620 800,418 800,400" fill="#B8AFA2" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,198 800,400 450,602 100,400" fill="#EAE5DC" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,198 800,400 450,602 100,400" fill="url(#kitchen-tiles)"/>
<polygon points="100,154 450,-48 450,198 100,400" fill="#F9F7F2" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="88,147 450,-62 450,-48 100,154" fill="#E3DDD2" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,-48 800,154 800,400 450,198" fill="#EFECE6" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,-62 812,147 800,154 450,-48" fill="#D8D1C5" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="100,264 450,62 450,152 100,354" fill="url(#subway-tile)"/>
<polygon points="450,62 800,264 800,354 450,152" fill="url(#subway-tile)"/>
<line x1="450" y1="-48" x2="450" y2="198" stroke="#1E242B" stroke-width="2"/>
</g>
<g id="obj-runner-rug">
<polygon points="365,302 588,430 528,465 305,337" fill="#1E242B" opacity="0.08"/>
<polygon points="362,298 584,426 524,461 302,333" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="362,298 584,426 524,461 302,333" fill="url(#runner-weave)"/>
<polygon points="362,307 572,428 524,452 314,331" fill="none" stroke="#C86D51" stroke-width="1.8" stroke-dasharray="5 3"/>
<line x1="302" y1="333" x2="294" y2="338" stroke="#1E242B" stroke-width="1.4"/>
<line x1="322" y1="321" x2="314" y2="326" stroke="#1E242B" stroke-width="1.4"/>
<line x1="342" y1="310" x2="334" y2="315" stroke="#1E242B" stroke-width="1.4"/>
<line x1="362" y1="298" x2="354" y2="303" stroke="#1E242B" stroke-width="1.4"/>
<line x1="524" y1="461" x2="532" y2="466" stroke="#1E242B" stroke-width="1.4"/>
<line x1="544" y1="449" x2="552" y2="454" stroke="#1E242B" stroke-width="1.4"/>
<line x1="564" y1="438" x2="572" y2="443" stroke="#1E242B" stroke-width="1.4"/>
<line x1="584" y1="426" x2="592" y2="431" stroke="#1E242B" stroke-width="1.4"/>
</g>
<g id="obj-window">
<polygon points="168,144 316,58 316,182 168,268" fill="#D5B895" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="177,149 307,74 307,177 177,252" fill="#DCEBF2" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="177,232 216,198 258,205 307,164 307,177 177,252" fill="#A6C4B0"/>
<polygon points="190,141 210,130 192,243 177,252" fill="#FFFFFF" opacity="0.45"/>
<line x1="242" y1="112" x2="242" y2="215" stroke="#1E242B" stroke-width="2"/>
<line x1="177" y1="201" x2="307" y2="126" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="160,272 324,177 334,183 170,278" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-herbs">
<path d="M 196 244 L 200 260 C 204 263, 212 263, 216 260 L 220 244 Z" fill="#C86D51" stroke="#1E242B" stroke-width="1.3"/>
<ellipse cx="208" cy="244" rx="12" ry="6" fill="#D67C60" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="203" cy="236" r="6" fill="#6D8A71" stroke="#1E242B" stroke-width="1.2"/>
<circle cx="213" cy="237" r="5.5" fill="#7A917D" stroke="#1E242B" stroke-width="1.2"/>
<circle cx="208" cy="231" r="6" fill="#5D7861" stroke="#1E242B" stroke-width="1.2"/>
<path d="M 244 216 L 247 231 C 251 234, 258 234, 262 231 L 265 216 Z" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.3"/>
<ellipse cx="254.5" cy="216" rx="10.5" ry="5" fill="#EAE4DA" stroke="#1E242B" stroke-width="1.3"/>
<path d="M 254 215 L 248 198 M 254 215 L 254 195 M 254 215 L 261 199" stroke="#546E58" stroke-width="2.5" stroke-linecap="round"/>
</g>
<g id="obj-cabinets">
<polygon points="122,382 442,197 442,210 122,395" fill="#1E242B"/>
<polygon points="116,304 446,113 446,198 116,389" fill="#7A917D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="116,304 166,333 166,418 116,389" fill="#687E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="215" y1="304" x2="215" y2="389" stroke="#1E242B" stroke-width="1.4"/>
<line x1="275" y1="270" x2="275" y2="355" stroke="#1E242B" stroke-width="1.4"/>
<line x1="335" y1="235" x2="335" y2="320" stroke="#1E242B" stroke-width="1.4"/>
<line x1="395" y1="200" x2="395" y2="285" stroke="#1E242B" stroke-width="1.4"/>
<line x1="208" y1="322" x2="208" y2="334" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="222" y1="314" x2="222" y2="326" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="328" y1="252" x2="328" y2="264" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="342" y1="244" x2="342" y2="256" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<polygon points="446,198 672,328 622,357 446,255" fill="#7A917D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="505" y1="232" x2="505" y2="289" stroke="#1E242B" stroke-width="1.4"/>
<polygon points="112,298 446,105 496,134 162,327" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="162,327 496,134 496,143 162,336" fill="#E3DDD2" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="112,298 162,327 162,336 112,307" fill="#D5CEC2" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="446,105 538,158 488,187 396,134" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="488,187 538,158 538,167 488,196" fill="#E3DDD2" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="348,40 446,-16 446,66 348,122" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="348,40 382,60 382,142 348,122" fill="#C9A276" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="382,60 446,23 446,105 382,142" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="414" y1="42" x2="414" y2="124" stroke="#1E242B" stroke-width="1.4"/>
<polygon points="446,23 526,69 526,151 446,105" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="486" y1="46" x2="486" y2="128" stroke="#1E242B" stroke-width="1.4"/>
</g>
<g id="obj-sink">
<polygon points="214,254 274,219 302,235 242,270" fill="#D1D5DB" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="222,255 272,226 294,238 244,267" fill="#9CA3AF" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="232,260 272,237 286,245 246,268" fill="#6B7280"/>
<circle cx="258" cy="252" r="3" fill="#1E242B"/>
</g>
<g id="obj-tap">
<ellipse cx="238" cy="236" rx="4.5" ry="2.6" fill="#D4A359" stroke="#1E242B" stroke-width="1.2"/>
<path d="M 238 236 L 238 208 Q 238 194 252 202 L 258 210" fill="none" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<path d="M 238 236 L 238 208 Q 238 194 252 202 L 258 210" fill="none" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="232" y1="228" x2="238" y2="231" stroke="#1E242B" stroke-width="2.2" stroke-linecap="round"/>
</g>
<g id="obj-hood">
<polygon points="562,24 590,40 590,108 562,92" fill="#D1D5DB" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="542,35 562,24 562,92 542,103" fill="#9CA3AF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="520,104 542,91 618,135 596,148" fill="#E5E7EB" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="520,104 596,148 596,162 520,118" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="496,118 520,104 520,118 496,132" fill="#1F2937" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-stove">
<polygon points="492,188 538,161 538,266 492,293" fill="#23303D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="492,188 568,232 568,337 492,293" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="492,188 538,161 614,205 568,232" fill="#1E242B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="534" cy="186" rx="11" ry="6.5" fill="none" stroke="#C86D51" stroke-width="1.5"/>
<ellipse cx="568" cy="206" rx="11" ry="6.5" fill="none" stroke="#C86D51" stroke-width="1.5"/>
<ellipse cx="520" cy="198" rx="9" ry="5.2" fill="none" stroke="#9CA3AF" stroke-width="1.3"/>
<ellipse cx="554" cy="218" rx="9" ry="5.2" fill="none" stroke="#9CA3AF" stroke-width="1.3"/>
<circle cx="508" cy="208" r="3" fill="#D4A359"/>
<circle cx="522" cy="216" r="3" fill="#D4A359"/>
<circle cx="536" cy="224" r="3" fill="#D4A359"/>
<circle cx="550" cy="232" r="3" fill="#D4A359"/>
<polygon points="502,226 558,258 558,308 502,276" fill="#111827" stroke="#9CA3AF" stroke-width="1.4" stroke-linejoin="round"/>
<line x1="504" y1="220" x2="556" y2="250" stroke="#D4A359" stroke-width="3" stroke-linecap="round"/>
</g>
<g id="obj-fridge">
<polygon points="622,356 694,398 742,370 670,328" fill="#1E242B" opacity="0.14"/>
<polygon points="622,126 672,97 744,139 694,168" fill="#F3F4F6" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="622,126 672,97 672,328 622,357" fill="#D1D5DB" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="622,126 694,168 694,296 622,254" fill="#FAF8F5" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="622,258 694,300 694,398 622,356" fill="#F3F0EA" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="694,168 744,139 744,370 694,398" fill="#E5E0D8" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="632" y1="168" x2="632" y2="236" stroke="#C99E6B" stroke-width="3.5" stroke-linecap="round"/>
<line x1="632" y1="168" x2="632" y2="236" stroke="#1E242B" stroke-width="1.2" stroke-linecap="round"/>
<line x1="632" y1="274" x2="632" y2="318" stroke="#C99E6B" stroke-width="3.5" stroke-linecap="round"/>
<line x1="632" y1="274" x2="632" y2="318" stroke="#1E242B" stroke-width="1.2" stroke-linecap="round"/>
</g>
<g id="obj-coffee-station">
<polygon points="354,166 402,138 424,151 376,179" fill="#C99E6B" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="362,132 388,117 404,126 378,141" fill="#C86D51" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="362,132 378,141 378,168 362,159" fill="#B25B40" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="378,141 404,126 404,153 378,168" fill="#D97D60" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="388" cy="142" r="3.5" fill="#FAF8F5" stroke="#1E242B" stroke-width="1"/>
<line x1="391" y1="149" x2="402" y2="155" stroke="#1E242B" stroke-width="2.5" stroke-linecap="round"/>
<rect x="387" y="154" width="6" height="6" rx="1" fill="#FAF8F5" stroke="#1E242B" stroke-width="1"/>
<rect x="404" y="136" width="10" height="16" rx="1.5" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.2"/>
<polygon points="403,136 415,136 413,128 405,128" fill="#9CA3AF" stroke="#1E242B" stroke-width="1.2"/>
</g>
<g id="obj-island">
<polygon points="326,412 456,337 576,406 446,481" fill="#1E242B" opacity="0.14"/>
<polygon points="334,344 456,274 456,348 334,418" fill="#23303D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="456,274 562,335 562,409 456,348" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="491" y1="294" x2="491" y2="368" stroke="#1E242B" stroke-width="1.4"/>
<line x1="526" y1="315" x2="526" y2="389" stroke="#1E242B" stroke-width="1.4"/>
<line x1="485" y1="318" x2="485" y2="332" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="497" y1="325" x2="497" y2="339" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<line x1="533" y1="346" x2="533" y2="360" stroke="#D4A359" stroke-width="2.2" stroke-linecap="round"/>
<polygon points="318,334 456,254 578,324 440,404" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="342" y1="334" x2="456" y2="268" stroke="#C99E6B" stroke-width="1" opacity="0.6"/>
<line x1="366" y1="348" x2="480" y2="282" stroke="#C99E6B" stroke-width="1" opacity="0.6"/>
<line x1="390" y1="362" x2="504" y2="296" stroke="#C99E6B" stroke-width="1" opacity="0.6"/>
<line x1="414" y1="376" x2="528" y2="310" stroke="#C99E6B" stroke-width="1" opacity="0.6"/>
<polygon points="318,334 440,404 440,416 318,346" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="440,404 578,324 578,336 440,416" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-board">
<polygon points="434,312 468,292 494,307 460,327" fill="#C99E6B" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<line x1="488" y1="304" x2="496" y2="299" stroke="#C99E6B" stroke-width="4" stroke-linecap="round"/>
<line x1="488" y1="304" x2="496" y2="299" stroke="#1E242B" stroke-width="1.3" stroke-linecap="round"/>
</g>
<g id="obj-bowl">
<path d="M 386 334 C 386 346, 414 346, 414 334 Z" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.4"/>
<ellipse cx="400" cy="334" rx="14" ry="7" fill="#EAE4DA" stroke="#1E242B" stroke-width="1.4"/>
<circle cx="396" cy="331" r="4.5" fill="#C86D51" stroke="#1E242B" stroke-width="1.1"/>
<circle cx="404" cy="332" r="4.2" fill="#D4A359" stroke="#1E242B" stroke-width="1.1"/>
<circle cx="400" cy="328" r="4" fill="#7A917D" stroke="#1E242B" stroke-width="1.1"/>
</g>
<g id="obj-pan">
<ellipse cx="514" cy="334" rx="15" ry="8.5" fill="#C86D51" stroke="#1E242B" stroke-width="1.5"/>
<ellipse cx="514" cy="332" rx="13" ry="7" fill="#374151" stroke="#1E242B" stroke-width="1.2"/>
<line x1="526" y1="340" x2="544" y2="350" stroke="#1E242B" stroke-width="3.5" stroke-linecap="round"/>
<line x1="526" y1="340" x2="544" y2="350" stroke="#D4A359" stroke-width="1.8" stroke-linecap="round"/>
</g>
<g id="obj-bar-stools">
<ellipse cx="348" cy="422" rx="18" ry="10" fill="#1E242B" opacity="0.14"/>
<line x1="340" y1="378" x2="332" y2="420" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="356" y1="378" x2="364" y2="420" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="348" y1="382" x2="348" y2="426" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="348" cy="404" rx="13" ry="7" fill="none" stroke="#1E242B" stroke-width="2"/>
<ellipse cx="348" cy="378" rx="18" ry="10" fill="#C99E6B" stroke="#1E242B" stroke-width="1.6"/>
<ellipse cx="348" cy="375" rx="18" ry="10" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6"/>
<ellipse cx="408" cy="456" rx="18" ry="10" fill="#1E242B" opacity="0.14"/>
<line x1="400" y1="412" x2="392" y2="454" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="416" y1="412" x2="424" y2="454" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="408" y1="416" x2="408" y2="460" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="408" cy="438" rx="13" ry="7" fill="none" stroke="#1E242B" stroke-width="2"/>
<ellipse cx="408" cy="412" rx="18" ry="10" fill="#C99E6B" stroke="#1E242B" stroke-width="1.6"/>
<ellipse cx="408" cy="409" rx="18" ry="10" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6"/>
</g>
<g id="obj-pendant-lights">
<polygon points="402,158 362,272 442,272" fill="#FDE68A" opacity="0.18"/>
<line x1="402" y1="28" x2="402" y2="140" stroke="#1E242B" stroke-width="2"/>
<path d="M 382 156 C 382 136, 422 136, 422 156 Z" fill="#D4A359" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="402" cy="156" rx="20" ry="6.5" fill="#FFFBEB" stroke="#1E242B" stroke-width="1.4"/>
<polygon points="486,206 446,320 526,320" fill="#FDE68A" opacity="0.18"/>
<line x1="486" y1="76" x2="486" y2="188" stroke="#1E242B" stroke-width="2"/>
<path d="M 466 204 C 466 184, 506 184, 506 204 Z" fill="#D4A359" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="486" cy="204" rx="20" ry="6.5" fill="#FFFBEB" stroke="#1E242B" stroke-width="1.4"/>
</g>
</svg>`,
  "kids-room": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="70 -75 760 710">
<defs>
<pattern id="birch-planks" width="60" height="34.64" patternUnits="userSpaceOnUse">
<path d="M 0 17.32 L 30 0 L 60 17.32 L 30 34.64 Z" fill="none" stroke="#D1BA9A" stroke-width="0.7" opacity="0.6"/>
<line x1="15" y1="8.66" x2="45" y2="25.98" stroke="#D1BA9A" stroke-width="0.6" opacity="0.45"/>
</pattern>
<pattern id="pastel-wainscot" width="16" height="9.24" patternUnits="userSpaceOnUse">
<line x1="0" y1="0" x2="0" y2="9.24" stroke="#C5D4CA" stroke-width="1" opacity="0.55"/>
</pattern>
</defs>
<g id="kid-bedroom-architecture">
<polygon points="450,602 100,400 100,418 450,620 800,418 800,400" fill="#C9B396" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,198 800,400 450,602 100,400" fill="#EAD7BC" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,198 800,400 450,602 100,400" fill="url(#birch-planks)"/>
<polygon points="100,154 450,-48 450,198 100,400" fill="#FAF7F0" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="100,310 450,108 450,198 100,400" fill="#E3ECE5" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="100,310 450,108 450,198 100,400" fill="url(#pastel-wainscot)"/>
<polygon points="88,147 450,-62 450,-48 100,154" fill="#E5DFD5" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="100,386 450,184 450,198 100,400" fill="#F2EDE4" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="450,-48 800,154 800,400 450,198" fill="#F2EFE8" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,108 800,310 800,400 450,198" fill="#DAE5DD" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
<polygon points="450,108 800,310 800,400 450,198" fill="url(#pastel-wainscot)"/>
<polygon points="450,-62 812,147 800,154 450,-48" fill="#DCD5C9" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="450,184 800,386 800,400 450,198" fill="#E8E2D7" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<line x1="450" y1="-48" x2="450" y2="198" stroke="#1E242B" stroke-width="2"/>
</g>
<g id="obj-rug">
<ellipse cx="458" cy="414" rx="138" ry="80" fill="#1E242B" opacity="0.08"/>
<ellipse cx="454" cy="410" rx="136" ry="78" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8"/>
<ellipse cx="454" cy="410" rx="112" ry="64" fill="none" stroke="#9EC4D4" stroke-width="8"/>
<ellipse cx="454" cy="410" rx="92" ry="52.5" fill="none" stroke="#E8C56E" stroke-width="7"/>
<ellipse cx="454" cy="410" rx="73" ry="41.5" fill="none" stroke="#D98268" stroke-width="7"/>
<polygon points="454,384 463,401 490,404 470,415 476,431 454,422 432,431 438,415 418,404 445,401" fill="#E8C56E" stroke="#1E242B" stroke-width="1.4" stroke-linejoin="round"/>
</g>
<g id="obj-window">
<polygon points="292,74 416,2 416,134 292,206" fill="#D8B68C" stroke="#1E242B" stroke-width="2" stroke-linejoin="round"/>
<polygon points="300,79 408,17 408,129 300,191" fill="#DCEBF2" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="382" cy="54" r="11" fill="#FFFDF7" opacity="0.9"/>
<path d="M 318 142 Q 326 128 338 132 Q 348 122 360 128 Q 368 134 362 142 Z" fill="#FFFFFF" opacity="0.85"/>
<polygon points="312,72 328,63 312,184 300,191" fill="#FFFFFF" opacity="0.4"/>
<line x1="354" y1="48" x2="354" y2="160" stroke="#1E242B" stroke-width="2"/>
<line x1="300" y1="135" x2="408" y2="73" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="284,210 424,129 432,134 292,215" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-curtains">
<line x1="274" y1="74" x2="434" y2="-18" stroke="#1E242B" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="274" cy="74" r="4" fill="#D4A359" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="434" cy="-18" r="4" fill="#D4A359" stroke="#1E242B" stroke-width="1.3"/>
<path d="M 282 70 L 306 56 L 302 218 Q 290 226 280 222 Z" fill="#D98268" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<line x1="292" y1="64" x2="290" y2="222" stroke="#1E242B" stroke-width="1" opacity="0.4"/>
<path d="M 402 1 L 426 -13 L 426 148 Q 414 156 402 152 Z" fill="#D98268" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<line x1="414" y1="-6" x2="414" y2="152" stroke="#1E242B" stroke-width="1" opacity="0.4"/>
</g>
<g id="obj-flags">
<polygon points="468,26 708,160 684,182 488,80" fill="#FFFFFF" fill-opacity="0"/>
<path d="M 472 34 Q 585 112 702 166" fill="none" stroke="#1E242B" stroke-width="1.6"/>
<polygon points="492,48 510,59 498,74" fill="#E8C56E" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="524,69 542,80 530,95" fill="#9EC4D4" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="558,90 576,101 564,116" fill="#C86D51" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="592,110 610,121 598,136" fill="#7A917D" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="626,129 644,140 632,155" fill="#E8C56E" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<polygon points="660,147 678,158 666,173" fill="#9EC4D4" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
</g>
<g id="obj-pictures">
<polygon points="484,112 544,147 544,218 484,183" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="490,121 538,149 538,209 490,181" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="514" cy="164" r="11" fill="#E8C56E" stroke="#1E242B" stroke-width="1.2"/>
<ellipse cx="514" cy="164" rx="18" ry="5" transform="rotate(-24 514 164)" fill="none" stroke="#FAF8F4" stroke-width="1.5"/>
<circle cx="528" cy="148" r="2.2" fill="#FAF8F4"/>
<circle cx="500" cy="176" r="2" fill="#C86D51"/>
<polygon points="558,155 618,190 618,261 558,226" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="564,164 612,192 612,252 564,224" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M 576 220 C 576 204, 594 206, 598 218 L 605 224 L 605 232 L 574 214 Z" fill="#7A917D" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="585" cy="202" r="6" fill="#7A917D" stroke="#1E242B" stroke-width="1.3"/>
</g>
<g id="obj-wardrobe">
<polygon points="642,326 756,392 714,416 600,350" fill="#1E242B" opacity="0.13"/>
<polygon points="604,142 646,118 756,181 714,205" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="604,142 646,118 646,326 604,350" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="604,142 714,205 714,376 604,313" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<line x1="659" y1="173.5" x2="659" y2="344.5" stroke="#1E242B" stroke-width="1.6"/>
<polygon points="604,313 714,376 714,416 604,353" fill="#8EB8C9" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="714,205 756,181 756,389 714,416" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="651" cy="256" r="4" fill="#C99E6B" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="667" cy="265" r="4" fill="#C99E6B" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="659" cy="364" r="4" fill="#C99E6B" stroke="#1E242B" stroke-width="1.3"/>
</g>
<g id="obj-bunk-bed">
<polygon points="118,378 302,272 388,322 204,428" fill="#1E242B" opacity="0.14"/>
<polygon points="116,164 126,158 126,374 116,380" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="292,62 302,56 302,272 292,278" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="132,356 292,264 364,306 204,398" fill="#E3ECE5" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="132,356 204,398 204,412 132,370" fill="#C5D4CA" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="204,398 364,306 364,320 204,412" fill="#B4C7BA" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="116,246 292,144 378,194 202,296" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="116,246 202,296 202,324 116,274" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="202,296 378,194 378,222 202,324" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="128,242 290,148 366,192 204,286" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="186,208 290,148 366,192 262,252" fill="#8EB8C9" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<line x1="210" y1="194" x2="286" y2="238" stroke="#FAF8F4" stroke-width="3" opacity="0.7"/>
<line x1="234" y1="180" x2="310" y2="224" stroke="#E8C56E" stroke-width="3" opacity="0.85"/>
<polygon points="196,210 206,204 206,422 196,428" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="370,110 380,104 380,322 370,328" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8"/>
<polygon points="206,254 316,190 316,204 206,268" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="206,274 316,210 316,222 206,286" fill="#D8B68C" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polyline points="121,162 161,116 201,208" fill="none" stroke="#1E242B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="121,162 161,116 201,208" fill="none" stroke="#E6CFAF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="297,60 337,14 375,108" fill="none" stroke="#1E242B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="297,60 337,14 375,108" fill="none" stroke="#E6CFAF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<line x1="161" y1="116" x2="337" y2="14" stroke="#1E242B" stroke-width="6" stroke-linecap="round"/>
<line x1="161" y1="116" x2="337" y2="14" stroke="#D8B68C" stroke-width="3" stroke-linecap="round"/>
</g>
<g id="obj-pillow">
<ellipse cx="164" cy="238" rx="16" ry="10" transform="rotate(-28 164 238)" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.4"/>
<polygon points="184,218 190,227 202,229 193,235 196,245 184,240 172,245 175,235 166,229 178,227" fill="#E8C56E" stroke="#1E242B" stroke-width="1.3" stroke-linejoin="round"/>
</g>
<g id="obj-ladder">
<line x1="322" y1="212" x2="336" y2="348" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="322" y1="212" x2="336" y2="348" stroke="#E6CFAF" stroke-width="2.5" stroke-linecap="round"/>
<line x1="354" y1="194" x2="368" y2="330" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="354" y1="194" x2="368" y2="330" stroke="#E6CFAF" stroke-width="2.5" stroke-linecap="round"/>
<line x1="325" y1="242" x2="357" y2="224" stroke="#1E242B" stroke-width="3.5" stroke-linecap="round"/>
<line x1="328" y1="274" x2="360" y2="256" stroke="#1E242B" stroke-width="3.5" stroke-linecap="round"/>
<line x1="331" y1="306" x2="363" y2="288" stroke="#1E242B" stroke-width="3.5" stroke-linecap="round"/>
</g>
<g id="obj-bookshelf">
<polygon points="484,236 588,296 566,309 462,249" fill="#1E242B" opacity="0.12"/>
<polygon points="468,162 490,149 490,236 468,249" fill="#D8B68C" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="490,149 586,204 586,291 490,236" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="468,236 490,223 586,278 564,291" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="468,249 564,304 564,291 468,236" fill="#C99E6B" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="494,174 518,188 518,224 494,210" fill="#C86D51" stroke="#1E242B" stroke-width="1.3"/>
<polygon points="524,192 548,206 548,242 524,228" fill="#8EB8C9" stroke="#1E242B" stroke-width="1.3"/>
<polygon points="554,210 578,224 578,260 554,246" fill="#E8C56E" stroke="#1E242B" stroke-width="1.3"/>
<polygon points="476,204 578,263 578,271 476,212" fill="#D8B68C" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="564,217 586,204 586,291 564,304" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-desk">
<polygon points="552,374 636,326 704,365 620,413" fill="#1E242B" opacity="0.12"/>
<line x1="566" y1="364" x2="558" y2="404" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="566" y1="364" x2="558" y2="404" stroke="#C99E6B" stroke-width="2.2" stroke-linecap="round"/>
<line x1="622" y1="396" x2="622" y2="436" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="622" y1="396" x2="622" y2="436" stroke="#C99E6B" stroke-width="2.2" stroke-linecap="round"/>
<line x1="686" y1="360" x2="694" y2="400" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="686" y1="360" x2="694" y2="400" stroke="#C99E6B" stroke-width="2.2" stroke-linecap="round"/>
<polygon points="556,356 622,394 622,408 556,370" fill="#7A917D" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="622,394 694,352 694,366 622,408" fill="#8EB8C9" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="552,350 624,308 698,351 626,393" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
</g>
<g id="obj-drawing-book">
<polygon points="602,352 628,337 646,348 620,363" fill="#E8C56E" stroke="#1E242B" stroke-width="1.2"/>
</g>
<g id="obj-pencils">
<rect x="650" y="334" width="8" height="11" rx="1.5" fill="#C86D51" stroke="#1E242B" stroke-width="1.2"/>
<line x1="652" y1="334" x2="650" y2="327" stroke="#E8C56E" stroke-width="1.8" stroke-linecap="round"/>
<line x1="656" y1="334" x2="658" y2="326" stroke="#2B3A4A" stroke-width="1.8" stroke-linecap="round"/>
</g>
<g id="obj-desk-lamp">
<ellipse cx="624" cy="326" rx="8" ry="4.5" fill="#D4A359" stroke="#1E242B" stroke-width="1.2"/>
<path d="M 624 326 L 620 306 L 632 302" fill="none" stroke="#1E242B" stroke-width="2.5" stroke-linecap="round"/>
<path d="M 626 306 C 626 296, 642 296, 642 306 Z" fill="#D4A359" stroke="#1E242B" stroke-width="1.3"/>
</g>
<g id="obj-chair">
<ellipse cx="578" cy="414" rx="16" ry="9" fill="#1E242B" opacity="0.14"/>
<line x1="570" y1="388" x2="564" y2="414" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="586" y1="388" x2="592" y2="414" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<line x1="578" y1="392" x2="578" y2="418" stroke="#1E242B" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="578" cy="386" rx="17" ry="10" fill="#E8C56E" stroke="#1E242B" stroke-width="1.6"/>
<path d="M 562 384 L 560 362 Q 568 352 578 356 L 578 376" fill="#E8C56E" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
</g>
<g id="obj-play-tent">
<polygon points="154,468 232,422 308,466 230,512" fill="#1E242B" opacity="0.14"/>
<line x1="216" y1="322" x2="246" y2="352" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="216" y1="322" x2="246" y2="352" stroke="#D8B68C" stroke-width="2.2" stroke-linecap="round"/>
<line x1="246" y1="322" x2="216" y2="352" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="246" y1="322" x2="216" y2="352" stroke="#D8B68C" stroke-width="2.2" stroke-linecap="round"/>
<line x1="231" y1="316" x2="231" y2="350" stroke="#1E242B" stroke-width="4.5" stroke-linecap="round"/>
<line x1="231" y1="316" x2="231" y2="350" stroke="#C99E6B" stroke-width="2.2" stroke-linecap="round"/>
<polygon points="231,342 156,466 206,496" fill="#EFECE4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="231,342 262,494 306,466" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="231,342 206,496 262,494" fill="#2B3A4A" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="234" cy="486" rx="24" ry="12" fill="#E8C56E" stroke="#1E242B" stroke-width="1.4"/>
<line x1="231" y1="342" x2="206" y2="496" stroke="#C86D51" stroke-width="3"/>
<line x1="231" y1="342" x2="262" y2="494" stroke="#C86D51" stroke-width="3"/>
<circle cx="222" cy="382" r="2.5" fill="#FDE68A"/>
<circle cx="242" cy="396" r="2.5" fill="#FDE68A"/>
<circle cx="216" cy="422" r="2.5" fill="#FDE68A"/>
<circle cx="248" cy="436" r="2.5" fill="#FDE68A"/>
</g>
<g id="obj-toy-chest">
<polygon points="312,486 382,445 438,478 368,519" fill="#1E242B" opacity="0.14"/>
<polygon points="314,442 344,424 344,468 314,486" fill="#C99E6B" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="314,442 374,477 374,521 314,486" fill="#7A917D" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="374,477 434,442 434,486 374,521" fill="#8EA691" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="310,436 370,401 438,440 378,475" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<polygon points="310,436 378,475 378,483 310,444" fill="#D8B68C" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
<polygon points="378,475 438,440 438,448 378,483" fill="#C99E6B" stroke="#1E242B" stroke-width="1.6" stroke-linejoin="round"/>
</g>
<g id="obj-teddy">
<ellipse cx="368" cy="436" rx="10" ry="11" fill="#C86D51" stroke="#1E242B" stroke-width="1.4"/>
<circle cx="362" cy="417" r="4" fill="#C86D51" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="374" cy="417" r="4" fill="#C86D51" stroke="#1E242B" stroke-width="1.3"/>
<circle cx="368" cy="422" r="8" fill="#C86D51" stroke="#1E242B" stroke-width="1.4"/>
<ellipse cx="368" cy="424" rx="3.5" ry="2.5" fill="#FAF8F4"/>
<circle cx="368" cy="423" r="1.2" fill="#1E242B"/>
<circle cx="361" cy="444" r="3.5" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.2"/>
<circle cx="375" cy="444" r="3.5" fill="#E6CFAF" stroke="#1E242B" stroke-width="1.2"/>
</g>
<g id="obj-easel">
<ellipse cx="526" cy="496" rx="28" ry="15" fill="#1E242B" opacity="0.13"/>
<line x1="528" y1="396" x2="548" y2="492" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="528" y1="396" x2="548" y2="492" stroke="#C99E6B" stroke-width="2.5" stroke-linecap="round"/>
<line x1="526" y1="390" x2="504" y2="502" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="526" y1="390" x2="504" y2="502" stroke="#E6CFAF" stroke-width="2.5" stroke-linecap="round"/>
<line x1="526" y1="390" x2="536" y2="516" stroke="#1E242B" stroke-width="5" stroke-linecap="round"/>
<line x1="526" y1="390" x2="536" y2="516" stroke="#E6CFAF" stroke-width="2.5" stroke-linecap="round"/>
<polygon points="496,464 544,492 550,488 502,460" fill="#D8B68C" stroke="#1E242B" stroke-width="1.5" stroke-linejoin="round"/>
<polygon points="504,404 544,427 542,484 502,461" fill="#FAF8F4" stroke="#1E242B" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M 510 448 Q 523 426 536 462" fill="none" stroke="#C86D51" stroke-width="3" stroke-linecap="round"/>
<path d="M 513 451 Q 523 434 533 462" fill="none" stroke="#E8C56E" stroke-width="2.5" stroke-linecap="round"/>
<path d="M 516 454 Q 523 442 530 462" fill="none" stroke="#8EB8C9" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="534" cy="434" r="4" fill="#E8C56E"/>
</g>
</svg>`
};
