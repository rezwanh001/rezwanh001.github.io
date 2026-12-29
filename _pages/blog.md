---
layout: page
hero: true
permalink: /blog/
title: blogs
description: The threads I return to — a daily reading collection, deep-dives on the ideas I work on, and a visual log of places I have explored.
nav: true
nav_order: 2
---

{% assign wm_posts = site.posts | where_exp: "post", "post.tags contains 'world-models'" %}
{% assign amal_pages = site.static_files | where_exp: "f", "f.path contains '/assets/img/daily-amal/'" %}
{% assign exp_media = site.static_files | where_exp: "f", "f.path contains '/assets/img/exploring/'" %}

{% assign own_posts = site.posts | where_exp: "post", "post.external_source == nil" %}
{% assign newest = own_posts | first %}
{% capture extra %}
<div class="phero-stats">
  <span><strong>{{ own_posts | size }}</strong> articles</span>
  <span><strong>{{ site.learning | size }}</strong> lessons</span>
  <span><strong>{{ site.data.brainprism.total }}</strong> short videos</span>
</div>
{% endcapture %}
{% capture art %}
<a class="phero-panel phero-newest" href="{{ newest.url | relative_url }}">
  <span class="phero-panel-title">Newest article</span>
  <span class="shelf-title">{{ newest.title }}</span>
  <span class="shelf-desc">{{ newest.description | truncatewords: 26 }}</span>
  <span class="shelf-meta">Read it <i class="fa-solid fa-arrow-right"></i></span>
</a>
{% endcapture %}
{% include page_hero.liquid title='Blogs' eyebrow='Writing and notes' icon='fa-solid fa-pen-nib' lead='World models explained from the ground up, a learning path with videos, a daily reading collection, and photos from places I have visited.' extra=extra art=art %}

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&text=%D8%A7%D9%82%D8%B1%D8%A3%D9%92%D9%8E&display=swap">
<div class="shelf">
  <a class="shelf-card" href="{{ '/blog/world-models/' | relative_url }}">
    <span class="shelf-cover is-world" aria-hidden="true">
      <svg viewBox="0 0 440 168" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff">
        <g stroke-opacity=".35"><path d="M0 112H440M0 121H440M0 134H440M0 152H440"/><path d="M220 112V168M196 112L150 168M244 112L290 168M172 112L78 168M268 112L362 168M148 112L6 168M292 112L434 168M118 112L-80 168M322 112L520 168M80 112L-180 168M360 112L620 168"/></g>
        <g stroke-opacity=".9" stroke-width="1.6"><circle cx="220" cy="66" r="40" fill="#fff" fill-opacity=".1"/><ellipse cx="220" cy="66" rx="17" ry="40"/><path d="M180 66H260M186 46H254M186 86H254"/></g>
        <path d="M70 96C120 20 160 8 220 66S330 118 386 40" stroke="#ffd36b" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round"/><circle cx="386" cy="40" r="6" fill="#ffd36b" stroke="none"/><circle cx="70" cy="96" r="6" fill="#fff" stroke="none"/>
      </svg>
    </span>
    <span class="shelf-body">
      <span class="shelf-title">World Models</span>
      <span class="shelf-desc">How a machine can learn to imagine what happens next: a step-by-step series, plus paper reviews on image quality and active perception for robots.</span>
      <span class="shelf-meta">{{ wm_posts.size }} articles <i class="fa-solid fa-arrow-right"></i></span>
    </span>
  </a>

  <a class="shelf-card" href="{{ '/blog/world-models/#learning-path' | relative_url }}">
    <span class="shelf-cover is-path" aria-hidden="true">
      <svg viewBox="0 0 440 168" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M28 132C90 132 80 44 146 44S214 128 274 122S340 36 412 36" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>
        <g fill="#fff"><circle cx="28" cy="132" r="9"/><circle cx="92" cy="82" r="9"/><circle cx="146" cy="44" r="9"/><circle cx="206" cy="88" r="9"/><circle cx="274" cy="122" r="9"/><circle cx="340" cy="78" r="9"/></g>
        <circle cx="412" cy="36" r="13" fill="#ffd36b"/><path d="m412 28 2.5 5.3 5.7.7-4.2 4 1.1 5.7-5.1-2.8-5.1 2.8 1.1-5.7-4.2-4 5.7-.7z" fill="#7a2bb8"/>
      </svg>
    </span>
    <span class="shelf-body">
      <span class="shelf-title">Learning Path</span>
      <span class="shelf-desc">From linear algebra to robot teams in {{ site.learning.size }} illustrated parts, each with a figure you can play with and short videos from The Brain Prism.</span>
      <span class="shelf-meta">{{ site.data.brainprism.total }} videos <i class="fa-solid fa-arrow-right"></i></span>
    </span>
  </a>

  <a class="shelf-card" href="{{ '/blog/everyday-reading/' | relative_url }}">
    <span class="shelf-cover is-reading" aria-hidden="true">
      <svg viewBox="0 0 440 168" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#d4a843" stroke-opacity=".42" stroke-width="1.3">
        {% for x in (0..4) %}{% assign cx = x | times: 110 %}<g transform="translate({{ cx }} 84)"><path d="M-52-52H52V52H-52Z"/><path d="M-52-52H52V52H-52Z" transform="rotate(45)"/><circle r="38"/></g>{% endfor %}
      </svg>
      <span class="shelf-arabic" lang="ar" dir="rtl">اقْرَأْ</span>
    </span>
    <span class="shelf-body">
      <span class="shelf-title">Everyday Reading</span>
      <span class="shelf-desc">A daily <em>amal</em>: short surahs, the 99 Names of Allah and du'as in Arabic, with transliteration, English and Bangla.</span>
      <span class="shelf-meta">{{ amal_pages.size }} source pages <i class="fa-solid fa-arrow-right"></i></span>
    </span>
  </a>

  <a class="shelf-card" href="{{ '/blog/exploring/' | relative_url }}">
    <span class="shelf-cover" aria-hidden="true"><img src="{{ '/assets/img/exploring/quebec/qc26-chateau-from-place-darmes.jpg' | thumb | relative_url }}" alt=""></span>
    <span class="shelf-body">
      <span class="shelf-title">Exploring</span>
      <span class="shelf-desc">Photos and short videos from the places I have visited, from Niagara and Georgian Bay to Ottawa, Québec and New York.</span>
      <span class="shelf-meta">{{ exp_media.size }} photos and videos <i class="fa-solid fa-arrow-right"></i></span>
    </span>
  </a>
</div>

<div class="page-head"><h2>More articles</h2></div>
<div class="shelf shelf-3">
  {% for post in own_posts offset: 1 %}
  <a class="shelf-card" href="{{ post.url | relative_url }}">
    <span class="shelf-cover">{% include post_cover.liquid slug=post.slug %}</span>
    <span class="shelf-body">
      <span class="shelf-date">{{ post.date | date: "%b %-d, %Y" }}</span>
      <span class="shelf-title">{{ post.title }}</span>
      {% if post.description %}<span class="shelf-desc">{{ post.description | truncatewords: 24 }}</span>{% endif %}
    </span>
  </a>
  {% endfor %}
</div>

{% include blog_styles.liquid %}
