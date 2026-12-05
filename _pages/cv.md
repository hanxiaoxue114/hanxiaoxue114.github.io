---
layout: home
title: "Publications"
permalink: /publications/
author_profile: false
redirect_from:
  - /resume
---

<section class="block">
  <p class="eyebrow">Selected work</p>
  <h1 class="block__title">Publications</h1>
  <p class="pub-scholar">See the full publication list on <a href="{{ site.author.googlescholar }}"><i class="fas fa-graduation-cap" aria-hidden="true"></i> Google Scholar</a>.</p>
  {% for group in site.data.pubs %}
  <h2 class="pub-section">{{ group.section }}</h2>
  <div class="papers">
    {% for pub in group.items %}{% include pub-card.html pub=pub %}{% endfor %}
  </div>
  {% endfor %}
</section>
