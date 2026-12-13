---
layout: page
title: Projects
permalink: /projects/
lang: en
alt_lang_url: /zh/projects/
description: 
nav: true
nav_order: 2
home_anchor: projects
display_categories: 
horizontal: false
---

<!-- pages/projects.md -->
{%- assign lang = page.lang | default: site.default_lang | default: 'en' -%}
<div class="projects">
{%- if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {%- for category in page.display_categories %}
  <h2 class="category">{{ category }}</h2>
  {%- assign categorized_projects = site.projects | where: "category", category | where: "lang", lang -%}
  {%- assign sorted_projects = categorized_projects | sort: "importance" %}
  {% include project_list.html projects=sorted_projects %}
  {% endfor %}

{%- else -%}
<!-- Display projects without categories -->
  {%- assign sorted_projects = site.projects | where: "lang", lang | sort: "importance" -%}
  {% include project_list.html projects=sorted_projects %}
{%- endif -%}
</div>
