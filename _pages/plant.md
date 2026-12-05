---
layout: home
title: "Plant something"
permalink: /plant/
author_profile: false
---

<section class="garden-panel">
  <p class="eyebrow eyebrow--plant">Not a serious page</p>
  <h1 class="garden-panel__title">Plant something.</h1>
  <p class="garden-panel__lede" id="plant-lede">The field starts empty. Pick anything below and it will sprout at a random spot on one of the furrows, and keep growing in the background of every page of this site.</p>
  <div class="plant-grid" id="plant-grid"></div>
  <p class="garden-panel__status"><span id="plant-status">Nothing planted yet.</span> <button type="button" class="garden-panel__clear" id="plant-clear">Dig everything up</button></p>
</section>

<div class="garden-field" aria-hidden="true"></div>

<script>
(function () {
  function ready(fn) { if (window.Garden) fn(); else setTimeout(function () { ready(fn); }, 30); }
  ready(function () {
    var grid = document.getElementById('plant-grid'), status = document.getElementById('plant-status');
    var who = Garden.shared ? ', planted by visitors like you' : '';
    if (Garden.shared) { document.getElementById('plant-clear').remove(); document.getElementById('plant-lede').textContent += ' Everyone who visits sees the same garden.'; }
    else document.getElementById('plant-lede').textContent += ' (On this device, in this browser.)';
    function count() { var n = Garden.count(); status.textContent = n ? (n + (n === 1 ? ' thing is' : ' things are') + ' growing in this garden' + who + '.') : 'Nothing planted yet.'; }
    Object.keys(Garden.items).forEach(function (key) {
      var it = Garden.items[key];
      var b = document.createElement('button'); b.type = 'button'; b.className = 'plant-btn'; b.dataset.plant = key;
      b.innerHTML = (it.svg || it.variants[0]) + '<span>' + it.name + '</span>';
      b.addEventListener('click', function () {
        var p = Garden.plant(key);
        status.textContent = 'A ' + it.name.toLowerCase() + ' just sprouted somewhere in the field (' + Garden.count() + ' growing).';
        p.saved.then(function (ok) { if (!ok) status.textContent = 'Hmm, the garden did not save that ' + it.name.toLowerCase() + '. It is only on your screen for now.'; });
      });
      grid.appendChild(b);
    });
    var clearBtn = document.getElementById('plant-clear');
    if (clearBtn) clearBtn.addEventListener('click', function () { Garden.clear(); count(); });
    count(); Garden.refresh().then(count);
  });
})();
</script>
