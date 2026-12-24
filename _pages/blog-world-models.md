---
layout: page
permalink: /blog/world-models/
title: world models
description: "Notes and deep-dives on world models — learned simulators, predictive representations, and visual cognition for embodied agents."
nav: false
---

<div class="blog-backlink"><a href="{{ '/blog/' | relative_url }}">&larr; All blogs</a></div>

<!-- ═══════════════════════════ World Models ═══════════════════════════ -->
<section id="world-models" class="blog-section">
  <h2 class="blog-section-title"><i class="fa-solid fa-globe"></i> World Models</h2>
  <p class="blog-section-sub">
    Notes and deep-dives on world models — learned simulators, predictive representations, and visual cognition for embodied agents.
  </p>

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
    <a class="lp-video" href="https://www.youtube.com/watch?v=J0L_Or-IYgE" target="_blank" rel="noopener" data-video="J0L_Or-IYgE">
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
