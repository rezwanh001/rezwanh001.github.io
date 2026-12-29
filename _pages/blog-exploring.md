---
layout: page
hero: true
permalink: /blog/exploring/
title: exploring
description: "A visual log — photos and videos from places I have visited, gathered by spot."
nav: true
nav_order: 9
---

{% capture art %}{% include fan.liquid kind='wide' images='/assets/img/exploring/burlington/bu26-tree-and-lights.jpg|/assets/img/exploring/niagara/nf26-red-boat-closer.jpg|/assets/img/exploring/carling/ca26-morning-road.jpg' %}{% endcapture %}
{% include page_hero.liquid title='Exploring' eyebrow='Photo log' icon='fa-solid fa-compass' lead='Photos and short videos from places I have visited, by place and time. Pick a trip below, then tap any picture to open it.' art=art back='/blog/' back_label='All blogs' %}

<!-- ═══════════════════════════ Exploring ═══════════════════════════ -->
<section id="exploring" class="blog-section">
  {% assign trips = site.data.trips | sort: "latest" | reverse %}
  {% include trip_index.liquid trips=trips %}
  <div class="exp-gallery">
    {% for trip in trips %}{% include trip.liquid trip=trip %}{% endfor %}
  </div>
</section>

{% include blog_styles.liquid %}
{% include media_lightbox.liquid %}
<script defer src="{{ '/assets/js/trip-films.js' | relative_url | bust_file_cache }}"></script>
