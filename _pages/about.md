---
permalink: /
title: "Sandy X. Han"
layout: home
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="hero">
  <div class="hero__text">
    <p class="eyebrow">Hi, I'm</p>
    <h1 class="hero__name">Sandy X. Han <span class="hero__cn">韩晓雪</span></h1>
    <p class="hero__tagline">Scientist @ Amazon Web Services<br>I study how we <a class="kw kw--clay" href="/research/#applications">use</a> and <a class="kw kw--leaf" href="/research/#trust">trust</a> AI.</p>
    <div class="hero__actions">
      <a class="btn-pill btn-pill--solid" href="/research/">Explore research ↗</a>
      <a class="btn-pill" href="/publications/">All publications →</a>
    </div>
    <ul class="tags">
      <li>Foundation Models</li>
      <li>LLM Post-Training &amp; Agents</li>
      <li>Reliable &amp; Verifiable AI</li>
      <li>Graph Learning</li>
    </ul>
  </div>
  <div class="hero__photo">
    <div class="framed-portrait">
      <img src="/images/sandy-grad.jpg" alt="Sandy X. Han">
    </div>
    <details class="findme">
      <summary aria-label="How to find me">
        <!-- label curved along the right side of the portrait frame, same thin ink as the vines -->
        <svg class="findme__curve" viewBox="0 0 360 370" width="360" height="370" overflow="visible" aria-hidden="true">
          <defs>
            <path id="findme-arc" d="M241.0,35.9 A150,182 0 0 1 241.0,334.1"/>
          </defs>
          <path class="findme__hit" d="M241.0,35.9 A150,182 0 0 1 241.0,334.1"/>
          <text class="findme__label"><textPath href="#findme-arc" startOffset="22%">How to find me</textPath></text>
          <path class="findme__arrow" d="M288.6,267.6 Q285.5,278.5 279.4,286.8 Q273.5,296.5 268.2,304.4 Q262.5,313.2 255.4,320.3 M264.0,317.6 L255.4,320.3 L257.3,311.5"/>
        </svg>
      </summary>
      <ul class="findme__list">
        <li><a href="mailto:{{ site.author.email }}" title="Email" aria-label="Email"><i class="fas fa-envelope" aria-hidden="true"></i></a></li>
        <li><a href="{{ site.author.googlescholar }}" title="Google Scholar" aria-label="Google Scholar"><i class="fas fa-graduation-cap" aria-hidden="true"></i></a></li>
        <li><a href="https://github.com/{{ site.author.github }}" title="GitHub" aria-label="GitHub"><i class="fab fa-github" aria-hidden="true"></i></a></li>
      </ul>
    </details>
  </div>
</section>

<section class="block" id="research">
  <p class="eyebrow">What I work on</p>
  <h2 class="block__title">How can we trust AI?</h2>
  <div class="threads">
    <a class="thread thread--leaf" href="/research/#verifiability">
      <span class="thread__num">01</span>
      <h3>Verifiability</h3>
      <p class="thread__q">Can we check what the model says, instead of just trusting it?</p>
      <p>Neurosymbolic verification of LLM reasoning: autoformalization with generative reward models, instruction-privileged post-training, and calibrated reasoning.</p>
      <span class="thread__more">Read more →</span>
    </a>
    <a class="thread thread--marigold" href="/research/#interpretability">
      <span class="thread__num">02</span>
      <h3>Interpretability</h3>
      <p class="thread__q">Why did the model predict this, and can a person push back?</p>
      <p>Self-explaining models built on causal discovery and concept subspaces, so predictions in healthcare and event forecasting come with evidence.</p>
      <span class="thread__more">Read more →</span>
    </a>
    <a class="thread thread--lake" href="/research/#generalizability">
      <span class="thread__num">03</span>
      <h3>Generalizability</h3>
      <p class="thread__q">Does it still work when the data, the domain, or the task shifts?</p>
      <p>Out-of-distribution and continual learning on graphs, domain generalization in clinical data, and cross-domain scientific forecasting.</p>
      <span class="thread__more">Read more →</span>
    </a>
  </div>

  <h2 class="block__title block__title--second">What AI can do</h2>
  <div class="threads">
    <a class="thread thread--rose" href="/research/#healthcare">
      <span class="thread__num">04</span>
      <h3>Healthcare</h3>
      <p class="thread__q">Predictions a clinician can read, question, and act on.</p>
      <p>Interpretable risk prediction from electronic health records, domain generalization across patient populations, and neural-network-guided first-aid robotics.</p>
      <span class="thread__more">Read more →</span>
    </a>
    <a class="thread thread--iris" href="/research/#social-science">
      <span class="thread__num">05</span>
      <h3>Social Science</h3>
      <p class="thread__q">Forecasting how societies and economies move.</p>
      <p>Societal event prediction with text-enhanced temporal graphs, and inflation forecasting when the set of useful indicators keeps changing.</p>
      <span class="thread__more">Read more →</span>
    </a>
    <a class="thread thread--clay" href="/research/#science">
      <span class="thread__num">06</span>
      <h3>Science</h3>
      <p class="thread__q">Models for physical systems that are spatial, temporal, and relational at once.</p>
      <p>Multi-reservoir inflow forecasting with adaptive spatiotemporal graphs, transfer across hydrological regimes, and hybrid CNN–GNN models for porous media.</p>
      <span class="thread__more">Read more →</span>
    </a>
  </div>
</section>

<section class="block">
  <p class="eyebrow">Selected work</p>
  <h2 class="block__title">Research in focus</h2>
  <div class="papers">
    {% for group in site.data.pubs %}{% for pub in group.items %}{% if pub.title contains "No Black Boxes" or pub.title contains "DeCaf" or pub.title contains "Topology-aware" or pub.title contains "Text-enhanced" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}{% endfor %}
  </div>
  <p class="more"><a href="/publications/">View all publications →</a></p>
</section>

<section class="block">
  <p class="eyebrow">Along the way</p>
  <h2 class="block__title">News &amp; Updates</h2>
  <ul class="news">
    <li><span class="news__date">2026.05</span>Received the Excellence in Graduate Research Award from the Computer Science Department of Stevens.</li>
    <li><span class="news__date">2026.04</span>Passed my PhD Defense. Officially Dr. Han!</li>
    <li><span class="news__date">2025.10</span>Joined Amazon Web Services as an Applied Scientist Intern.</li>
    <li><span class="news__date">2025.05</span>Paper on agentic causal discovery for healthcare accepted by EMNLP 2025 Findings.</li>
    <li><span class="news__date">2025.05</span>Joined Meta FAIR lab as a summer ML intern.</li>
    <li><span class="news__date">2025.05</span>Received the Stevens Excellence Doctoral Fellowship!</li>
  </ul>
  <details class="news__more">
    <summary>Show all updates</summary>
    <ul class="news">
      <li><span class="news__date">2025.01</span>Paper on graph OOD generalization accepted by AISTATS 2025.</li>
      <li><span class="news__date">2024.11</span>Received the NeurIPS 2024 Scholar Award.</li>
      <li><span class="news__date">2024.11</span>Paper on EHR prediction accepted by IEEE BigData 2024 Workshop on Big Data and AI for Healthcare.</li>
      <li><span class="news__date">2024.09</span>Paper on Continual Graph Learning accepted by NeurIPS 2024.</li>
      <li><span class="news__date">2024.04</span>Passed my Defense Proposal. Officially a PhD candidate!</li>
      <li><span class="news__date">2022.10</span>Received the ICDM 2022 Student Travel Award.</li>
      <li><span class="news__date">2022.08</span>Paper on social event prediction accepted by ICDM 2022.</li>
      <li><span class="news__date">2022.08</span>Passed my oral qualification exam.</li>
    </ul>
  </details>
</section>

<section class="block block--split">
  <div>
    <p class="eyebrow">Industry</p>
    <h2 class="block__title">Experience</h2>
    <div class="exp">
      <img src="/images/aws-logo.svg" alt="AWS">
      <div><strong>Amazon Web Services</strong> · Scientist, June 2026 – present<br><em>Automated Reasoning &amp; Code Verification, Neurosymbolic AI</em></div>
    </div>
    <div class="exp">
      <img src="/images/aws-logo.svg" alt="AWS">
      <div><strong>Amazon Web Services</strong> · Applied Scientist Intern, Fall 2025<br><em>Neurosymbolic Verification for Reliable LLM Reasoning</em></div>
    </div>
    <div class="exp">
      <img src="/images/meta-logo.svg" alt="Meta">
      <div><strong>Meta AI (FAIR)</strong> · ML Engineer Intern, Summer 2025<br><em>Pruning-aware Training for CNNs and Vision Transformers</em></div>
    </div>
  </div>
  <div>
    <p class="eyebrow">Background</p>
    <h2 class="block__title">Education</h2>
    <ul class="edu">
      <li><strong>Stevens Institute of Technology</strong><br>Ph.D. in Computer Science<br><span class="edu__years">2021 – 2026</span></li>
      <li><strong>Virginia Tech</strong><br>M.S. in Mechanical Engineering (Robotics)<br><span class="edu__years">2018 – 2020</span></li>
      <li><strong>University of Arizona</strong><br>B.S. in Mechanical Engineering<br>Minor in Mathematics<br><span class="edu__years">2014 – 2018</span></li>
    </ul>
  </div>
</section>
