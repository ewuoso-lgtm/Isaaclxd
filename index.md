---
layout: portfolio
title: Home
---

{% capture portfolio_content %}{% include_relative README.md %}{% endcapture %}
{{ portfolio_content | replace: '.md)', '.html)' | markdownify }}
