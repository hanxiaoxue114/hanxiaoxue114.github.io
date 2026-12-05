/* Garden plots: visitors "plant" things on /plant/; each one sits on one of the
   background's furrow lines (geometry in garden-furrows.js) at a random spot and
   shows up on every page. With a Supabase table configured (_config.yml `garden:`)
   the garden is shared by every visitor; otherwise it lives in this browser only. */
(function () {
  // same soft palette as the background tile (tools/gen_field_bg.py)
  var LEAF = '#5f8f5a', LEAF_F = '#e3efdf', MID = '#8fb886', MID_F = '#d4e6cf';
  function svg(stroke, body) {
    return '<svg viewBox="0 0 48 52" aria-hidden="true"><g fill="none" stroke="' + stroke + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>';
  }
  function raw(body) { return '<svg viewBox="0 0 48 52" aria-hidden="true"><g fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>'; }
  var leaves = function (d) { return '<path d="' + d + '" stroke="' + LEAF + '" fill="' + LEAF_F + '"/>'; };

  var ITEMS = {
    // the plants that used to be drawn into the background, same strokes and colours
    grass:      { name: 'Grass', svg: raw('<path stroke="#bcd3b4" d="M24.0,50.0 Q23.0,42.3 17.3,39.1 M24.0,50.0 Q23.9,42.7 23.1,37.9 M24.0,50.0 Q24.6,41.1 28.3,35.8"/>') },
    sprout:     { name: 'Sprout', svg: raw('<path stroke="#8fb886" fill="#e3efdf" d="M24.0,50.0 Q22.0,40.0 22.2,30.0 M22.2,30.0 Q18.2,20.2 10.5,24.1 Q15.2,31.0 22.2,30.0 M22.2,30.0 Q26.2,21.9 32.0,25.1 Q29.2,31.0 22.2,30.0"/>') },
    fern:       { name: 'Fern', svg: raw('<path stroke="#5f8f5a" d="M24.0,50.0 Q24.7,43.2 26.7,36.5 Q30.0,29.8 34.7,23.0 M25.0,41.9 Q19.3,37.9 13.6,40.8 M25.0,41.9 Q30.6,37.9 36.3,40.8 M26.5,37.0 Q21.7,33.7 17.0,36.1 M26.5,37.0 Q31.2,33.7 35.9,36.1 M28.7,32.2 Q24.9,29.5 21.1,31.4 M28.7,32.2 Q32.4,29.5 36.2,31.4 M31.6,27.3 Q28.7,25.3 25.9,26.8 M31.6,27.3 Q34.4,25.3 37.2,26.8"/>') },
    clover:     { name: 'Clover', svg: raw('<path stroke="#8fb886" fill="#d4e6cf" d="M24.0,50.0 Q25.0,43.0 24.0,37.4 M24.0,33.2 Q18.5,25.5 23.1,24.4 Q27.8,24.5 24.0,33.2 M24.0,33.2 Q33.5,33.5 31.5,37.8 Q28.6,41.5 24.0,33.2 M24.0,33.2 Q20.7,42.1 17.3,38.9 Q14.6,34.9 24.0,33.2"/>') },
    wheat:      { name: 'Wheat', svg: raw('<path stroke="#aeb27a" d="M24.0,50.0 Q24.3,35.1 25.1,23.0 M24.6,35.1 l-2.2,-1.6 M24.6,35.1 l2.2,-1.6 M24.7,32.2 l-2.2,-1.6 M24.7,32.2 l2.2,-1.6 M24.8,29.2 l-2.2,-1.6 M24.8,29.2 l2.2,-1.6 M24.9,26.2 l-2.2,-1.6 M24.9,26.2 l2.2,-1.6 M25.0,23.3 l-2.2,-1.6 M25.0,23.3 l2.2,-1.6"/>') },
    flower:     { name: 'Flower', variants: [raw('<path stroke="#8fb886" d="M24.0,50.0 Q26.0,40.0 24.0,32.0"/><path stroke="#e9a6b8" fill="#f9e1e7" d="M26.0,26.4 Q31.0,31.6 31.4,26.9 Z M24.5,27.9 Q22.2,34.8 26.6,33.0 Z M22.3,27.1 Q15.1,27.2 18.2,30.8 Z M22.2,25.2 Q18.1,19.2 16.9,23.7 Z M24.7,24.1 Q30.5,19.8 25.9,18.7 Z"/><circle cx="24.0" cy="26.0" r="2.2" fill="#f3cf62" stroke="#d9ac3c"/>'), raw('<path stroke="#8fb886" d="M24.0,50.0 Q26.0,40.0 24.0,32.0"/><path stroke="#f1c45e" fill="#fbefcb" d="M25.9,25.6 Q32.8,28.0 31.1,23.6 Z M24.9,27.8 Q24.0,35.0 27.9,32.4 Z M22.3,27.1 Q15.1,27.3 18.3,30.8 Z M22.2,25.1 Q18.4,19.0 16.9,23.5 Z M24.5,24.1 Q30.0,19.3 25.3,18.6 Z"/><circle cx="24.0" cy="26.0" r="2.2" fill="#f3cf62" stroke="#d9ac3c"/>'), raw('<path stroke="#8fb886" d="M24.0,50.0 Q26.0,40.0 24.0,32.0"/><path stroke="#b8c4ea" fill="#e9edf8" d="M26.0,26.0 Q32.0,30.1 31.5,25.4 Z M24.6,27.9 Q22.5,34.9 26.8,33.0 Z M22.3,27.1 Q15.1,27.3 18.3,30.8 Z M22.5,24.7 Q20.5,17.7 17.9,21.6 Z M24.2,24.0 Q28.8,18.4 24.1,18.5 Z"/><circle cx="24.0" cy="26.0" r="2.2" fill="#f3cf62" stroke="#d9ac3c"/>'), raw('<path stroke="#8fb886" d="M24.0,50.0 Q26.0,40.0 24.0,32.0"/><path stroke="#f0a37a" fill="#fbe3d6" d="M26.0,26.1 Q32.0,30.2 31.5,25.5 Z M24.9,27.8 Q24.2,35.0 28.0,32.3 Z M22.6,27.5 Q15.6,29.3 19.5,32.0 Z M22.5,24.7 Q20.6,17.7 18.0,21.6 Z M24.7,24.1 Q30.4,19.7 25.8,18.7 Z"/><circle cx="24.0" cy="26.0" r="2.2" fill="#f3cf62" stroke="#d9ac3c"/>')] },
    potato:     { name: 'Potato',     svg: svg('#b89a7a', '<path d="M12,44 C8,36 12,28 22,27 C32,26 40,32 38,42 C36,50 16,52 12,44 Z" fill="#f1e4d0"/><path d="M18,35 l1.5,1.5 M28,32 l1.5,1.5 M30,42 l1.5,1.5 M20,44 l1.5,1.5" stroke-width="2"/>') },
    carrot:     { name: 'Carrot',     svg: svg('#d98a5a', '<path d="M24,24 Q18,22 12,14 M24,24 Q24,16 24,10 M24,24 Q30,20 35,13" stroke="' + LEAF + '"/><path d="M15,26 Q24,22 33,26 L25,50 Z" fill="#fbe3d6"/><path d="M18,32 h10 M20,39 h7 M22,45 h3" stroke-width="1.2"/>') },
    tomato:     { name: 'Tomato',     svg: svg('#d9766a', '<path d="M24,20 v6" stroke="' + LEAF + '"/><path d="M24,24 l-7,-4 M24,24 l7,-4 M24,24 l-3,-7 M24,24 l3,-7" stroke="' + LEAF + '"/><ellipse cx="24" cy="38" rx="13" ry="12" fill="#f9d6cf"/>') },
    pumpkin:    { name: 'Pumpkin',    svg: svg('#d9904a', '<path d="M24,24 q-1,-6 4,-9" stroke="#b89a7a" stroke-width="2.4"/><path d="M10,40 C10,28 16,24 24,24 C32,24 38,28 38,40 C38,47 32,50 24,50 C16,50 10,47 10,40 Z" fill="#fbe3c0"/><path d="M18,25 Q14,38 18,49 M30,25 Q34,38 30,49" stroke-width="1.2"/>') },
    corn:       { name: 'Corn',       svg: svg('#d9ac3c', '<path d="M17,32 Q12,42 15,50 M31,32 Q36,42 33,50" stroke="' + LEAF + '"/><path d="M18,48 C14,30 18,16 24,10 C30,16 34,30 30,48 Z" fill="#fbefcb"/><path d="M24,14 V46 M20,22 Q24,24 28,22 M19,30 Q24,32 29,30 M19,38 Q24,40 29,38" stroke-width="1.1"/>' + leaves('M18,48 Q10,40 12,26 Q16,36 18,48 Z M30,48 Q38,40 36,26 Q32,36 30,48 Z')) },
    radish:     { name: 'Radish',     svg: svg('#d48aa0', '<path d="M24,26 Q18,18 10,18 M24,26 Q24,16 22,10 M24,26 Q30,18 38,18" stroke="' + LEAF + '"/><path d="M13,36 C13,28 18,26 24,26 C30,26 35,28 35,36 C35,43 29,46 24,51 C19,46 13,43 13,36 Z" fill="#f9e1e7"/>') },
    strawberry: { name: 'Strawberry', svg: svg('#d9766a', '<path d="M24,22 l-8,-5 M24,22 l8,-5 M24,22 l-2,-9 M24,22 l2,-9 M24,22 l-8,2 M24,22 l8,2" stroke="' + LEAF + '"/><path d="M12,32 C12,24 18,22 24,22 C30,22 36,24 36,32 C36,41 28,48 24,50 C20,48 12,41 12,32 Z" fill="#f9d6cf"/><path d="M19,32 l.1,.1 M29,32 l.1,.1 M24,39 l.1,.1 M18,41 l.1,.1 M30,41 l.1,.1" stroke-width="2.4"/>') },
    eggplant:   { name: 'Eggplant',   svg: svg('#8a6bb0', '<path d="M30,14 q6,-2 8,2" stroke="' + LEAF + '" stroke-width="2.2"/><path d="M26,16 l-6,4 M26,16 l8,4 M26,16 l1,6" stroke="' + LEAF + '"/><path d="M28,20 C36,24 34,36 28,44 C22,51 10,49 10,40 C10,32 18,30 20,26 C22,22 24,18 28,20 Z" fill="#e9e0f5"/>') },
    watermelon: { name: 'Watermelon', svg: svg(LEAF, '<path d="M8,32 q6,-10 14,-6 M12,24 q-4,-6 2,-10"/><ellipse cx="26" cy="40" rx="16" ry="11" fill="' + MID_F + '"/><path d="M14,33 Q20,42 14,47 M22,30 Q28,40 22,50 M30,30 Q36,40 30,50 M38,33 Q42,40 38,47" stroke-width="2.2"/>') },
    sunflower:  { name: 'Sunflower',  svg: svg('#d9ac3c', '<path d="M24,30 V50" stroke="' + LEAF + '" stroke-width="2"/>' + leaves('M24,43 q-8,-2 -10,-8 q8,0 10,8 Z M24,47 q8,-2 10,-8 q-8,0 -10,8 Z') + '<g fill="#fbefcb"><ellipse cx="24" cy="9" rx="3" ry="6"/><ellipse cx="24" cy="31" rx="3" ry="6"/><ellipse cx="13" cy="20" rx="6" ry="3"/><ellipse cx="35" cy="20" rx="6" ry="3"/><ellipse cx="16.2" cy="12.2" rx="3" ry="6" transform="rotate(-45 16.2 12.2)"/><ellipse cx="31.8" cy="27.8" rx="3" ry="6" transform="rotate(-45 31.8 27.8)"/><ellipse cx="31.8" cy="12.2" rx="3" ry="6" transform="rotate(45 31.8 12.2)"/><ellipse cx="16.2" cy="27.8" rx="3" ry="6" transform="rotate(45 16.2 27.8)"/></g><circle cx="24" cy="20" r="6.5" fill="#e8d4b0" stroke="#b89a7a"/>') },
    cactus:     { name: 'Cactus',     svg: svg(LEAF, '<path d="M18,50 V24 a6,6 0 0 1 12,0 V50 Z" fill="' + MID_F + '"/><path d="M18,36 H12 V24 a3,3 0 0 1 6,0 V32 M30,32 H36 V20 a3,3 0 0 0 -6,0 V28" fill="' + MID_F + '"/><path d="M24,26 V46 M14,28 V33 M34,24 V29" stroke-width="1.2" stroke-dasharray="1 3"/><path d="M22,16 q2,-6 4,0 q-2,-3 -4,0" stroke="#e9a6b8" fill="#f9e1e7"/>') },
    mushroom:   { name: 'Mushroom',  svg: svg('#c98a7a', '<path d="M19,50 Q18,38 20,32 H28 Q30,38 29,50 Z" stroke="#b89a7a" fill="#f6f0e4"/><path d="M8,32 Q24,8 40,32 Q24,36 8,32 Z" fill="#f3dcd2"/><circle cx="18" cy="24" r="2.2" fill="#fff" stroke="none"/><circle cx="27" cy="18" r="2.6" fill="#fff" stroke="none"/><circle cx="33" cy="27" r="1.8" fill="#fff" stroke="none"/>') },
    // the animals and the robot fidget in place (tail, ears, eyes, antenna light...)
    cat:        { name: 'Kitty', live: true, svg: svg('#9a9087',
                  '<g class="a-tail"><path d="M34,42 Q46,38 43,27" stroke-width="2.2"/></g>' +
                  '<g class="a-ear"><path d="M14,24 L13,12 L21,19" fill="#f6f2ec"/></g><g class="a-ear a-ear--r"><path d="M34,24 L35,12 L27,19" fill="#f6f2ec"/></g>' +
                  '<path d="M24,20 C32,20 36,26 34,36 C33,42 30,48 24,49 C18,48 15,42 14,36 C12,26 16,20 24,20 Z" fill="#f6f2ec"/>' +
                  '<g class="a-eyes"><path d="M19,29 l.1,.1 M29,29 l.1,.1" stroke-width="2.6"/></g>' +
                  '<path d="M22,34 q2,1.5 4,0 M24,35 v2 M10,32 l7,1 M10,36 l7,0 M38,32 l-7,1 M38,36 l-7,0" stroke-width="1.1"/>') },
    dog:        { name: 'Doggy', live: true, svg: svg('#b89a7a',
                  '<g class="a-wag"><path d="M36,44 Q46,40 42,32" stroke-width="2.2"/></g>' +
                  '<g class="a-flop"><path d="M12,20 Q6,22 8,32 Q12,32 14,26" fill="#e8d4b0"/></g><g class="a-flop a-flop--r"><path d="M36,20 Q42,22 40,32 Q36,32 34,26" fill="#e8d4b0"/></g>' +
                  '<path d="M24,18 C32,18 36,24 34,34 C33,42 30,48 24,49 C18,48 15,42 14,34 C12,24 16,18 24,18 Z" fill="#f1e4d0"/>' +
                  '<g class="a-eyes"><path d="M19,28 l.1,.1 M29,28 l.1,.1" stroke-width="2.6"/></g>' +
                  '<ellipse cx="24" cy="36" rx="3" ry="2.2" fill="#b89a7a"/><path d="M24,38 v3 M21,42 q3,2 6,0" stroke-width="1.1"/>' +
                  '<g class="a-tongue"><path d="M26,43 q3,1 4,4" stroke="#e9a6b8" stroke-width="2"/></g>') },
    robot:      { name: 'Robo', live: true, svg: svg('#8a9bb0',
                  '<g class="a-head"><path d="M24,12 V6" stroke-width="2"/><circle class="a-light" cx="24" cy="5" r="2" fill="#f9d6cf" stroke="#d9766a"/>' +
                  '<rect x="12" y="12" width="24" height="17" rx="4" fill="#e9eef5"/><rect x="16" y="17" width="6" height="6" rx="1.5" fill="#fff"/><rect x="26" y="17" width="6" height="6" rx="1.5" fill="#fff"/>' +
                  '<g class="a-eyes"><circle cx="19" cy="20" r="1.4" fill="#8a9bb0" stroke="none"/><circle cx="29" cy="20" r="1.4" fill="#8a9bb0" stroke="none"/></g><path d="M18,26 h12" stroke-width="1.4"/></g>' +
                  '<rect x="14" y="31" width="20" height="19" rx="3" fill="#dde4ed"/>' +
                  '<g class="a-arm"><path d="M14,36 h-6" stroke-width="2.6"/></g><g class="a-arm a-arm--r"><path d="M34,36 h6" stroke-width="2.6"/></g>' +
                  '<circle class="a-light a-light--slow" cx="24" cy="39" r="2.2" fill="' + MID_F + '" stroke="' + MID + '"/><path d="M20,45 h8" stroke-width="1.1"/>') },
    // ...and some things nobody expects to find in a vegetable patch
    boy:        { name: 'Boy', live: true, svg: svg('#8a9bb0',
                  '<circle cx="24" cy="19" r="7" fill="#fbe3d6" stroke="#d9a98a"/><path d="M17,17 q7,-8 14,0 q-2,-4 -7,-4 q-5,0 -7,4 Z" fill="#b89a7a" stroke="#b89a7a"/>' +
                  '<g class="a-eyes"><path d="M21.5,19 l.1,.1 M26.5,19 l.1,.1" stroke="#222" stroke-width="2.2"/></g><path d="M22,22.5 q2,1.5 4,0" stroke="#222" stroke-width="1.1"/>' +
                  '<path d="M17,38 V30 q0,-4 4,-4 h6 q4,0 4,4 v8 Z" fill="#d4e6cf" stroke="#5f8f5a"/><path d="M19,38 v12 M29,38 v12" stroke-width="2.4"/><path d="M17,30 l-5,6" stroke="#d9a98a" stroke-width="2.2"/>' +
                  '<g class="a-wave"><path d="M31,30 l6,-8" stroke="#d9a98a" stroke-width="2.2"/></g>') },
    girl:       { name: 'Girl', live: true, svg: svg('#d48aa0',
                  '<path d="M15,30 Q13,14 24,12 Q35,14 33,30 Z" fill="#8a6b4a" stroke="#8a6b4a"/><circle cx="24" cy="19" r="7" fill="#fbe3d6" stroke="#d9a98a"/><path d="M17,16 q7,-7 14,0" stroke="#8a6b4a" stroke-width="3"/>' +
                  '<path d="M31,13 l3,-3 l1,4 Z" fill="#f9e1e7"/>' +
                  '<g class="a-eyes"><path d="M21.5,19 l.1,.1 M26.5,19 l.1,.1" stroke="#222" stroke-width="2.2"/></g><path d="M22,22.5 q2,1.5 4,0" stroke="#222" stroke-width="1.1"/>' +
                  '<path d="M20,26 h8 l5,16 H15 Z" fill="#f9e1e7"/><path d="M20,42 v8 M28,42 v8" stroke="#d9a98a" stroke-width="2.4"/><path d="M19,29 l-5,7" stroke="#d9a98a" stroke-width="2.2"/>' +
                  '<g class="a-wave"><path d="M29,29 l6,-8" stroke="#d9a98a" stroke-width="2.2"/></g>') },
    ghost:      { name: 'Boo', live: true, svg: svg('#9a9087',
                  '<g class="a-float"><path d="M13,48 V26 q0,-12 11,-12 q11,0 11,12 v22 l-4,-4 l-3,4 l-4,-4 l-4,4 l-3,-4 Z" fill="#fff"/>' +
                  '<g class="a-eyes"><circle cx="20" cy="25" r="1.6" fill="#222" stroke="none"/><circle cx="28" cy="25" r="1.6" fill="#222" stroke="none"/></g><ellipse cx="24" cy="31" rx="1.6" ry="2.2" fill="#9a9087" stroke="none"/></g>') },
    dino:       { name: 'Dino', live: true, svg: svg('#5f8f5a',
                  '<g class="a-tail"><path d="M12,42 q-8,-2 -8,-8" stroke-width="2.6"/></g>' +
                  '<path d="M12,44 q0,-10 10,-12 q4,-1 6,-6 q2,-6 8,-6 q7,0 7,6 q0,4 -5,5 l-2,13 Z" fill="#d4e6cf"/><path d="M15,50 V44 M23,50 V44 M31,50 V44" stroke-width="2.4"/>' +
                  '<path d="M26,22 l2,-4 l2,4 M30,20 l2,-4 l2,4" fill="#9fcf8c"/><g class="a-eyes"><circle cx="36" cy="24" r="1.3" fill="#222" stroke="none"/></g><path d="M40,28 q-2,1 -4,1" stroke-width="1.1"/>') },
    penguin:    { name: 'Penguin', live: true, svg: svg('#6b6b6b',
                  '<path d="M14,40 C14,22 18,14 24,14 C30,14 34,22 34,40 C34,47 30,50 24,50 C18,50 14,47 14,40 Z" fill="#6b6b6b"/>' +
                  '<path d="M18,40 C18,28 20,22 24,22 C28,22 30,28 30,40 C30,46 28,48 24,48 C20,48 18,46 18,40 Z" fill="#fff" stroke="none"/>' +
                  '<g class="a-flap"><path d="M14,30 q-5,6 -2,12" stroke-width="2.4"/></g><g class="a-flap a-flap--r"><path d="M34,30 q5,6 2,12" stroke-width="2.4"/></g>' +
                  '<g class="a-eyes"><circle cx="21.5" cy="20" r="1.3" fill="#fff" stroke="none"/><circle cx="26.5" cy="20" r="1.3" fill="#fff" stroke="none"/></g><path d="M22,24 l2,2 l2,-2 Z" fill="#f0a37a" stroke="#f0a37a"/>' +
                  '<path d="M19,50 h-4 M29,50 h4" stroke="#f0a37a" stroke-width="2.4"/>') },
    rocket:     { name: 'Rocket', live: true, svg: svg('#8a9bb0',
                  '<g class="a-flame"><path d="M20,44 q4,10 8,0 q-2,4 -4,8 q-2,-4 -4,-8 Z" fill="#fbefcb" stroke="#f0a37a"/></g>' +
                  '<path d="M18,40 V22 q0,-12 6,-18 q6,6 6,18 v18 Z" fill="#e9eef5"/><circle cx="24" cy="22" r="3.5" fill="#d4e6cf"/>' +
                  '<path d="M18,30 l-5,10 h5 Z M30,30 l5,10 h-5 Z" fill="#f9d6cf" stroke="#d9766a"/>') },
    ufo:        { name: 'Zorp', live: true, svg: svg('#8a9bb0',
                  '<g class="a-float"><path d="M16,30 q0,-10 8,-10 q8,0 8,10 Z" fill="#d4e6cf"/><ellipse cx="24" cy="32" rx="16" ry="5" fill="#e9eef5"/>' +
                  '<circle class="a-light" cx="14" cy="32" r="1.4" fill="#f1c45e" stroke="none"/><circle class="a-light a-light--slow" cx="24" cy="34.5" r="1.4" fill="#e9705f" stroke="none"/><circle class="a-light" cx="34" cy="32" r="1.4" fill="#f1c45e" stroke="none"/>' +
                  '<g class="a-eyes"><circle cx="22" cy="25" r="1.1" fill="#5f8f5a" stroke="none"/><circle cx="26" cy="25" r="1.1" fill="#5f8f5a" stroke="none"/></g></g>' +
                  '<path d="M16,44 l4,-6 M32,44 l-4,-6" stroke="#c9c9c9" stroke-dasharray="2 2"/>') },
    snowman:    { name: 'Frosty', svg: svg('#9a9087',
                  '<circle cx="24" cy="40" r="10" fill="#fff"/><circle cx="24" cy="24" r="7" fill="#fff"/>' +
                  '<path d="M14,36 l-6,-5 M34,36 l6,-5" stroke="#b89a7a" stroke-width="1.6"/><path d="M19,17 h10 M20,17 v-5 h8 v5" fill="#6b6b6b" stroke="#6b6b6b"/>' +
                  '<path d="M21.5,23 l.1,.1 M26.5,23 l.1,.1" stroke="#222" stroke-width="2"/><path d="M24,25 l5,1 l-5,1 Z" fill="#f0a37a" stroke="#f0a37a"/><path d="M24,37 l.1,.1 M24,42 l.1,.1" stroke="#222" stroke-width="2"/>') },
    house:      { name: 'House', live: true, svg: svg('#b89a7a',
                  '<g class="a-float"><circle cx="33" cy="12" r="2.5" fill="#f4f4f4" stroke="#c9c9c9"/><circle cx="36" cy="7" r="1.8" fill="#f4f4f4" stroke="#c9c9c9"/></g>' +
                  '<path d="M30,16 h4 v8 h-4 Z" fill="#c98a7a" stroke="#c98a7a"/><path d="M10,30 L24,16 L38,30 Z" fill="#f3dcd2" stroke="#c98a7a"/>' +
                  '<path d="M13,30 h22 v20 h-22 Z" fill="#fff8ee"/><path d="M21,50 v-9 h6 v9" fill="#d4e6cf" stroke="#5f8f5a"/><path d="M15,34 h5 v5 h-5 Z M28,34 h5 v5 h-5 Z" fill="#e9edf8" stroke="#8a9bb0"/>') },
    star:       { name: 'Twinkle', live: true, svg: svg('#d9ac3c',
                  '<g class="a-twinkle"><path d="M24,14 l3.5,8 l8.5,.8 l-6.5,5.8 l2,8.4 l-7.5,-4.5 l-7.5,4.5 l2,-8.4 l-6.5,-5.8 l8.5,-.8 Z" fill="#fbefcb"/>' +
                  '<g class="a-eyes"><path d="M21.5,26 l.1,.1 M26.5,26 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M22,29.5 q2,1.5 4,0" stroke="#222" stroke-width="1.1"/></g>' +
                  '<path d="M24,36 v14" stroke="#c9c9c9" stroke-dasharray="2 2"/>') },
    duck:       { name: 'Duck', live: true, svg: svg('#d9ac3c',
                  '<g class="a-bob"><ellipse cx="22" cy="40" rx="12" ry="8" fill="#fbefcb"/><circle cx="28" cy="26" r="7" fill="#fbefcb"/>' +
                  '<path d="M34,26 l7,2 l-7,2 Z" fill="#f0a37a" stroke="#f0a37a"/><g class="a-eyes"><circle cx="30" cy="24" r="1.2" fill="#222" stroke="none"/></g>' +
                  '<path d="M10,38 q-3,3 1,5" stroke-width="1.8"/></g>') },
    dumpling:   { name: 'Dumpling', live: true, svg: svg('#d9b98a',
                  '<path d="M10,44 q14,-26 28,0 Z" fill="#fff8ee"/><path d="M10,44 q14,8 28,0" fill="#fff8ee"/>' +
                  '<path d="M16,32 l-1,-3 M20,27 l-1,-3 M24,25 v-3 M28,27 l1,-3 M32,32 l1,-3" stroke-width="1.2"/>' +
                  '<g class="a-eyes"><path d="M20,38 q1.5,-2 3,0 M25,38 q1.5,-2 3,0" stroke="#222" stroke-width="1.2"/></g><circle cx="18" cy="41" r="1.4" fill="#f9e1e7" stroke="none"/><circle cx="30" cy="41" r="1.4" fill="#f9e1e7" stroke="none"/>') },
    // numbers, symbols and other things that have no business growing in a field
    six:        { name: '666', live: true, svg: svg('#c0673f', '<g class="a-bob">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="30" font-weight="700" fill="#c0673f" stroke="none">666</text>' + '</g>') },
    pi:         { name: 'π',        live: true, svg: svg('#2f7f8a', '<g class="a-head">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="36" font-weight="700" fill="#2f7f8a" stroke="none">π</text>' + '</g>') },
    huh:        { name: '?',       live: true, svg: svg('#b7566b', '<g class="a-bob">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="38" font-weight="700" fill="#b7566b" stroke="none">?</text>' + '</g>') },
    infinity:   { name: '∞',      live: true, svg: svg('#7d5ba6',
                  '<g class="a-float"><path d="M24,36 C20,28 10,28 10,36 C10,44 20,44 24,36 C28,28 38,28 38,36 C38,44 28,44 24,36" stroke-width="2.6"/>' +
                  '<g class="a-eyes"><path d="M15,35 l.1,.1 M33,35 l.1,.1" stroke="#222" stroke-width="2"/></g></g><path d="M12,50 h24" stroke="#c9c9c9" stroke-width="1.2"/>') },
    gamepad:    { name: 'Gamepad',      live: true, svg: svg('#555',
                  '<g class="a-bob"><rect x="6" y="30" width="36" height="18" rx="9" fill="#eef0f3"/><path d="M15,35 v8 M11,39 h8" stroke-width="1.8"/>' +
                  '<g class="a-light"><circle cx="32" cy="37" r="1.9" fill="#b7566b" stroke="none"/><circle cx="37" cy="41" r="1.9" fill="#4f7a45" stroke="none"/></g></g>') },
    mouse:      { name: 'Mouse',     live: true, svg: svg('#555',
                  '<path d="M24,24 q0,-7 6,-9 q6,-2 6,-9" stroke="#aaa" stroke-width="1.4"/>' +
                  '<g class="a-bob"><path d="M15,50 v-16 q0,-10 9,-10 q9,0 9,10 v16 Z" fill="#eef0f3"/><path d="M24,24 v10 M15,34 h18" stroke-width="1.2"/>' +
                  '<g class="a-light"><rect x="22.5" y="27" width="3" height="4.5" rx="1.5" fill="#2f7f8a" stroke="none"/></g></g>') },
    headphones: { name: 'Headphones',      live: true, svg: svg('#555',
                  '<path d="M11,42 v-12 q0,-14 13,-14 q13,0 13,14 v12" stroke-width="2.2"/><rect x="7" y="36" width="8" height="13" rx="3" fill="#dfe6ef"/><rect x="33" y="36" width="8" height="13" rx="3" fill="#dfe6ef"/>' +
                  '<g class="a-float"><path d="M43,16 v9 M43,16 l4,-1.5 v8" stroke="#7d5ba6" stroke-width="1.4"/><circle cx="41.5" cy="25.5" r="1.6" fill="#7d5ba6" stroke="none"/><circle cx="45.5" cy="23" r="1.6" fill="#7d5ba6" stroke="none"/></g>') },
    laptop:     { name: 'Laptop',      live: true, svg: svg('#555',
                  '<rect x="10" y="22" width="28" height="20" rx="2" fill="#eef0f3"/><path d="M5,46 h38 l-3,4 h-32 Z" fill="#dfe6ef"/>' +
                  '<path d="M15,28 h8 M15,32 h12 M15,36 h5" stroke="#4f7a45" stroke-width="1.5"/><rect class="a-light" x="21.5" y="34" width="2" height="4" fill="#4f7a45" stroke="none"/>') },
    coffee:     { name: 'Coffee',      live: true, svg: svg('#8a6a4a',
                  '<path d="M14,30 h20 v12 q0,8 -10,8 q-10,0 -10,-8 Z" fill="#fff8ee"/><path d="M34,33 q7,0 7,5 q0,5 -7,5"/><path d="M12,30 h24" stroke-width="1.4"/>' +
                  '<g class="a-float"><path d="M19,25 q-2,-3 0,-6 M24,24 q-2,-3 0,-6 M29,25 q-2,-3 0,-6" stroke="#c9c9c9" stroke-width="1.4"/></g>') },
    heart:      { name: 'Heart',      live: true, svg: svg('#b7566b',
                  '<g class="a-twinkle"><path d="M24,48 C10,38 8,30 14,25 q6,-4 10,3 q4,-7 10,-3 c6,5 4,13 -10,23 Z" fill="#f9e1e7"/>' +
                  '<g class="a-eyes"><path d="M20,33 l.1,.1 M28,33 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M21.5,37 q2.5,2 5,0" stroke="#222" stroke-width="1.1"/></g>') },
    cloud:      { name: 'Cloud',      live: true, svg: svg('#9bb3c9',
                  '<g class="a-float"><path d="M12,40 q-6,0 -6,-6 q0,-6 7,-5 q1,-9 10,-9 q9,0 10,8 q7,-1 7,6 q0,6 -6,6 Z" fill="#f4f8fc"/>' +
                  '<g class="a-eyes"><path d="M19,33 l.1,.1 M27,33 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M21,36.5 q2,1.8 4,0" stroke="#222" stroke-width="1.1"/></g>' +
                  '<path d="M16,45 l-1,3 M24,45 l-1,3 M32,45 l-1,3" stroke-width="1.4"/>') },
    moon:       { name: 'Moon',       live: true, svg: svg('#d9ac3c',
                  '<g class="a-float"><path d="M28,16 A16,16 0 1 0 28,48 A22,22 0 0 1 28,16 Z" fill="#fbefcb"/><path d="M15,30 q2,-1.5 4,0" stroke="#222" stroke-width="1.1"/></g>' +
                  '<g class="a-twinkle"><path d="M39,22 l1.2,3 l3,1.2 l-3,1.2 l-1.2,3 l-1.2,-3 l-3,-1.2 l3,-1.2 Z" fill="#fbefcb"/></g>') },
    bulb:       { name: 'Idea',       live: true, svg: svg('#8a6a4a',
                  '<g class="a-light a-light--slow"><path d="M12,16 l-4,-2 M36,16 l4,-2 M24,7 v-3 M15,8 l-2,-3 M33,8 l2,-3" stroke="#d9ac3c" stroke-width="1.6"/></g>' +
                  '<path d="M14,23 a10,10 0 1 1 20,0 q0,6 -5,10 v3 h-10 v-3 q-5,-4 -5,-10 Z" fill="#fbefcb" stroke="#d9ac3c"/>' +
                  '<path d="M19,40 h10 v6 q0,3 -3,3 h-4 q-3,0 -3,-3 Z" fill="#dfe6ef"/><path d="M19,44 h10" stroke-width="1.2"/>') },
    brain:      { name: 'Brain',  live: true, svg: svg('#b7566b',
                  '<g class="a-twinkle"><path d="M24,48 q-13,2 -14,-11 q-2,-15 14,-17 q16,2 14,17 q-1,13 -14,11 Z" fill="#f9e1e7"/>' +
                  '<path d="M24,20 v28 M13,34 q5,-3 11,0 q6,3 11,0 M15,27 q4,-2 9,1 M24,41 q5,-2 9,1" stroke-width="1.2"/></g>') },
    clock:      { name: 'Clock',      live: true, svg: svg('#555',
                  '<circle cx="24" cy="30" r="15" fill="#fff"/><path d="M24,17 v2 M24,41 v2 M11,30 h2 M35,30 h2" stroke-width="1.6"/>' +
                  '<g class="a-spin"><path d="M24,30 l1,-9" stroke-width="2"/></g><path d="M24,30 h6" stroke-width="2"/><circle cx="24" cy="30" r="1.5" fill="#555"/>' +
                  '<path d="M18,45 l-2,5 M30,45 l2,5" stroke-width="1.8"/>') },
    note:       { name: 'Note',     live: true, svg: svg('#7d5ba6',
                  '<g class="a-bob"><path d="M20,45 v-24 l14,-4 v22" stroke-width="2.2"/><ellipse cx="16" cy="45" rx="4.5" ry="3.2" fill="#e9edf8"/><ellipse cx="30" cy="39" rx="4.5" ry="3.2" fill="#e9edf8"/></g>') },
    atom:       { name: 'Atom',      live: true, svg: svg('#2f7f8a',
                  '<g class="a-spin a-spin--center"><ellipse cx="24" cy="30" rx="16" ry="6"/><ellipse cx="24" cy="30" rx="16" ry="6" transform="rotate(60 24 30)"/><ellipse cx="24" cy="30" rx="16" ry="6" transform="rotate(-60 24 30)"/></g>' +
                  '<circle cx="24" cy="30" r="3" fill="#2f7f8a"/><path d="M24,36 v14" stroke="#c9c9c9" stroke-dasharray="2 2"/>') },
    wifi:       { name: 'Wi-Fi',      live: true, svg: svg('#2f7f8a',
                  '<circle cx="24" cy="46" r="2.6" fill="#2f7f8a"/><g class="a-light a-light--slow"><path d="M16,38 q8,-7 16,0 M10,31 q14,-12 28,0 M4,24 q20,-18 40,0" stroke-width="2.2"/></g>') },
    diamond:    { name: 'Diamond',      live: true, svg: svg('#2f7f8a',
                  '<g class="a-twinkle"><path d="M12,30 l6,-8 h12 l6,8 l-12,18 Z" fill="#e3f3f5"/><path d="M12,30 h24 M18,22 l6,8 l6,-8 M24,30 v18" stroke-width="1.2"/></g>') },
    fridge:     { name: 'Fridge',     live: true, svg: svg('#555',
                  '<rect x="13" y="6" width="22" height="44" rx="2" fill="#eef0f3"/><path d="M13,22 h22 M31,11 v6 M31,27 v8" stroke-width="1.6"/>' +
                  '<g class="a-eyes"><path d="M20,32 l.1,.1 M26,32 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M21,37 q2,2 4,0" stroke="#222" stroke-width="1.1"/>' +
                  '<path d="M16,12 l-3,-3 M15,16 l-4,-1" stroke="#9bb3c9" stroke-width="1.2"/>') },
    icecream:   { name: 'Ice cream',     live: true, svg: svg('#c98a7a',
                  '<path d="M16,30 l8,20 l8,-20 Z" fill="#f3dcd2"/><path d="M18,35 h12 M20,40 h8" stroke-width="1"/>' +
                  '<g class="a-bob"><circle cx="24" cy="24" r="9" fill="#f9e1e7" stroke="#e9a6b8"/><circle cx="24" cy="13" r="7" fill="#fbefcb" stroke="#f1c45e"/><path d="M29,8 l3,-4" stroke="#b7566b" stroke-width="1.8"/>' +
                  '<g class="a-eyes"><path d="M21,23 l.1,.1 M27,23 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M22,27 q2,1.5 4,0" stroke="#222" stroke-width="1.1"/></g>') },
    butt:       { name: 'Booty',      live: true, svg: svg('#e9a6b8',
                  '<g class="a-bob"><path d="M10,44 q0,-16 14,-16 q14,0 14,16 q0,6 -7,6 q-5,0 -7,-5 q-2,5 -7,5 q-7,0 -7,-6 Z" fill="#fbe3e8"/><path d="M24,33 v12" stroke-width="1.6"/>' +
                  '<circle cx="16" cy="42" r="1.7" fill="#f6b8c6" stroke="none"/><circle cx="32" cy="42" r="1.7" fill="#f6b8c6" stroke="none"/></g>') },
    book:       { name: 'Book',     live: true, svg: svg('#7d5ba6',
                  '<path d="M8,20 h14 q2,0 2,2 v28 q-2,-2 -4,-2 h-12 Z M40,20 h-14 q-2,0 -2,2 v28 q2,-2 4,-2 h12 Z" fill="#fff8ee"/>' +
                  '<path d="M12,27 h8 M12,32 h8 M12,37 h6 M28,27 h8 M28,32 h8 M28,37 h6" stroke="#c9c9c9" stroke-width="1.2"/>' +
                  '<g class="a-flap a-flap--r"><path d="M26,22 q6,-2 12,2 v24 q-6,-2 -12,0 Z" fill="#fff"/></g>') },
    accepted:   { name: 'Accepted',   live: true, svg: svg('#4f7a45',
                  '<g class="a-twinkle"><g transform="rotate(-10 24 36)"><rect x="2" y="27" width="44" height="18" rx="3" stroke-width="1.6"/>' + '<text x="24" y="41" text-anchor="middle" font-family="Caveat, cursive" font-size="15" font-weight="700" fill="#4f7a45" stroke="none">Accepted</text>' + '</g></g>') },
    yyds:       { name: 'yyds',       live: true, svg: svg('#b7566b', '<g class="a-bob">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="24" font-weight="700" fill="#b7566b" stroke="none">yyds</text>' + '</g>') },
    goat:       { name: 'GOAT',       live: true, svg: svg('#b8862b', '<g class="a-twinkle">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#b8862b" stroke="none">GOAT</text>' + '</g>') },
    lol:        { name: 'LOL',        live: true, svg: svg('#2f7f8a', '<g class="a-bob">' + '<text x="24" y="47" text-anchor="middle" font-family="Caveat, cursive" font-size="26" font-weight="700" fill="#2f7f8a" stroke="none">LOL</text>' + '</g>') },
    pig:        { name: 'Piggy',      live: true, svg: svg('#e9a6b8',
                  '<g class="a-tail"><path d="M9,34 q-5,-3 -2,-6 q3,-2 1,2" stroke-width="1.6"/></g>' +
                  '<path d="M13,27 l-2,-8 l8,3 M35,27 l2,-8 l-8,3" fill="#fbe3e8"/><ellipse cx="24" cy="36" rx="15" ry="12" fill="#fbe3e8"/>' +
                  '<g class="a-eyes"><path d="M18,32 l.1,.1 M30,32 l.1,.1" stroke="#222" stroke-width="2"/></g>' +
                  '<ellipse cx="24" cy="39" rx="5.5" ry="3.8" fill="#f6b8c6"/><path d="M22,39 l.1,.1 M26,39 l.1,.1" stroke="#b7566b" stroke-width="1.8"/>' +
                  '<path d="M17,47 v3 M22,48 v2 M26,48 v2 M31,47 v3" stroke-width="2"/>') },
    // fertilizer: not planted on its own; each lands on a random thing already in the field.
    // feed = how many growth steps it gives (negative shrinks); colour tells them apart
    poop:       { name: 'Fertilizer',        feed: 1,  svg: svg('#8a6a4a', '<path d="M9,48 q-3,-9 8,-9 q-4,-7 5,-8 q-2,-6 3,-7 q1,-4 -1,-7 q5,1 5,6 q5,0 4,6 q8,0 6,8 q9,0 6,11 Z" fill="#c9a98a"/><g class="a-eyes"><path d="M19,40 l.1,.1 M27,40 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M20.5,44 q2.5,2 5,0" stroke="#222" stroke-width="1.1"/>') },
    goldpoop:   { name: 'Golden Fertilizer', feed: 3,  svg: svg('#d9ac3c', '<path d="M9,48 q-3,-9 8,-9 q-4,-7 5,-8 q-2,-6 3,-7 q1,-4 -1,-7 q5,1 5,6 q5,0 4,6 q8,0 6,8 q9,0 6,11 Z" fill="#f3cf62"/><g class="a-eyes"><path d="M19,40 l.1,.1 M27,40 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M20.5,44 q2.5,2 5,0" stroke="#222" stroke-width="1.1"/><g class="a-twinkle"><path d="M40,16 l1,2.5 l2.5,1 l-2.5,1 l-1,2.5 l-1,-2.5 l-2.5,-1 l2.5,-1 Z" fill="#fbefcb"/></g>') },
    greenpoop:  { name: 'Toxic Fertilizer',  feed: -1, svg: svg('#5f8f5a', '<path d="M9,48 q-3,-9 8,-9 q-4,-7 5,-8 q-2,-6 3,-7 q1,-4 -1,-7 q5,1 5,6 q5,0 4,6 q8,0 6,8 q9,0 6,11 Z" fill="#a9c98a"/><g class="a-eyes"><path d="M19,40 l.1,.1 M27,40 l.1,.1" stroke="#222" stroke-width="2"/></g><path d="M20.5,44 q2.5,2 5,0" stroke="#222" stroke-width="1.1"/><g class="a-float"><path d="M14,22 q-2,-3 0,-6 M36,20 q-2,-3 0,-6" stroke="#8fb886" stroke-width="1.3"/></g>') }
  };

  // ---- where things may sit: on the background's furrow lines ----
  // x is stored relative to the 1000px tile (the background repeats every tile), so a
  // planting lands on the same furrow on any screen; y is absolute page height.
  var F = window.GARDEN_FURROWS || { w: 1000, h: 800, rows: [[400, 0, 0, 0]] };
  function furrowY(row, tx) { return row[0] + row[2] * Math.sin(2 * Math.PI * tx / F.w + row[1]) + row[3] * Math.sin(2 * Math.PI * tx / F.w * 3 + row[1] * 1.7); }
  function randomSpot() {
    var docH = Math.min(pageHeight(), 3200);
    var tx = Math.round(20 + Math.random() * (F.w - 40));
    for (var tries = 0; tries < 20; tries++) {
      var band = Math.floor(Math.random() * Math.max(1, Math.ceil(docH / F.h)));
      var row = F.rows[Math.floor(Math.random() * F.rows.length)];
      var y = band * F.h + furrowY(row, tx);
      if (y > 140 && y < docH - 20) return { x: tx, y: Math.round(y * 10) / 10 };
    }
    return { x: tx, y: 200 };
  }
  // where to draw a plot on this screen: the same tile x in whichever repeat of the
  // tile fits (stable per plot); on a screen narrower than the tile, slide it along
  // the same furrow to a visible x and recompute y from the furrow curve.
  function place(p) {
    var w = document.documentElement.clientWidth, n = Math.ceil(w / F.w);
    var start = Math.abs(p.t || 0) % Math.max(1, n);
    for (var i = 0; i < n; i++) { var x = ((start + i) % n) * F.w + p.x; if (x > 16 && x < w - 16) return { x: x, y: p.y }; }
    var band = Math.floor(p.y / F.h), yl = p.y - band * F.h, best = F.rows[0], err = 1e9;
    F.rows.forEach(function (r) { var e = Math.abs(furrowY(r, p.x) - yl); if (e < err) { err = e; best = r; } });
    var tx = 16 + ((p.x + (p.t || 0)) % Math.max(32, w - 32));
    return { x: tx, y: Math.round((band * F.h + furrowY(best, tx)) * 10) / 10 };
  }

  // ---- storage: a shared table (Supabase REST) when configured, else this browser only ----
  var B = window.GARDEN_BACKEND && window.GARDEN_BACKEND.url && window.GARDEN_BACKEND.key ? window.GARDEN_BACKEND : null;
  var KEY = 'garden.plots.v3', LIMIT = 400;
  function hdrs(extra) { var h = { apikey: B.key, Authorization: 'Bearer ' + B.key, 'Content-Type': 'application/json' }; for (var k in extra) h[k] = extra[k]; return h; }
  var cache = null;
  function loadLocal() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function saveLocal(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function load() { return cache || (cache = loadLocal()); }
  function fetchShared() {
    return fetch(B.url + '/rest/v1/plots?select=item,x,y,v,t&order=t.desc&limit=' + LIMIT, { headers: hdrs() })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (rows) { cache = rows.reverse(); return cache; });
  }
  function persist(p) {
    var list = load(); list.push(p); if (list.length > LIMIT) list.shift(); cache = list;
    if (B) return fetch(B.url + '/rest/v1/plots', { method: 'POST', headers: hdrs({ Prefer: 'return=minimal' }), body: JSON.stringify({ item: p.item, x: p.x, y: p.y, v: p.v || 0, t: p.t }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); });
    saveLocal(list); return Promise.resolve();
  }

  var layer;
  function ensureLayer() {
    if (layer) return layer;
    layer = document.getElementById('garden-plots');
    if (!layer) { layer = document.createElement('div'); layer.id = 'garden-plots'; layer.className = 'garden-plots'; document.body.insertBefore(layer, document.body.firstChild); }
    return layer;
  }
  // page height measured with the layer collapsed, so plots never stretch the page themselves
  function pageHeight() { var l = ensureLayer(); l.style.height = '0px'; var h = Math.max(document.documentElement.scrollHeight, window.innerHeight); l.style.height = h + 'px'; return h; }
  function fitLayer() { pageHeight(); var l = ensureLayer(); l.scrollTop = 0; l.scrollLeft = 0; }
  function showSpot(y) { window.scrollTo({ top: Math.max(0, y - window.innerHeight / 2), behavior: 'smooth' }); }
  var PILE = { poop: ['#8a6a4a', '#c9a98a'], goldpoop: ['#d9ac3c', '#f3cf62'], greenpoop: ['#5f8f5a', '#a9c98a'] };
  function pile(kind) { var c = PILE[kind] || PILE.poop; return '<svg class="plot__poop" viewBox="0 0 48 52" aria-hidden="true"><path d="M9,48 q-3,-9 8,-9 q-4,-7 5,-8 q-2,-6 3,-7 q1,-4 -1,-7 q5,1 5,6 q5,0 4,6 q8,0 6,8 q9,0 6,11 Z" fill="' + c[1] + '" stroke="' + c[0] + '" stroke-width="2.4" stroke-linejoin="round"/></svg>'; }
  function isFeed(p) { return !!(ITEMS[p.item] && ITEMS[p.item].feed); }
  function spotKey(p) { return Math.round(p.x) + ',' + Math.round(p.y); }
  function el(p, fresh, grow) {
    var it = ITEMS[p.item] || ITEMS.sprout;
    var art = it.variants ? it.variants[(p.v || 0) % it.variants.length] : it.svg;
    var d = document.createElement('div');
    d.className = 'plot' + (fresh ? ' plot--fresh' : '') + (it.live ? ' plot--live' : '');
    var at = place(p);
    d.style.left = at.x + 'px'; d.style.top = at.y + 'px';
    d.title = it.name;
    if (it.live) {  // each creature has its own rhythm
      var seed = (p.t || 0) % 997 / 997;
      d.style.setProperty('--pace', (0.8 + seed * 0.6).toFixed(2));
      d.style.setProperty('--phase', (-seed * 5).toFixed(2) + 's');
      if (seed > 0.5) d.classList.add('plot--flip');
    }
    d.innerHTML = art;
    if (grow) {  // grow = { level, last }: net growth steps and the last fertilizer dropped here
      var lv = Math.max(-2, Math.min(6, grow.level));
      d.classList.add('plot--fed'); d.style.setProperty('--grow', (1 + lv * 0.3).toFixed(2));
      d.title += lv < 0 ? ' (poisoned)' : ' (fertilized)';
    }
    return d;
  }
  // poop rows are not things of their own: each one sits on the spot of an existing plot and grows it a step
  function feeds() { var m = {}; load().forEach(function (p) { if (isFeed(p)) { var k = spotKey(p); m[k] = { level: ((m[k] && m[k].level) || 0) + ITEMS[p.item].feed, last: p.item }; } }); return m; }
  function render() {
    var l = ensureLayer(); l.innerHTML = ''; var f = feeds();
    load().forEach(function (p) { if (!isFeed(p)) l.appendChild(el(p, false, f[spotKey(p)] || null)); });
    fitLayer();
  }
  function plant(item) {
    if (!ITEMS[item]) return null;
    var s = randomSpot();
    var p = { item: item, x: s.x, y: s.y, t: Date.now() };
    if (ITEMS[item].variants) p.v = Math.floor(Math.random() * ITEMS[item].variants.length);
    var node = el(p, true); ensureLayer().appendChild(node);
    showSpot(place(p).y);
    p.saved = persist(p).then(function () { return true; }, function () { return false; });
    return p;
  }
  // drop fertilizer on a random thing in the field: it grows or shrinks (persisted as a row at the same spot)
  function fertilize(kind) {
    kind = kind && ITEMS[kind] && ITEMS[kind].feed ? kind : 'poop';
    var targets = load().filter(function (p) { return !isFeed(p) && ITEMS[p.item]; });
    if (!targets.length) return null;
    var target = targets[Math.floor(Math.random() * targets.length)];
    var p = { item: kind, x: target.x, y: target.y, t: Date.now() };
    p.saved = persist(p).then(function () { return true; }, function () { return false; });
    render();
    var at = place(target), node = null;
    Array.prototype.forEach.call(ensureLayer().children, function (n) { if (!node && n.classList.contains('plot--fed') && n.style.left === at.x + 'px' && n.style.top === at.y + 'px') node = n; });
    if (node) {  // the pile shows for a moment and sinks into the soil; only the growth stays
      node.classList.add('plot--fresh'); node.insertAdjacentHTML('beforeend', pile(kind));
      var pl = node.lastChild; pl.addEventListener('animationend', function () { pl.remove(); });
    }
    showSpot(at.y);
    p.target = ITEMS[target.item].name; p.level = (feeds()[spotKey(target)] || { level: 0 }).level;
    return p;
  }
  function clear() { if (B) return; cache = []; saveLocal([]); render(); }
  function refresh() { return B ? fetchShared().then(render, function () { cache = []; render(); }) : Promise.resolve(render()); }

  window.Garden = { items: ITEMS, plant: plant, fertilize: fertilize, clear: clear, refresh: refresh, shared: !!B, count: function () { return load().length; }, plots: function () { return load().slice(); }, render: render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { refresh(); }); else refresh();
  window.addEventListener('load', fitLayer);
  window.addEventListener('resize', function () { fitLayer(); render(); });
})();
