---
layout: page
hero: true
title: news
permalink: /news/
nav: true
nav_order: 8
seo_description: Awards, papers, talks and milestones from Md Rezwanul Haque, PhD student at the University of Waterloo.
---

{% comment %} The kind of each item (award, paper, other) comes from the words in its title {% endcomment %}
{% assign items = site.news | reverse %}
{% assign n_award = 0 %}
{% assign n_paper = 0 %}
{% assign n_other = 0 %}
{% capture list %}
{% assign year = '' %}
{% for item in items %}
  {% assign words = item.title | downcase %}
  {% assign kind = 'other' %}
  {% assign icon = 'fa-solid fa-bullhorn' %}
  {% if words contains 'accepted' or words contains 'published' %}
    {% assign kind = 'paper' %}{% assign icon = 'fa-solid fa-file-lines' %}{% assign n_paper = n_paper | plus: 1 %}
  {% elsif words contains 'achievement' or words contains 'award –' or words contains 'scholarship' %}
    {% assign kind = 'award' %}{% assign icon = 'fa-solid fa-trophy' %}{% assign n_award = n_award | plus: 1 %}
  {% else %}
    {% assign n_other = n_other | plus: 1 %}
  {% endif %}
  {% assign item_year = item.date | date: '%Y' %}
  {% if item_year != year %}
    {% unless forloop.first %}</ol></section>{% endunless %}
    {% assign year = item_year %}
    <section class="nl-year"><div class="page-head"><h2>{{ year }}</h2></div><ol class="nl">
  {% endif %}
  <li class="nl-{{ kind }}" data-kind="{{ kind }}">
    <span class="nl-mark" aria-hidden="true"><i class="{{ icon }}"></i></span>
    <a href="{{ item.url | relative_url }}">{{ item.title }}<time datetime="{{ item.date | date: '%Y-%m-%d' }}">{{ item.date | date: '%B %-d, %Y' }}</time></a>
  </li>
  {% if forloop.last %}</ol></section>{% endif %}
{% endfor %}
{% endcapture %}

{% capture art %}{% include fan.liquid kind='wide fan-award' images='/assets/img/cert_2nd_place.png|/assets/img/IEEE_KW_Scholarship_2026.jpg|/assets/img/cert_best_poster.png' %}{% endcapture %}
{% include page_hero.liquid title='News' eyebrow='Milestones' icon='fa-solid fa-bullhorn' lead='Awards, accepted papers, talks and other moments worth sharing.' art=art %}

<div class="chips" id="news-kinds" role="group" aria-label="Show one kind of news">
  <button type="button" class="is-on" aria-pressed="true" data-kind="">All <span>{{ items | size }}</span></button>
  <button type="button" aria-pressed="false" data-kind="award">Awards <span>{{ n_award }}</span></button>
  <button type="button" aria-pressed="false" data-kind="paper">Papers <span>{{ n_paper }}</span></button>
  <button type="button" aria-pressed="false" data-kind="other">Other <span>{{ n_other }}</span></button>
</div>

{::nomarkdown}
{{ list }}
{:/nomarkdown}

<script>
  (function () {
    var buttons = document.querySelectorAll('#news-kinds button');
    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var kind = button.getAttribute('data-kind');
        buttons.forEach(function (b) {
          b.classList.toggle('is-on', b === button);
          b.setAttribute('aria-pressed', b === button);
        });
        document.querySelectorAll('.nl-year').forEach(function (year) {
          var shown = 0;
          year.querySelectorAll('li').forEach(function (li) {
            li.hidden = !!kind && li.getAttribute('data-kind') !== kind;
            if (!li.hidden) shown++;
          });
          year.hidden = !shown;
        });
      });
    });
  })();
</script>
