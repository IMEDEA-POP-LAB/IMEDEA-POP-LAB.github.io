---
layout: page
permalink: /people/
description: "Meet our research team and former members of the lab"
title: People
nav: true
nav_order: 2
---

<h2 class="people-section-title">Research team</h2>

<div class="people row">

<!-- Principal Investigators -->
{% if site.data.people.principal_investigators %}
  {% for person in site.data.people.principal_investigators %}
  <div class="person-card">
    <div class="card-body">
      <img src="/assets/img/team/{{ person.image }}" alt="{{ person.name }}" class="profile-image">
      <h5 class="card-title">{{ person.name }}</h5>
  <h6 class="card-subtitle">{{ person.title }}</h6>
      <div class="social-links">
        {% if person.email and person.email != "" %}
        <a href="mailto:{{ person.email }}" class="social-link email">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% else %}
        <a class="social-link email disabled" aria-disabled="true" tabindex="-1">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% endif %}
        {% if person.orcid and person.orcid != "" %}
        <a href="{{ person.orcid }}" class="social-link orcid" target="_blank">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% else %}
        <a class="social-link orcid disabled" aria-disabled="true" tabindex="-1">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% endif %}
        {% if person.imedea and person.imedea != "" %}
        <a href="{{ person.imedea }}" class="social-link imedea" target="_blank">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% else %}
        <a class="social-link imedea disabled" aria-disabled="true" tabindex="-1">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% endif %}
        {% if person.scholar and person.scholar != "" %}
        <a href="{{ person.scholar }}" class="social-link google-scholar" target="_blank">
          <span>🎓</span>
          <span>Google Scholar</span>
        </a>
        {% endif %}
        {% if person.linkedin and person.linkedin != "" %}
        <a href="{{ person.linkedin }}" class="social-link linkedin" target="_blank">
          <span>💼</span>
          <span>LinkedIn</span>
        </a>
        {% endif %}
        {% if person.website and person.website != "" %}
        <a href="{{ person.website }}" class="social-link website" target="_blank">
          <span>🌐</span>
          <span>Website</span>
        </a>
        {% endif %}
      </div>
      <p class="card-text">{{ person.bio }}</p>
    </div>
  </div>
  {% endfor %}
{% endif %}

<!-- Research Scientists -->
{% if site.data.people.research_scientists %}
  {% for person in site.data.people.research_scientists %}
  <div class="person-card">
    <div class="card-body">
      <img src="/assets/img/team/{{ person.image }}" alt="{{ person.name }}" class="profile-image">
      <h5 class="card-title">{{ person.name }}</h5>
  <h6 class="card-subtitle">{{ person.title }}</h6>
      <div class="social-links">
        {% if person.email and person.email != "" %}
        <a href="mailto:{{ person.email }}" class="social-link email">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% else %}
        <a class="social-link email disabled" aria-disabled="true" tabindex="-1">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% endif %}
        {% if person.orcid and person.orcid != "" %}
        <a href="{{ person.orcid }}" class="social-link orcid" target="_blank">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% else %}
        <a class="social-link orcid disabled" aria-disabled="true" tabindex="-1">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% endif %}
        {% if person.imedea and person.imedea != "" %}
        <a href="{{ person.imedea }}" class="social-link imedea" target="_blank">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% else %}
        <a class="social-link imedea disabled" aria-disabled="true" tabindex="-1">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% endif %}
        {% if person.scholar and person.scholar != "" %}
        <a href="{{ person.scholar }}" class="social-link google-scholar" target="_blank">
          <span>🎓</span>
          <span>Google Scholar</span>
        </a>
        {% endif %}
        {% if person.linkedin and person.linkedin != "" %}
        <a href="{{ person.linkedin }}" class="social-link linkedin" target="_blank">
          <span>💼</span>
          <span>LinkedIn</span>
        </a>
        {% endif %}
        {% if person.website and person.website != "" %}
        <a href="{{ person.website }}" class="social-link website" target="_blank">
          <span>🌐</span>
          <span>Website</span>
        </a>
        {% endif %}
      </div>
      <p class="card-text">{{ person.bio }}</p>
    </div>
  </div>
  {% endfor %}
{% endif %}

<!-- Postdocs -->
{% if site.data.people.postdocs %}
  {% for person in site.data.people.postdocs %}
  <div class="person-card">
    <div class="card-body">
      <img src="/assets/img/team/{{ person.image }}" alt="{{ person.name }}" class="profile-image">
      <h5 class="card-title">{{ person.name }}</h5>
  <h6 class="card-subtitle">{{ person.title }}</h6>
      <div class="social-links">
        {% if person.email and person.email != "" %}
        <a href="mailto:{{ person.email }}" class="social-link email">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% endif %}
        {% if person.orcid and person.orcid != "" %}
        <a href="{{ person.orcid }}" class="social-link orcid" target="_blank">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% endif %}
        {% if person.imedea and person.imedea != "" %}
        <a href="{{ person.imedea }}" class="social-link imedea" target="_blank">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% endif %}
        {% if person.scholar and person.scholar != "" %}
        <a href="{{ person.scholar }}" class="social-link google-scholar" target="_blank">
          <span>🎓</span>
          <span>Google Scholar</span>
        </a>
        {% endif %}
        {% if person.linkedin and person.linkedin != "" %}
        <a href="{{ person.linkedin }}" class="social-link linkedin" target="_blank">
          <span>💼</span>
          <span>LinkedIn</span>
        </a>
        {% endif %}
        {% if person.website and person.website != "" %}
        <a href="{{ person.website }}" class="social-link website" target="_blank">
          <span>🌐</span>
          <span>Website</span>
        </a>
        {% endif %}
      </div>
      <p class="card-text">{{ person.bio }}</p>
    </div>
  </div>
  {% endfor %}
{% endif %}

<!-- PhD Students -->
{% if site.data.people.phd_students %}
  {% for person in site.data.people.phd_students %}
  <div class="person-card">
    <div class="card-body">
      <img src="/assets/img/team/{{ person.image }}" alt="{{ person.name }}" class="profile-image">
      <h5 class="card-title">{{ person.name }}</h5>
  <h6 class="card-subtitle">{{ person.title }}</h6>
      <div class="social-links">
        {% if person.email and person.email != "" %}
        <a href="mailto:{{ person.email }}" class="social-link email">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% endif %}
        {% if person.orcid and person.orcid != "" %}
        <a href="{{ person.orcid }}" class="social-link orcid" target="_blank">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% endif %}
        {% if person.imedea and person.imedea != "" %}
        <a href="{{ person.imedea }}" class="social-link imedea" target="_blank">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% endif %}
        {% if person.scholar and person.scholar != "" %}
        <a href="{{ person.scholar }}" class="social-link google-scholar" target="_blank">
          <span>🎓</span>
          <span>Google Scholar</span>
        </a>
        {% endif %}
        {% if person.linkedin and person.linkedin != "" %}
        <a href="{{ person.linkedin }}" class="social-link linkedin" target="_blank">
          <span>💼</span>
          <span>LinkedIn</span>
        </a>
        {% endif %}
        {% if person.website and person.website != "" %}
        <a href="{{ person.website }}" class="social-link website" target="_blank">
          <span>🌐</span>
          <span>Website</span>
        </a>
        {% endif %}
      </div>
      <p class="card-text">{{ person.bio }}</p>
    </div>
  </div>
  {% endfor %}
{% endif %}

<!-- Master's Students -->
{% if site.data.people.master_students %}
  {% for person in site.data.people.master_students %}
  <div class="person-card">
    <div class="card-body">
      <img src="/assets/img/team/{{ person.image }}" alt="{{ person.name }}" class="profile-image">
      <h5 class="card-title">{{ person.name }}</h5>
  <h6 class="card-subtitle">{{ person.title }}</h6>
      <div class="social-links">
        {% if person.email and person.email != "" %}
        <a href="mailto:{{ person.email }}" class="social-link email">
          <span>📧</span>
          <span>Email</span>
        </a>
        {% endif %}
        {% if person.orcid and person.orcid != "" %}
        <a href="{{ person.orcid }}" class="social-link orcid" target="_blank">
          <span>🔗</span>
          <span>ORCID</span>
        </a>
        {% endif %}
        {% if person.imedea and person.imedea != "" %}
        <a href="{{ person.imedea }}" class="social-link imedea" target="_blank">
          <span>🏛️</span>
          <span>IMEDEA</span>
        </a>
        {% endif %}
        {% if person.scholar and person.scholar != "" %}
        <a href="{{ person.scholar }}" class="social-link google-scholar" target="_blank">
          <span>🎓</span>
          <span>Google Scholar</span>
        </a>
        {% endif %}
        {% if person.linkedin and person.linkedin != "" %}
        <a href="{{ person.linkedin }}" class="social-link linkedin" target="_blank">
          <span>💼</span>
          <span>LinkedIn</span>
        </a>
        {% endif %}
        {% if person.website and person.website != "" %}
        <a href="{{ person.website }}" class="social-link website" target="_blank">
          <span>🌐</span>
          <span>Website</span>
        </a>
        {% endif %}
      </div>
      <p class="card-text">{{ person.bio }}</p>
    </div>
  </div>
  {% endfor %}
{% endif %}
</div>

<!-- Alumni -->
{% if site.data.people.alumni and site.data.people.alumni.size > 0 %}
<section class="alumni" aria-labelledby="alumni-title">
  <h2 class="people-section-title" id="alumni-title">Alumni <span class="people-section-count">{{ site.data.people.alumni.size }}</span></h2>
  <ul class="alumni-list">
    {% for person in site.data.people.alumni %}
    <li class="alumni-card">
      <div class="alumni-name">{{ person.name }}</div>
      <div class="alumni-role">{{ person.title }}{% if person.period %} <span class="alumni-years">{{ person.period | replace: " - ", "–" }}</span>{% endif %}</div>
      {% if person.current_position and person.current_position != "" %}
      <div class="alumni-now">Now: {{ person.current_position }}</div>
      {% endif %}
      {% if person.email and person.email != "" %}
      <a class="alumni-contact" href="mailto:{{ person.email }}">{{ person.email }}</a>
      {% endif %}
    </li>
    {% endfor %}
  </ul>
</section>
{% endif %}
