---
layout: page
permalink: /publications/
title: Selected Publications
lang: en
alt_lang_url: /zh/publications/
description: <a href="https://scholar.google.com/citations?user=N1GoYCMAAAAJ&hl=en">Full List from Google Scholar Page</a> 
years: [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019]
nav: true
nav_order: 1
home_anchor: publications
---
<!-- _pages/publications.md -->
<div class="publications">

{%- for y in page.years %}
  <h2 class="year">{{y}}</h2>
  {% bibliography -f papers -q @*[year={{y}}]* %}
{% endfor %}

</div>
