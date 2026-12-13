---
layout: page
permalink: /zh/repositories/
title: 代码
lang: zh
alt_lang_url: /repositories/
description: 精选公开仓库
nav: true
nav_order: 3
home_anchor: code
---

{% if site.data.repositories.github_repos %}
<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo.html repository=repo %}
  {% endfor %}
</div>
{% endif %}
