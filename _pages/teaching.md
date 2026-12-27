---
layout: page
hero: true
permalink: /teaching/
title: teaching
nav: true
nav_order: 7
seo_description: Courses Md Rezwanul Haque has taught as a teaching assistant and lab instructor at the University of Waterloo.
---

{% assign phd_courses = site.teaching | where: "degree", "PhD" | sort: "order" %}
{% assign masc_courses = site.teaching | where: "degree", "MASc" | sort: "order" %}
{% assign terms = phd_courses | concat: masc_courses | reverse %}
{% assign course_names = terms | map: "title" | uniq %}
{% assign students = 0 %}
{% assign largest = 0 %}
{% for c in terms %}
  {% assign n = c.enrollment | split: '/' | first | plus: 0 %}
  {% assign students = students | plus: n %}
  {% if n > largest %}{% assign largest = n %}{% endif %}
{% endfor %}

{% capture extra %}
<div class="phero-stats">
  <span><strong>{{ students }}</strong> students</span>
  <span><strong>{{ terms | size }}</strong> terms</span>
  <span><strong>{{ course_names | size }}</strong> different courses</span>
</div>
{% endcapture %}
{% capture art %}
<div class="phero-panel">
  <p class="phero-panel-title">Students per term</p>
  <ul class="bars">
    {% for c in terms %}
      {% assign n = c.enrollment | split: '/' | first | plus: 0 %}
      {% assign when = c.term | split: ' ' %}
      <li><strong>{{ n }}</strong><i style="--h: {{ n | times: 100 | divided_by: largest }}; --c: {{ c.color }}"></i>{{ when[0] }}<br>{{ when[1] }}</li>
    {% endfor %}
  </ul>
</div>
{% endcapture %}
{% include page_hero.liquid title='Teaching' eyebrow='University of Waterloo' icon='fa-solid fa-graduation-cap' lead='Teaching assistant for networks, digital computers, concurrency and high-performance programming. Open a course for its topics and my role.' extra=extra art=art %}

<div class="teaching-timeline">

  <!-- ═══ PhD Section ═══ -->
  <div class="timeline-degree-section">
    <div class="timeline-degree-badge phd">
      <i class="fa-solid fa-user-graduate"></i> PhD · Electrical &amp; Computer Engineering
    </div>
  </div>

  {% if phd_courses.size > 0 %}
  {% for course in phd_courses %}
  <div class="timeline-item">
    <div class="timeline-card" style="--timeline-accent: {{ course.color }};">
      <div class="timeline-header">
        <h4 class="timeline-course-title">
          <span class="timeline-course-icon">{{ course.icon }}</span>
          <a href="{{ course.url | relative_url }}">{{ course.title }}</a>
        </h4>
        <span class="timeline-term-badge" style="background: {{ course.color }};">
          🗓️ {{ course.term }}
        </span>
      </div>
      <div style="font-size: 0.9rem; color: var(--global-text-color-light, #6c757d);">
        {{ course.role }} · {{ course.university }}
      </div>
      <div class="timeline-meta">
        <span class="timeline-stat">👥 <strong>{{ course.enrollment }}</strong> students</span>
        {% unless course.rating contains '--' %}
        <span class="timeline-stat">
          <span class="timeline-stars">{{ course.rating_stars }}</span>
          <span>{{ course.rating_type }}: {{ course.rating }}</span>
        </span>
        {% endunless %}
        <a href="{{ course.url | relative_url }}" class="timeline-arrow-link" style="color: {{ course.color }};">
          View Details <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  </div>
  {% endfor %}
  {% else %}
  <div class="timeline-item">
    <div class="timeline-card timeline-placeholder" style="--timeline-accent: #6610f2;">
      <div class="timeline-header">
        <h4 class="timeline-course-title">
          <span class="timeline-course-icon">🎓</span>
          PhD TA — Coming Soon
        </h4>
        <span class="timeline-term-badge" style="background: #6610f2;">
          🗓️ Upcoming
        </span>
      </div>
      <div style="font-size: 0.9rem; color: var(--global-text-color-light, #6c757d);">
        Teaching Assistant (TA) · University of Waterloo
      </div>
      <div class="timeline-meta">
        <span class="timeline-stat" style="font-style: italic;">
          <i class="fa-solid fa-clock"></i>&nbsp; Course assignment pending
        </span>
      </div>
    </div>
  </div>
  {% endif %}

  <!-- ═══ MASc Section ═══ -->
  <div class="timeline-degree-section">
    <div class="timeline-degree-badge masc">
      <i class="fa-solid fa-microchip"></i> MASc · Electrical &amp; Computer Engineering
    </div>
  </div>

  {% for course in masc_courses %}
  <div class="timeline-item">
    <div class="timeline-card" style="--timeline-accent: {{ course.color }};">
      <div class="timeline-header">
        <h4 class="timeline-course-title">
          <span class="timeline-course-icon">{{ course.icon }}</span>
          <a href="{{ course.url | relative_url }}">{{ course.title }}</a>
        </h4>
        <span class="timeline-term-badge" style="background: {{ course.color }};">
          🗓️ {{ course.term }}
        </span>
      </div>
      <div style="font-size: 0.9rem; color: var(--global-text-color-light, #6c757d);">
        {{ course.role }} · {{ course.university }}
      </div>
      <div class="timeline-meta">
        <span class="timeline-stat">👥 <strong>{{ course.enrollment }}</strong> students</span>
        {% unless course.rating contains '--' %}
        <span class="timeline-stat">
          <span class="timeline-stars">{{ course.rating_stars }}</span>
          <span>{{ course.rating_type }}: {{ course.rating }}</span>
        </span>
        {% endunless %}
        <a href="{{ course.url | relative_url }}" class="timeline-arrow-link" style="color: {{ course.color }};">
          View Details <i class="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  </div>
  {% endfor %}
  <div class="timeline-end">
    <i class="fa-solid fa-flag-checkered"></i> Beginning of TA journey
  </div>
</div> 