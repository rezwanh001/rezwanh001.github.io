---
layout: page
permalink: /more/
title: more
seo_description: The world models series, the Brain Prism learning path and everyday reading from Md Rezwanul Haque.
nav: true
nav_order: 10
dropdown: true
children:
  - title: world models
    permalink: /blog/world-models/
  - title: learning path
    permalink: /blog/world-models/#learning-path
  - title: divider
  - title: everyday reading
    permalink: /blog/everyday-reading/
---

{% for child in page.children %}{% unless child.title == 'divider' %}
- [{{ child.title }}]({{ child.permalink | relative_url }}){% endunless %}{% endfor %}
