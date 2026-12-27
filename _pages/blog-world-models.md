---
layout: page
hero: true
permalink: /blog/world-models/
title: world models
description: "Notes and deep-dives on world models — learned simulators, predictive representations, and visual cognition for embodied agents."
nav: false
---

{% capture extra %}
<div class="hero-links">
  <a class="hero-link" style="--brand: #b509ac; --brand-2: #6c5ce7" href="#world-models"><span class="hero-link-icon"><i class="fa-solid fa-globe"></i></span>The series</a>
  <a class="hero-link" style="--brand: #3d2bb0; --brand-2: #8a35c9" href="#learning-path"><span class="hero-link-icon"><i class="fa-solid fa-graduation-cap"></i></span>Learning path</a>
</div>
{% endcapture %}
{% capture art %}
<svg class="rollout" viewBox="0 0 440 226" role="img" aria-label="A camera frame with a ball, followed by three imagined frames in which the ball moves on and gets less certain">
  <defs><filter id="ro-blur1"><feGaussianBlur stdDeviation="0.8"/></filter><filter id="ro-blur2"><feGaussianBlur stdDeviation="2"/></filter><filter id="ro-blur3"><feGaussianBlur stdDeviation="3.6"/></filter></defs>
  <g><rect class="ro-frame" x="14" y="96" width="118" height="96" rx="12"/><path class="ro-ground" d="M16 172h114v8a10 10 0 0 1-10 10h-94a10 10 0 0 1-10-10z"/><circle cx="44" cy="150" r="13" fill="#f0883e" opacity="1"/></g>
  <g class="ro-step" style="--k: 1"><rect class="ro-frame ro-dream" x="112" y="72" width="118" height="96" rx="12"/><path class="ro-ground" d="M114 148h114v8a10 10 0 0 1-10 10h-94a10 10 0 0 1-10-10z"/><circle cx="150" cy="104" r="13" fill="#f0883e" opacity="0.85" filter="url(#ro-blur1)"/></g>
  <g class="ro-step" style="--k: 2"><rect class="ro-frame ro-dream" x="210" y="48" width="118" height="96" rx="12"/><path class="ro-ground" d="M212 124h114v8a10 10 0 0 1-10 10h-94a10 10 0 0 1-10-10z"/><circle cx="262" cy="78" r="13" fill="#f0883e" opacity="0.65" filter="url(#ro-blur2)"/></g>
  <g class="ro-step" style="--k: 3"><rect class="ro-frame ro-dream" x="308" y="24" width="118" height="96" rx="12"/><path class="ro-ground" d="M310 100h114v8a10 10 0 0 1-10 10h-94a10 10 0 0 1-10-10z"/><circle cx="376" cy="84" r="13" fill="#f0883e" opacity="0.48" filter="url(#ro-blur3)"/></g>
  <text class="ro-label" x="14" y="214">What it sees</text>
  <text class="ro-label" x="426" y="166" text-anchor="end">What it imagines</text>
</svg>
{% endcapture %}
{% include page_hero.liquid title='World Models' eyebrow='Series and learning path' icon='fa-solid fa-globe' lead='An agent that can imagine the next moment can plan before it acts. These notes build that idea from scratch: learned simulators, predictive representations, and visual cognition for robots.' extra=extra art=art back='/blog/' back_label='All blogs' %}

<!-- ═══════════════════════════ World Models ═══════════════════════════ -->
<section id="world-models" class="blog-section">
  <h2 class="blog-section-title"><i class="fa-solid fa-globe"></i> The Series</h2>

  {% assign wm_all = site.posts | where_exp: "post", "post.tags contains 'world-models'" | sort: "date" %}
  {% assign wm_parts = wm_all | where_exp: "post", "post.wm_resource != true" %}
  {% assign wm_resources = wm_all | where_exp: "post", "post.wm_resource == true" %}
  {% if wm_parts.size > 0 %}
  <div class="wm-series">
    {% for post in wm_parts %}
    <a class="wm-entry" href="{{ post.url | relative_url }}">
      <span class="wm-num">{{ forloop.index0 | prepend: "0" | slice: -2, 2 }}</span>
      <span class="wm-text">
        <span class="wm-entry-title">{{ post.title }}</span>
        {% if post.description %}<span class="wm-entry-desc">{{ post.description }}</span>{% endif %}
        <span class="wm-entry-meta">{{ post.date | date: "%b %-d, %Y" }}</span>
      </span>
      <i class="fa-solid fa-arrow-right wm-arrow"></i>
    </a>
    {% endfor %}
  </div>
  {% else %}
  <div class="blog-placeholder">
    <i class="fa-solid fa-pen-nib"></i>
    <span>Content in progress — writing coming soon.</span>
  </div>
  {% endif %}

  {% if wm_resources.size > 0 %}
  <h3 class="wm-subhead"><i class="fa-solid fa-book-open"></i> Reading &amp; resources</h3>
  <div class="wm-series wm-resources">
    {% for post in wm_resources %}
    <a class="wm-entry" href="{{ post.url | relative_url }}">
      <span class="wm-num wm-num-icon"><i class="fa-solid fa-book"></i></span>
      <span class="wm-text">
        <span class="wm-entry-title">{{ post.title }}</span>
        {% if post.description %}<span class="wm-entry-desc">{{ post.description }}</span>{% endif %}
        <span class="wm-entry-meta">{{ post.date | date: "%b %-d, %Y" }}</span>
      </span>
      <i class="fa-solid fa-arrow-right wm-arrow"></i>
    </a>
    {% endfor %}
  </div>
  {% endif %}
</section>

<!-- ═══════════════════════════ Learning path ═══════════════════════════ -->
{% assign path = site.data.brainprism %}
{% assign path_parts = site.learning | sort: "part" %}
<section id="learning-path" class="blog-section">
  <h2 class="blog-section-title"><i class="fa-solid fa-graduation-cap"></i> The Brain Prism Learning Path</h2>
  <p class="blog-section-sub">
    The background behind the articles above, from linear algebra to world models, robots and multi-agent systems. Each of the {{ path_parts.size }} parts has a short introduction in English and Bangla, a figure you can play with, and its videos arranged by topic. There are {{ path.total }} videos, most of them about a minute long.
  </p>

  <div class="lp-actions">
    <button type="button" class="lp-btn" onclick="openSearchModal('video')"><i class="fa-solid fa-magnifying-glass"></i> Search all {{ path.total }} videos</button>
    <a class="lp-btn" href="{{ path.channel }}" target="_blank" rel="noopener"><i class="fa-brands fa-youtube"></i> The Brain Prism on YouTube</a>
  </div>

  <div class="lp-grid">
    {% for p in path_parts %}
    {% assign info = path.parts | where: "code", p.part | first %}
    <a class="lp-card" href="{{ p.url | relative_url }}">
      <i class="fa-solid fa-{{ p.icon }}"></i>
      <strong>{{ p.title }}</strong>
      <span>{{ p.description }}</span>
      <small>{{ info.count }} videos</small>
    </a>
    {% endfor %}
  </div>

  <h3 class="wm-subhead"><i class="fa-solid fa-scale-balanced"></i> Checking a big claim</h3>
  <div class="lp-feature">
    <a class="lp-video" href="https://www.youtube.com/watch?v=J0L_Or-IYgE" target="_blank" rel="noopener" data-video="J0L_Or-IYgE" aria-label="Play the introduction video">
      <span class="lp-thumb">
        <img src="https://i.ytimg.com/vi/J0L_Or-IYgE/hqdefault.jpg" alt="" width="480" height="360" loading="lazy">
        <i class="fa-solid fa-play"></i>
      </span>
    </a>
    <div>
      <h4>He says he “solved” JEPA. Is it true?</h4>
      <p>A claim to have solved JEPA drew 11 million views. This video goes through what was claimed and what evidence was given, and ends with the verdict: unverified.</p>
      <a href="https://www.youtube.com/playlist?list=PLAzjbFNTGZW8" target="_blank" rel="noopener">More in the “Extraordinary Claims” playlist</a>
    </div>
  </div>
</section>

{% include blog_styles.liquid %}
{% include learning_styles.liquid %}
<script defer src="{{ '/assets/js/learning-videos.js' | relative_url | bust_file_cache }}"></script>
