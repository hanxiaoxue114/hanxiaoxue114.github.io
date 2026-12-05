---
layout: home
title: "Plant something"
permalink: /plant/
author_profile: false
hide_footer: true   # nothing but the field down there
---

<details class="plant-call">
  <summary aria-label="Plant something at my page">
    <!-- handwritten invitation + hand-drawn arrow pointing down at the field -->
    <svg class="plant-call__art" viewBox="0 0 300 110" width="300" height="110" aria-hidden="true">
      <text class="plant-call__label" x="12" y="40">Plant something at my page</text>
      <!-- hand-drawn shovel stuck in the field: D handle, shaft, blade half in the soil -->
      <g class="plant-call__shovel"><g transform="translate(5,18) scale(.8)">
        <path d="M262,22 q-9,0 -9,8 q0,8 9,8 q9,0 9,-8 q0,-8 -9,-8 Z M258,30 h8" fill="#fff"/>
        <path d="M262,38 L261,70" stroke-width="2.2"/>
        <path d="M252,70 q10,-4 20,0 L271,88 q-9,10 -18,0 Z" fill="#dfe6ef"/>
        <path d="M262,70 v12" stroke-width="1"/>
        <path d="M238,90 q12,-4 20,-2 M276,88 q10,-2 18,2" stroke="#c9c9c9"/>
      </g></g>
    </svg>
  </summary>
  <div class="plant-panel">
    <div class="plant-grid" id="plant-grid"></div>
    <p class="plant-note" id="plant-status" aria-live="polite"></p>
  </div>
</details>

<div class="garden-field" aria-hidden="true"></div>
<div class="plant-toast" id="plant-toast" aria-hidden="true"></div>

<script>
(function () {
  function ready(fn) { if (window.Garden) fn(); else setTimeout(function () { ready(fn); }, 30); }
  ready(function () {
    var grid = document.getElementById('plant-grid'), note = document.getElementById('plant-status'), toast = document.getElementById('plant-toast'), hideT;
    /* the page scrolls to the thing that grew, so the message also floats at the bottom of the screen for a bit */
    function say(msg) {
      note.textContent = msg; toast.textContent = msg; toast.classList.add('plant-toast--show');
      clearTimeout(hideT); hideT = setTimeout(function () { toast.classList.remove('plant-toast--show'); }, 3800);
    }
    Object.keys(Garden.items).forEach(function (key) {
      var it = Garden.items[key];
      var b = document.createElement('button'); b.type = 'button'; b.className = 'plant-btn'; b.dataset.plant = key;
      b.innerHTML = (it.svg || it.variants[0]) + '<span>' + it.name + '</span>';
      b.addEventListener('click', function () {
        if (it.feed) {
          var f = Garden.fertilize(key);
          if (!f) { say('nothing down there to fertilize yet. plant something first?'); return; }
          var who = f.target.toLowerCase();
          say(it.feed < 0 ? 'ew. a ' + who + ' got the toxic stuff and shrank' + (f.level < -1 ? ' some more' : '')
                           : it.feed > 1 ? 'oooh. a ' + who + ' got the golden fertilizer and shot up'
                           : 'plop. a ' + who + ' got fertilized and grew' + (f.level > 1 ? ' again' : ''));
          f.saved.then(function (ok) { if (!ok) say('hmm, the fertilizer did not stick. try again?'); });
          return;
        }
        var p = Garden.plant(key);
        say('a ' + it.name.toLowerCase() + ' just sprouted somewhere down there');
        p.saved.then(function (ok) { if (!ok) say('hmm, that ' + it.name.toLowerCase() + ' did not take root. try again?'); });
      });
      grid.appendChild(b);
    });
    /* the field on this page reaches down to the lowest thing anyone has planted (other pages may be shorter) */
    function stretchField() {
      var field = document.querySelector('.garden-field'), low = 0;
      Garden.plots().forEach(function (p) { if (p.y > low) low = p.y; });
      var top = field.getBoundingClientRect().top + window.scrollY;
      field.style.minHeight = Math.max(window.innerHeight * 1.5, low + 160 - top) + 'px';
      Garden.render();
    }
    Garden.refresh().then(stretchField);
  });
})();
</script>
