---
layout: page
permalink: /

social: true
---

<div class="intro-hero">
  <h1 class="lab-title">Physical Ocean Processes</h1>
  <p class="lab-subtitle"><a href='https://imedea.uib-csic.es/' target="_blank">Mediterranean Institute for Advanced Studies (UIB-CSIC)</a></p>
</div>

<div class="home-top">
  <div class="lab-overview">
    <p>The Physical Ocean Processes lab at IMEDEA focuses on physical oceanography, investigating ocean dynamics at meso- and submesoscales to better understand the structure and variability of ocean circulation. By combining satellite altimetry, in situ observations, and numerical modeling, the team contributes to the validation and scientific exploitation of new altimetric products and the reconstruction of ocean state variables using advanced techniques, including artificial intelligence.</p>
    <p>Part of the research is conducted in the Mediterranean Sea, a region particularly vulnerable to climate change, where the effects of ocean warming and intensified extremes can be observed with increasing clarity. The approaches and scientific questions addressed are, however, relevant to ocean regions worldwide. Applications include improving ocean prediction systems and understanding potential impacts on marine ecosystems.</p>
    <p>Current investigations include the analysis of data from the SWOT satellite mission, its integration with high-resolution numerical models, the study of marine heatwaves and storm surges, the influence of small-scale dynamics on large-scale ocean circulation and climate, and the development of AI-based 3D reconstruction methods.</p>
  </div>

  <!-- Latest News: the 4 most recent entries of _data/media.yml (sorted by date) -->
  {% if site.data.media and site.data.media.size > 0 %}
  {% assign latest_news = site.data.media | sort: "date" | reverse %}
  <aside class="home-news" aria-labelledby="home-news-title">
    <div class="home-section-head">
      <h2 id="home-news-title" class="home-section-title">Latest News</h2>
      <a href="{{ '/news/' | relative_url }}" class="home-more">All news →</a>
    </div>
    <ul class="home-news-list">
      {% for item in latest_news limit:4 %}
      <li class="home-news-item">
        <a href="{{ item.url }}" target="_blank" rel="noopener" class="home-news-link">
          {% if item.image %}
          <img src="{{ item.image }}" alt="" loading="lazy" class="home-news-thumb" onerror="this.style.visibility='hidden'">
          {% endif %}
          <div class="home-news-body">
            <div class="home-news-meta">{{ item.date | date: "%-d %b %Y" }}{% if item.outlet %} · {{ item.outlet }}{% endif %}</div>
            <div class="home-news-title">{{ item.title }}</div>
          </div>
        </a>
      </li>
      {% endfor %}
    </ul>
  </aside>
  {% endif %}
</div>

<!-- Photo mosaic: 5 random photos from the Gallery albums (_data/gallery_albums.yml),
     picked on each page load by scripts/home-gallery.js -->
{% if site.data.gallery_albums.albums and site.data.gallery_albums.albums.size > 0 %}
<section class="home-mosaic-section" aria-label="Photos from the lab">
  <div class="home-mosaic" id="home-mosaic">
    {% for album in site.data.gallery_albums.albums %}
    {% assign album_url = '/gallery/album/' | append: album.slug | append: '/' | relative_url %}
    {% for photo in album.photos %}
    <a class="home-mosaic-item" href="{{ album_url }}">
      <img src="{{ '/assets/img/gallery/' | append: photo.image | relative_url }}" alt="{{ photo.title | default: album.title }}" loading="lazy">
      <span class="home-mosaic-caption">{{ album.title }}</span>
    </a>
    {% endfor %}
    {% endfor %}
  </div>
  <div class="home-mosaic-more"><a href="{{ '/gallery/' | relative_url }}" class="home-more">View gallery →</a></div>
</section>
{% endif %}

<!-- Recent Publications: first 5 items from `all` -->
{% if site.data.publications.all and site.data.publications.all.size > 0 %}
<section class="home-pubs" aria-labelledby="home-pubs-title">
  <div class="home-section-head">
    <h2 id="home-pubs-title" class="home-section-title">Recent Publications</h2>
    <a href="{{ '/publications/' | relative_url }}" class="home-more">All publications →</a>
  </div>
  <ol class="home-pubs-list">
    {% for publication in site.data.publications.all limit:5 %}
    <li class="home-pub">
      {% if publication.image %}
      <div class="home-pub-thumb">
        <img src="{{ publication.image }}" alt="" loading="lazy" onerror="this.parentElement.style.display='none'">
      </div>
      {% endif %}
      <div class="home-pub-body">
        <h3 class="home-pub-title">
          {% if publication.doi or publication.url %}<a href="{{ publication.doi | default: publication.url }}" target="_blank" rel="noopener">{{ publication.title }}</a>{% else %}{{ publication.title }}{% endif %}
        </h3>
        <div class="home-pub-authors" title="{{ publication.authors | strip | escape }}">{{ publication.authors | strip }}</div>
        <div class="home-pub-journal">{{ publication.journal }} · {{ publication.year }}</div>
      </div>
    </li>
    {% endfor %}
  </ol>
</section>
{% endif %}
