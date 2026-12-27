---
layout: page
hero: true
permalink: /publications/
title: publications
description: Research publications across computer vision, deep learning, healthcare AI, and NLP. Also available on <a href='https://scholar.google.com/citations?user=HaI-oFUAAAAJ&hl=en'><b>Google Scholar</b></a>.
nav: true
nav_order: 5
---

{% assign total_citations = 0 %}
{% assign highly_cited_papers = 0 %}
{% assign cited_papers = 0 %}
{% assign top_cited = 0 %}
{% for pair in site.data.scholar_citations %}
  {% assign total_citations = total_citations | plus: pair[1] %}
  {% if pair[1] > 0 %}{% assign cited_papers = cited_papers | plus: 1 %}{% endif %}
  {% if pair[1] >= 100 %}{% assign highly_cited_papers = highly_cited_papers | plus: 1 %}{% endif %}
  {% if pair[1] > top_cited %}{% assign top_cited = pair[1] %}{% endif %}
{% endfor %}

{% capture extra %}
<div class="phero-stats">
  <span><strong id="pub-total-count">--</strong> publications</span>
  <span><strong id="pub-first-author">--</strong> first / equal author</span>
  <span><strong>{{ total_citations }}</strong> citations</span>
  <span><strong>{{ highly_cited_papers }}</strong> cited 100+ times</span>
</div>
<p class="phero-note">Most cited paper: {{ top_cited }} citations. Counts come from Google Scholar, checked daily; last updated {{ site.time | date: "%B %-d, %Y" }}.</p>
<div class="hero-links">
  <a class="hero-link" style="--brand: #4285f4; --brand-2: #1a5fd0" href="https://scholar.google.com/citations?user={{ site.scholar_userid }}" target="_blank" rel="noopener"><span class="hero-link-icon"><i class="ai ai-google-scholar"></i></span>Google Scholar</a>
  <a class="hero-link" style="--brand: #00a99b; --brand-2: #00ccbb" href="https://www.researchgate.net/profile/{{ site.research_gate_profile }}/" target="_blank" rel="noopener"><span class="hero-link-icon"><i class="ai ai-researchgate"></i></span>ResearchGate</a>
</div>
{% endcapture %}
{% capture art %}
<div class="phero-panel">
  <p class="phero-panel-title">Publications by year</p>
  <div class="pub-yearly-chart" id="pub-yearly-chart"></div>
  <div class="pub-breakdown-legend">
    <span class="pub-legend-item"><span class="pub-legend-dot pub-dot-conf"></span><span id="pub-conf-count">--</span> conference</span>
    <span class="pub-legend-item"><span class="pub-legend-dot pub-dot-journal"></span><span id="pub-journal-count">--</span> journal<span class="pub-journal-icon">&#9733;</span></span>
    <span class="pub-legend-item"><span class="pub-legend-dot pub-dot-thesis"></span>Thesis</span>
  </div>
</div>
{% endcapture %}
{% include page_hero.liquid title='Publications' eyebrow='Research' icon='fa-solid fa-book-open' lead='Papers on sign language recognition, depression detection, medical imaging, health sensing and language model agents, from 2017 to today.' extra=extra art=art %}

<!-- ═══════════════════════  Search  ═══════════════════════ -->
{% include bib_search.liquid %}
<nav class="chips is-centered" id="pub-topics" aria-label="Show one topic">
  <a href="#">All</a>
  <a href="#sign%20language">Sign language</a>
  <a href="#depression">Depression</a>
  <a href="#language%20model">Language models</a>
  <a href="#whole%20slide">Pathology</a>
  <a href="#cancer">Cancer</a>
  <a href="#covid">COVID-19</a>
  <a href="#fingertip">Fingertip sensing</a>
</nav>

<!-- ═══════════════════════  Publication List  ═══════════════════════ -->
<div class="publications">
{% bibliography %}
</div>

<!-- ═══════════════════════  Stats Counter JS  ═══════════════════════ -->
<script>
document.addEventListener('DOMContentLoaded', function() {
  var items = document.querySelectorAll('ol.bibliography > li');
  var totalEl = document.getElementById('pub-total-count');
  if (totalEl) totalEl.textContent = items.length;

  // Count conference vs journal + build yearly data
  var confCount = 0, journalCount = 0;
  var yearData = {}; // { year: { conf: N, journal: N, thesis: N } }
  items.forEach(function(li) {
    var periodical = li.querySelector('.periodical');
    var isConf = false, isJournal = false;
    var abbr = li.querySelector('.abbr');
    var isThesis = !!abbr && /thesis/i.test(abbr.textContent);
    if (periodical && !isThesis) {
      var text = periodical.textContent.trim();
      if (text.match(/^In\s/i)) { confCount++; isConf = true; }
      else if (text.length > 0) { journalCount++; isJournal = true; }
    }
    // Year: use the authoritative entry.year (data-year on the row), so arXiv
    // ids like arXiv:2607.xxxxx are never mistaken for a publication year.
    var y = null;
    var row = li.querySelector('[data-year]');
    if (row && /^\d{4}$/.test((row.dataset.year || '').trim())) {
      y = row.dataset.year.trim();
    } else if (periodical) {
      // Fallback: ignore any arXiv id, then take the last 4-digit year.
      var cleaned = periodical.textContent.replace(/arXiv:\s*\d{4}\.\d{4,5}/gi, '');
      var all = cleaned.match(/(19|20)\d{2}/g);
      if (all) y = all[all.length - 1];
    }
    if (y) {
      if (!yearData[y]) yearData[y] = { conf: 0, journal: 0, thesis: 0 };
      if (isConf) yearData[y].conf++;
      if (isJournal) yearData[y].journal++;
      if (isThesis) yearData[y].thesis++;
    }
  });
  var confEl = document.getElementById('pub-conf-count');
  if (confEl) confEl.textContent = confCount;
  var journalEl = document.getElementById('pub-journal-count');
  if (journalEl) journalEl.textContent = journalCount;

  // Count first-author + equal contribution papers
  var firstAuthor = 0;
  items.forEach(function(li) {
    var authorDiv = li.querySelector('.author');
    if (authorDiv) {
      var html = authorDiv.innerHTML.trim();
      // First author: starts with <em> (highlighted name is first)
      if (html.match(/^<em\b/i)) {
        firstAuthor++;
      }
      // Equal contribution: annotation contains "Equal contribution" and user name is in author list
      else {
        var annotation = authorDiv.querySelector('[data-content]');
        if (annotation && annotation.getAttribute('data-content').indexOf('Equal contribution') !== -1) {
          // Check if user's highlighted name (<em>) appears in authors
          if (authorDiv.querySelector('em')) {
            firstAuthor++;
          }
        }
      }
    }
  });
  var firstEl = document.getElementById('pub-first-author');
  if (firstEl) firstEl.textContent = firstAuthor;

  // Build yearly publication chart
  var chartContainer = document.getElementById('pub-yearly-chart');
  if (chartContainer && Object.keys(yearData).length > 0) {
    var years = Object.keys(yearData).sort();
    var maxCount = 0;
    years.forEach(function(y) {
      var t = yearData[y].conf + yearData[y].journal + yearData[y].thesis;
      if (t > maxCount) maxCount = t;
    });

    var chartHTML = '<div class="pub-chart-bars">';
    years.forEach(function(y) {
      var total = yearData[y].conf + yearData[y].journal + yearData[y].thesis;
      var confPct = maxCount > 0 ? (yearData[y].conf / maxCount) * 100 : 0;
      var journalPct = maxCount > 0 ? (yearData[y].journal / maxCount) * 100 : 0;
      var thesisPct = maxCount > 0 ? (yearData[y].thesis / maxCount) * 100 : 0;
      chartHTML += '<div class="pub-chart-col">';
      chartHTML += '<span class="pub-chart-count">' + total + '</span>';
      chartHTML += '<div class="pub-chart-bar-wrapper">';
      if (yearData[y].thesis > 0) {
        chartHTML += '<div class="pub-chart-bar pub-chart-bar-thesis" style="height:' + thesisPct + '%" title="' + yearData[y].thesis + ' thesis"></div>';
      }
      if (yearData[y].journal > 0) {
        chartHTML += '<div class="pub-chart-bar pub-chart-bar-journal" style="height:' + journalPct + '%" title="' + yearData[y].journal + ' journal paper' + (yearData[y].journal > 1 ? 's' : '') + '"><span class="pub-chart-bar-label">&#9733;</span></div>';
      }
      if (yearData[y].conf > 0) {
        chartHTML += '<div class="pub-chart-bar pub-chart-bar-conf" style="height:' + confPct + '%" title="' + yearData[y].conf + ' conference paper' + (yearData[y].conf > 1 ? 's' : '') + '"></div>';
      }
      chartHTML += '</div>';
      chartHTML += '<span class="pub-chart-year">' + y + '</span>';
      chartHTML += '</div>';
    });
    chartHTML += '</div>';
    chartContainer.innerHTML = chartHTML;

    // Animate bars in
    setTimeout(function() {
      chartContainer.classList.add('pub-chart-visible');
    }, 200);
  }

  // Add publication count badge to each year heading
  var yearHeaders = document.querySelectorAll('h2.bibliography');
  yearHeaders.forEach(function(h2) {
    var nextEl = h2.nextElementSibling;
    while (nextEl && !nextEl.matches('ol.bibliography')) {
      nextEl = nextEl.nextElementSibling;
    }
    if (nextEl) {
      var count = nextEl.querySelectorAll(':scope > li').length;
      if (count > 0) {
        var badge = document.createElement('span');
        badge.className = 'pub-year-count';
        badge.textContent = count + (count === 1 ? ' paper' : ' papers');
        h2.appendChild(badge);
      }
    }
  });

  // Topic buttons: bibsearch.js filters by the words after "#"
  var topics = document.querySelectorAll('#pub-topics a');
  function markTopic() {
    var now = decodeURIComponent(window.location.hash);
    topics.forEach(function(a) {
      a.classList.toggle('is-on', decodeURIComponent(a.getAttribute('href')) === (now || '#'));
    });
  }
  topics[0].addEventListener('click', function(e) {
    e.preventDefault(); // "#" alone would jump to the top
    history.pushState(null, '', window.location.pathname);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  });
  window.addEventListener('hashchange', markTopic);
  document.getElementById('bibsearch').addEventListener('input', function() {
    topics.forEach(function(a) { a.classList.remove('is-on'); });
  });
  markTopic();
});
</script>
