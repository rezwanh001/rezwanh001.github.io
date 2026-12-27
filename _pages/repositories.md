---
layout: page
hero: true
permalink: /repositories/
title: repositories
description: Open-source projects and research code repositories.
nav: true
nav_order: 6
---

{% assign gh = site.data.repositories %}
{% capture extra %}
<div class="phero-stats">
  <span><strong id="repo-total-count">{{ gh.github_repos | size }}</strong> paper repositories</span>
  <span><strong id="repo-github-count">{{ gh.github_user.public_repos }}</strong> public repositories</span>
</div>
<div class="hero-links">
  <a class="hero-link" style="--brand: #24292f; --brand-2: #57606a" href="{{ gh.github_user.html_url }}" target="_blank" rel="noopener"><span class="hero-link-icon"><i class="fa-brands fa-github"></i></span>GitHub</a>
  <a class="hero-link" style="--brand: #7d2030; --brand-2: #a8324a" href="{{ gh.github_org.html_url }}" target="_blank" rel="noopener"><span class="hero-link-icon"><i class="fa-solid fa-people-group"></i></span>UW-CPAMI lab</a>
  <a class="hero-link" style="--brand: #ffd21e; --brand-2: #ff9d00" href="https://huggingface.co/{{ site.huggingface_username }}" target="_blank" rel="noopener"><span class="hero-link-icon hero-link-emoji">🤗</span>Hugging Face</a>
</div>
{% endcapture %}
{% capture art %}
<div class="term" aria-hidden="true">
  <div class="term-bar"><i></i><i></i><i></i></div>
  <div class="term-body">
    <div class="term-cmd"><b>$</b> ls papers/</div>
    {% for r in gh.github_repos %}<div class="term-row"><span>{{ r.name }}</span><span>{{ r.language }}</span><span>★ {{ r.stars | default: 0 }}</span></div>{% endfor %}
    <div class="term-cmd"><b>$</b> ls uw-cpami/tools/</div>
    {% for r in gh.org_repos %}<div class="term-row"><span>{{ r.name }}</span><span>{{ r.language }}</span><span>{{ r.release }}</span></div>{% endfor %}
    <div class="term-cmd"><b>$</b><span class="term-caret"></span></div>
  </div>
</div>
{% endcapture %}
{% include page_hero.liquid title='Repositories' eyebrow='Open source' icon='fa-solid fa-code' lead='Code behind the papers: training scripts, models and experiments that you can run and build on.' extra=extra art=art %}

{% if site.data.repositories.github_users %}

<!-- ═══════════════════════  GitHub Profile  ═══════════════════════ -->
<div class="repo-section">
  <div class="repo-grid repo-profiles">
    {% include repository/repo_user.liquid user=gh.github_user %}
    {% include repository/repo_user.liquid user=gh.github_org org=true %}
  </div>
</div>

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
{% if site.data.repositories.github_users.size > 1 %}
<h4>{{ user }}</h4>
{% endif %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% include repository/repo_trophies.liquid username=user %}
</div>

---

{% endfor %}
{% endif %}
{% endif %}

{% if site.data.repositories.github_repos %}

<!-- ═══════════════════════  Repositories Grid  ═══════════════════════ -->
<div class="repo-section">
  <div class="page-head"><h2>Research code</h2></div>
  <div class="repo-grid">
    {% for repo in site.data.repositories.github_repos %}
      {% include repository/repo.liquid repository=repo %}
    {% endfor %}
  </div>
</div>
{% endif %}

{% if gh.org_repos %}

<!-- ═══════════════════════  Lab tools  ═══════════════════════ -->
<div class="repo-section">
  <div class="page-head"><h2>Tools from the lab</h2></div>
  <div class="repo-grid">
    {% for repo in gh.org_repos %}
      {% include repository/repo.liquid repository=repo %}
    {% endfor %}
  </div>
</div>
{% endif %}

<!-- ═══════════════════════  Stats + Live-Refresh JS  ═══════════════════════ -->
<!--
  Cards render from baked data (see _data/repositories.yml), so nothing ever
  appears broken. This script only *enhances* them: it opportunistically refreshes star / fork / follower counts from
  the public GitHub API. Every network call fails silently — on rate-limit or
  offline the baked numbers simply stay. No third-party image service involved.
-->
<script>
document.addEventListener('DOMContentLoaded', function () {
  var paperCards = document.querySelectorAll('.repo-card[data-repo]');

  // Hero: total public repos — live-refresh over the baked fallback.
  var ghCountEl = document.getElementById('repo-github-count');

  function setNum(el, value) {
    if (el && typeof value === 'number' && !isNaN(value)) el.textContent = value;
  }

  // --- Live refresh: user profile (repos / followers / following) ---
  document.querySelectorAll('.repo-card-user[data-user]').forEach(function (userCard) {
    fetch('https://api.github.com/users/' + userCard.getAttribute('data-user'))
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        if (!userCard.classList.contains('repo-card-org')) setNum(ghCountEl, d.public_repos);
        var map = { repos: d.public_repos, followers: d.followers, following: d.following };
        Object.keys(map).forEach(function (k) {
          var span = userCard.querySelector('[data-stat="' + k + '"] .repo-card-num');
          setNum(span, map[k]);
        });
      })
      .catch(function () { /* keep baked values */ });
  });

  // --- Live refresh: each repo card (stars / forks) ---
  paperCards.forEach(function (card) {
    fetch('https://api.github.com/repos/' + card.getAttribute('data-repo'))
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        var s = card.querySelector('[data-stat="stars"] .repo-card-num');
        var f = card.querySelector('[data-stat="forks"] .repo-card-num');
        setNum(s, d.stargazers_count);
        setNum(f, d.forks_count);
      })
      .catch(function () { /* keep baked values */ });
  });
});
</script>
