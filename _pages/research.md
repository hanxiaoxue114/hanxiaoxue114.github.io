---
layout: home
title: "Research"
permalink: /research/
author_profile: false
---

{%- assign all = "" | split: "" -%}
{%- for group in site.data.pubs -%}{%- assign all = all | concat: group.items -%}{%- endfor -%}

<section class="block research-intro">
  <p class="eyebrow">Research</p>
  <h1 class="block__title">Trustworthy AI: verifiable, interpretable, generalizable.</h1>
  <p class="research-intro__lede">My work asks what it takes for a learned model to be trusted in the real world. I organize it around three questions, each with its own line of papers below: can we <a class="kw kw--leaf" href="#verifiability">verify</a> what a model says, can we <a class="kw kw--marigold" href="#interpretability">interpret</a> why it says it, and does it <a class="kw kw--lake" href="#generalizability">generalize</a> when the data shifts. These threads run through LLM reasoning, graph learning, healthcare, and scientific forecasting.</p>
  <ul class="research-toc">
    <li><a class="research-toc__item research-toc__item--leaf" href="#verifiability"><span>01</span>Verifiability</a></li>
    <li><a class="research-toc__item research-toc__item--marigold" href="#interpretability"><span>02</span>Interpretability</a></li>
    <li><a class="research-toc__item research-toc__item--lake" href="#generalizability"><span>03</span>Generalizability</a></li>
  </ul>
</section>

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
    {%- assign items = all | where: "theme", "verifiability" | sort: "year" | reverse -%}
    {%- for pub in items %}{% include pub-card.html pub=pub %}{% endfor %}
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
    {%- assign items = all | where: "theme", "interpretability" | sort: "year" | reverse -%}
    {%- for pub in items %}{% include pub-card.html pub=pub %}{% endfor %}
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
    {%- assign items = all | where: "theme", "generalizability" | sort: "year" | reverse -%}
    {%- for pub in items %}{% include pub-card.html pub=pub %}{% endfor %}
  </div>
</section>

<p class="more"><a href="/publications/">View all publications →</a></p>
