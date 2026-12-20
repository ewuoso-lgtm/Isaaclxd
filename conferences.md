---
layout: portfolio
title: Conferences & Scholarly Engagement
permalink: /conferences/
conference_map: true
---

# Conferences & Scholarly Engagement

## Introduction

> My academic journey has provided opportunities to engage with scholars, researchers, and practitioners across the United States. This interactive map highlights the academic conferences I have attended, the research I have presented, and the scholarly communities with which I have engaged.

## Interactive Conference Map

Explore conference locations on the map. Select a marker to view the conference name, month, and participation status, or jump to its participation entry. Pins mark approximate city centers because exact venue addresses were not provided.

<div id="conference-map" class="conference-map" role="region" aria-label="Interactive map of conference locations in the United States">
  <p class="conference-map__fallback">The map requires JavaScript. Conference details are also listed below.</p>
</div>
<p id="conference-map-status" class="conference-map__status" role="status" aria-live="polite"></p>
<script type="application/json" id="conference-records">{{ site.data.conferences | jsonify }}</script>

## Conference Participation

<div id="conference-participation-list" class="conference-list">
  <p class="conference-empty">Conference participation details will appear here when records are added.</p>
</div>

## Links to Conference Presentations or Proceedings

<div id="conference-materials" class="conference-list">
  <p class="conference-empty">Presentation and proceedings links will appear here when materials are added to conference records.</p>
</div>
