---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 1
---

{% assign pubs = site.data.publications.all %}
{% if pubs %}
{% assign years = pubs | group_by: "year" | sort: "name" | reverse %}
{% assign oldest = years | last %}

<div class="pubs-page">

  <header class="pubs-header">
    <h1 class="pubs-heading">Publications</h1>
    <p class="pubs-intro">{{ pubs.size }} peer-reviewed publications from the lab, {{ oldest.name }}–{{ years.first.name }}.</p>
  </header>

  <div class="pubs-toolbar" role="search">
    <input type="search" id="pubs-search" class="pubs-search" placeholder="Search by title, author or journal…" aria-label="Search publications">
    <select id="pubs-year" class="pubs-year-select" aria-label="Filter by year">
      <option value="">All years</option>
      {% for y in years %}<option value="{{ y.name }}">{{ y.name }} ({{ y.size }})</option>{% endfor %}
    </select>
    <span class="pubs-count" id="pubs-count" aria-live="polite">{{ pubs.size }} publications</span>
  </div>

  <nav class="pubs-years-nav" aria-label="Jump to year">
    {% for y in years %}<a href="#y{{ y.name }}">{{ y.name }}</a>{% endfor %}
  </nav>

  {% for y in years %}
  <section class="pubs-year" id="y{{ y.name }}" data-year="{{ y.name }}">
    <h2 class="pubs-year-title">{{ y.name }} <span class="pubs-year-count">{{ y.size }}</span></h2>
    <ol class="pubs-list">
      {% for pub in y.items %}
      <li class="pubs-item">
        <div class="pubs-text">
          <h3 class="pubs-title">
            {% if pub.doi or pub.url %}<a href="{{ pub.doi | default: pub.url }}" target="_blank" rel="noopener">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}
          </h3>
          <div class="pubs-authors">{{ pub.authors | strip }}</div>
          <div class="pubs-source">
            <span class="pubs-journal">{{ pub.journal }}</span>{% if pub.volume %}, {{ pub.volume }}{% endif %}{% if pub.pages %}, {{ pub.pages }}{% endif %} · {{ pub.year }}
            {% if pub.doi %}<a class="pubs-doi" href="{{ pub.doi }}" target="_blank" rel="noopener">DOI</a>{% endif %}
          </div>
        </div>
        {% if pub.image %}
        <a class="pubs-thumb" href="{{ pub.doi | default: pub.url }}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
          <img src="{{ pub.image }}" alt="" loading="lazy" onerror="this.parentElement.remove()">
        </a>
        {% endif %}
      </li>
      {% endfor %}
    </ol>
  </section>
  {% endfor %}

  <p class="pubs-empty" id="pubs-empty" hidden>No publications match your search.</p>
</div>

<script>
document.addEventListener('DOMContentLoaded', function () {
  var search = document.getElementById('pubs-search');
  var yearSelect = document.getElementById('pubs-year');
  var count = document.getElementById('pubs-count');
  var empty = document.getElementById('pubs-empty');
  var sections = Array.prototype.slice.call(document.querySelectorAll('.pubs-year'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.pubs-item'));
  var total = items.length;

  // Ignore accents and case: "barcelo" finds "Barceló"
  function norm(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  items.forEach(function (item) { item._text = norm(item.querySelector('.pubs-text').textContent); });

  function apply() {
    var terms = norm(search.value.trim()).split(/\s+/).filter(Boolean);
    var year = yearSelect.value;
    var shown = 0;
    sections.forEach(function (sec) {
      var yearOk = !year || sec.getAttribute('data-year') === year;
      var visibleInSection = 0;
      sec.querySelectorAll('.pubs-item').forEach(function (item) {
        var ok = yearOk && terms.every(function (t) { return item._text.indexOf(t) !== -1; });
        item.hidden = !ok;
        if (ok) visibleInSection++;
      });
      sec.hidden = visibleInSection === 0;
      shown += visibleInSection;
    });
    count.textContent = shown === total ? total + ' publications' : shown + ' of ' + total + ' publications';
    empty.hidden = shown !== 0;
  }

  search.addEventListener('input', apply);
  yearSelect.addEventListener('change', apply);

  // Long author lists: clamp to two lines with a "show all" toggle
  document.querySelectorAll('.pubs-authors').forEach(function (el) {
    if (el.scrollHeight <= el.clientHeight + 2) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pubs-authors-toggle';
    btn.textContent = 'Show all authors';
    btn.addEventListener('click', function () {
      var open = el.classList.toggle('is-open');
      btn.textContent = open ? 'Show fewer' : 'Show all authors';
    });
    el.insertAdjacentElement('afterend', btn);
  });
});
</script>
{% endif %}
