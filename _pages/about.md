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
    <p class="hero__tagline">PhD at Stevens Institute of Technology, advised by Prof. <a href="https://yue-ning.github.io/">Yue Ning</a>. I build robust and trustworthy machine learning models that adapt to diverse real-world scenarios.</p>
    <div class="hero__actions">
      <a class="btn-pill btn-pill--solid" href="#research">Explore research ↗</a>
      <a class="btn-pill" href="/publications/">All publications →</a>
    </div>
    <ul class="tags">
      <li>Foundation Models</li>
      <li>LLM Post-Training &amp; Agents</li>
      <li>Reliable &amp; Verifiable AI</li>
      <li>Graph Learning</li>
    </ul>
    <ul class="hero__links">
      <li><i class="fas fa-map-marker-alt" aria-hidden="true"></i> Hoboken, New Jersey</li>
      <li><a href="https://github.com/hanxiaoxue114"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a></li>
    </ul>
  </div>
  <div class="hero__photo">
    <div class="framed-portrait">
      <img src="/images/sandy-grad.jpg" alt="Sandy X. Han">
    </div>
  </div>
</section>

<section class="block" id="research">
  <p class="eyebrow">What I work on</p>
  <h2 class="block__title">Making machine learning reliable in the real world.</h2>
  <div class="threads">
    <div class="thread">
      <span class="thread__num">01</span>
      <h3>LLM Reasoning &amp; Verification</h3>
      <p>Neurosymbolic approaches that check and guide LLM reasoning, so its answers can be verified rather than just trusted.</p>
    </div>
    <div class="thread">
      <span class="thread__num">02</span>
      <h3>Robust &amp; Continual Graph Learning</h3>
      <p>Out-of-distribution generalization under distribution shifts, and continual learning on evolving graph-structured data.</p>
    </div>
    <div class="thread">
      <span class="thread__num">03</span>
      <h3>AI for Healthcare &amp; Science</h3>
      <p>Interpretable predictive healthcare with agentic causal discovery, clinical records mining, and scientific forecasting.</p>
    </div>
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
      <li><strong>Stevens Institute of Technology</strong><br>Ph.D. in Computer Science, 2021 – 2026</li>
      <li><strong>Virginia Tech</strong><br>M.S. in Mechanical Engineering (Robotics), 2018 – 2020</li>
      <li><strong>University of Arizona</strong><br>B.S. in Mechanical Engineering, Minor in Mathematics, 2014 – 2018</li>
    </ul>
  </div>
</section>
