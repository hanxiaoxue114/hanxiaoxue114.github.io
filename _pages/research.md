---
layout: home
title: "Research"
permalink: /research/
author_profile: false
---

{%- assign all = "" | split: "" -%}
{%- for group in site.data.pubs -%}{%- assign all = all | concat: group.items -%}{%- endfor -%}
{%- assign all = all | sort: "year" | reverse -%}

<section class="block research-intro">
  <p class="eyebrow">Research</p>
  <h1 class="block__title">Trustworthy AI, and what it can do.</h1>
  <p class="research-intro__lede">My work has two sides. The first asks <strong>how we can trust AI</strong>: can we <a class="kw kw--leaf" href="#verifiability">verify</a> what a model says, can we <a class="kw kw--marigold" href="#interpretability">interpret</a> why it says it, and does it <a class="kw kw--lake" href="#generalizability">generalize</a> when the data shifts. The second asks <strong>what AI can do</strong> once it earns that trust, in <a class="kw kw--rose" href="#healthcare">healthcare</a>, <a class="kw kw--iris" href="#social-science">social science</a>, and the <a class="kw kw--clay" href="#science">natural sciences</a>.</p>
  <div class="research-toc">
    <div class="research-toc__group">
      <span class="research-toc__heading">How can we trust AI?</span>
      <ul>
        <li><a class="research-toc__item research-toc__item--leaf" href="#verifiability"><span>01</span>Verifiability</a></li>
        <li><a class="research-toc__item research-toc__item--marigold" href="#interpretability"><span>02</span>Interpretability</a></li>
        <li><a class="research-toc__item research-toc__item--lake" href="#generalizability"><span>03</span>Generalizability</a></li>
      </ul>
    </div>
    <div class="research-toc__group">
      <span class="research-toc__heading">What AI can do</span>
      <ul>
        <li><a class="research-toc__item research-toc__item--rose" href="#healthcare"><span>04</span>Healthcare</a></li>
        <li><a class="research-toc__item research-toc__item--iris" href="#social-science"><span>05</span>Social Science</a></li>
        <li><a class="research-toc__item research-toc__item--clay" href="#science"><span>06</span>Science</a></li>
      </ul>
    </div>
  </div>
</section>

<h2 class="research-part" id="trust"><span>Part I</span>How can we trust AI?</h2>

<section class="block theme theme--leaf" id="verifiability">
  <p class="eyebrow">01 · Verifiability</p>
  <h2 class="block__title">Can we check what the model says, instead of just trusting it?</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>Large language models are fluent even when they are wrong. Rather than asking users to take an answer on faith, I work on <strong>neurosymbolic verification</strong>: pairing LLMs with formal tools (solvers, proof assistants, executable checks) so that reasoning can be validated, and training models so that the verified behavior is what they learn.</p>
      <ul class="theme__points">
        <li><strong>Autoformalization &amp; reward modeling.</strong> Translating natural-language statements into formal logic, and judging the translation with generative reward models that go beyond a solver's yes/no verdict.</li>
        <li><strong>Post-training for reliable reasoning.</strong> On-policy context distillation that uses instruction privileges to teach a model how to reason, not just what to answer.</li>
        <li><strong>Calibrated reasoning.</strong> Making predictions over structured knowledge (temporal knowledge graphs) honest about their uncertainty, especially in the long tail.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>LLM reasoning</li><li>Autoformalization</li><li>Reward models</li><li>Post-training</li><li>Calibration</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "verifiability" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<section class="block theme theme--marigold" id="interpretability">
  <p class="eyebrow">02 · Interpretability</p>
  <h2 class="block__title">Why did the model predict this, and can a person push back?</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>In healthcare and other high-stakes settings, a prediction without a reason is hard to act on. I build models that are <strong>self-explaining by design</strong>: their predictions are expressed through causal structure or human-readable concepts, and a domain expert can inspect, question, and correct the reasoning instead of treating the model as a black box.</p>
      <ul class="theme__points">
        <li><strong>Agentic causal discovery for predictive healthcare.</strong> LLM agents, grounded in medical knowledge, uncover causal relations in clinical records so that risk predictions are interpretable and interactable.</li>
        <li><strong>Concept subspaces for graph learning.</strong> Self-explainable learning on text-attributed graphs, where predictions are explained by concepts rather than opaque embeddings.</li>
        <li><strong>Evidence-grounded event prediction.</strong> Multi-granularity temporal graphs enhanced with text, so forecasts of societal events point back to supporting evidence.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>Causal discovery</li><li>LLM agents</li><li>Self-explainable models</li><li>Healthcare</li><li>Text-attributed graphs</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "interpretability" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<section class="block theme theme--lake" id="generalizability">
  <p class="eyebrow">03 · Generalizability</p>
  <h2 class="block__title">Does it still work when the data, the domain, or the task shifts?</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>Real-world data drifts: new patients, new reservoirs, new tasks arriving over time. I study <strong>robust learning under distribution shift</strong>, mostly on graph-structured data, so that models keep working out of distribution and keep learning without forgetting.</p>
      <ul class="theme__points">
        <li><strong>Out-of-distribution generalization on graphs.</strong> Causal decoupling that separates invariant signal from spurious correlations for node classification.</li>
        <li><strong>Continual graph learning.</strong> Topology-aware coarsening that lets a model learn a stream of graph tasks without catastrophic forgetting.</li>
        <li><strong>Domain generalization in applied settings.</strong> Hierarchy-grounded domain discovery for clinical data, and domain-adaptive, cross-reservoir hydrological forecasting with invariant representations.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>OOD generalization</li><li>Continual learning</li><li>Graph neural networks</li><li>Domain generalization</li><li>Scientific forecasting</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "generalizability" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<h2 class="research-part" id="applications"><span>Part II</span>What AI can do</h2>

<section class="block theme theme--rose" id="healthcare">
  <p class="eyebrow">04 · Healthcare</p>
  <h2 class="block__title">Predictions a clinician can read, question, and act on.</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>Clinical data is rich, messy, and high-stakes. I work with physicians and health-data researchers on <strong>predictive healthcare</strong> that is interpretable enough to be trusted at the bedside and robust enough to move between hospitals and patient populations.</p>
      <ul class="theme__points">
        <li><strong>Interpretable risk prediction from EHRs.</strong> Knowledge-enhanced agentic causal discovery turns electronic health records into causal structure that clinicians can inspect and interact with.</li>
        <li><strong>Generalizing across patient populations.</strong> Hierarchy-grounded domain discovery with adaptive granularity for clinical domain generalization, and multi-aspect pretraining for mining clinical records.</li>
        <li><strong>Neural networks in first-aid robotics.</strong> Autonomous cricothyroid membrane detection and manipulation with a robot arm for emergency surgical airway management.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>Electronic health records</li><li>Causal discovery</li><li>Domain generalization</li><li>Medical robotics</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "healthcare" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<section class="block theme theme--iris" id="social-science">
  <p class="eyebrow">05 · Social Science</p>
  <h2 class="block__title">Forecasting how societies and economies move.</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>Social and economic systems leave traces in text, relations, and time series that change meaning as the world changes. I build <strong>temporal graph models</strong> that forecast societal and economic events while adapting to shifting signals.</p>
      <ul class="theme__points">
        <li><strong>Societal event prediction.</strong> Text-enhanced multi-granularity temporal graphs that forecast protests and other societal events and point to supporting evidence.</li>
        <li><strong>Economic forecasting with dynamic feature spaces.</strong> Inflation forecasting when the set of informative indicators keeps changing over time.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>Event prediction</li><li>Temporal graphs</li><li>Economic forecasting</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "social" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<section class="block theme theme--clay" id="science">
  <p class="eyebrow">06 · Science</p>
  <h2 class="block__title">Models for physical systems that are spatial, temporal, and relational at once.</h2>
  <div class="theme__body">
    <div class="theme__text">
      <p>Physical systems such as river basins and porous rock are governed by structure: locations, connections, and dynamics. Working with earth and materials scientists, I design <strong>graph- and transformer-based models</strong> that respect that structure and transfer across sites and regimes.</p>
      <ul class="theme__points">
        <li><strong>Multi-reservoir inflow forecasting.</strong> Adaptive spatiotemporal graphs and transformers (AGFormer, AdaTrip) that learn how reservoirs in a basin influence one another.</li>
        <li><strong>Transfer across hydrological regimes.</strong> Domain-conditioned modulation and invariant-basis decomposition so inflow models work on reservoirs they were not trained on.</li>
        <li><strong>Materials &amp; porous media.</strong> A computationally efficient hybrid CNN–GNN architecture for predicting properties of porous media.</li>
      </ul>
    </div>
    <ul class="theme__tags">
      <li>Hydrology</li><li>Spatiotemporal graphs</li><li>Transfer learning</li><li>Materials</li>
    </ul>
  </div>
  <h3 class="theme__pubs-title">Papers</h3>
  <div class="papers">
    {%- for pub in all %}{% if pub.theme contains "science" %}{% include pub-card.html pub=pub %}{% endif %}{% endfor %}
  </div>
</section>

<p class="more"><a href="/publications/">View all publications →</a></p>
