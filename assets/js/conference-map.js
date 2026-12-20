(function () {
  "use strict";

  const recordsNode = document.getElementById("conference-records");
  const mapNode = document.getElementById("conference-map");
  const statusNode = document.getElementById("conference-map-status");
  const participationNode = document.getElementById("conference-participation-list");
  const materialsNode = document.getElementById("conference-materials");
  if (!recordsNode || !mapNode || !participationNode || !materialsNode) return;

  let records;
  try {
    records = JSON.parse(recordsNode.textContent || "[]");
    if (!Array.isArray(records)) records = [];
  } catch (error) {
    records = [];
  }

  const text = (value) => typeof value === "string" ? value.trim() : "";
  const year = (value) => {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1000 && number <= 9999 ? number : null;
  };
  const month = (value) => {
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 && number <= 12 ? number : null;
  };
  const dateLabel = (record) => {
    const monthNumber = month(record.month);
    const yearNumber = year(record.year);
    if (!yearNumber) return "";
    if (!monthNumber) return String(yearNumber);
    return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" })
      .format(new Date(Date.UTC(yearNumber, monthNumber - 1, 1)));
  };
  const safeUrl = (value) => {
    try {
      const url = new URL(value, window.location.href);
      return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
    } catch (error) {
      return "";
    }
  };
  const locationLabel = (record) => [text(record.city), text(record.state)].filter(Boolean).join(", ");
  const materialsFor = (record) => Array.isArray(record.materials)
    ? record.materials.map((item) => ({
        label: text(item && item.label),
        type: text(item && item.type) || "Resource",
        url: safeUrl(item && item.url)
      })).filter((item) => item.label && item.url)
    : [];
  const indexed = records.map((record, index) => ({ record: record || {}, index }))
    .filter(({ record }) => text(record.conference))
    .sort((a, b) => (year(a.record.year) || 0) - (year(b.record.year) || 0)
      || (month(a.record.month) || 0) - (month(b.record.month) || 0));

  const make = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  };
  const addLink = (parent, label, href, className) => {
    const link = make("a", className, label);
    link.href = href;
    parent.appendChild(link);
    return link;
  };

  participationNode.replaceChildren();
  if (!indexed.length) {
    participationNode.appendChild(make("p", "conference-empty", "Conference participation details will appear here when records are added."));
  } else {
    indexed.forEach(({ record, index }) => {
      const article = make("article", "conference-entry");
      article.id = "conference-record-" + index;
      const heading = make("h3", "", text(record.conference));
      const date = dateLabel(record);
      if (date) heading.appendChild(document.createTextNode(" — " + date));
      article.appendChild(heading);
      const details = make("dl", "conference-entry__details");
      const place = locationLabel(record);
      const presentation = text(record.presentationTitle);
      const role = text(record.role);
      const status = text(record.status);
      [[ "When", dateLabel(record) ], [ "Status", status ], [ "Location", place ], [ "Presentation", presentation ], [ "Role", role ]].forEach(([label, value]) => {
        if (!value) return;
        details.appendChild(make("dt", "", label));
        details.appendChild(make("dd", "", value));
      });
      if (details.children.length) article.appendChild(details);
      if (materialsFor(record).length) {
        addLink(article, "View related materials", "#conference-material-" + index, "conference-entry__materials-link");
      }
      participationNode.appendChild(article);
    });
  }

  materialsNode.replaceChildren();
  const materialEntries = indexed.filter(({ record }) => materialsFor(record).length);
  if (!materialEntries.length) {
    materialsNode.appendChild(make("p", "conference-empty", "Presentation and proceedings links will appear here when materials are added to conference records."));
  } else {
    materialEntries.forEach(({ record, index }) => {
      const article = make("article", "conference-entry conference-entry--materials");
      article.id = "conference-material-" + index;
      const title = text(record.conference) + (year(record.year) ? " (" + year(record.year) + ")" : "");
      article.appendChild(make("h3", "", title));
      const place = locationLabel(record);
      if (place) article.appendChild(make("p", "conference-entry__location", place));
      const list = make("ul", "conference-materials-list");
      materialsFor(record).forEach((material) => {
        const item = make("li");
        item.appendChild(make("span", "conference-materials-list__type", material.type + ": "));
        addLink(item, material.label, material.url);
        list.appendChild(item);
      });
      article.appendChild(list);
      materialsNode.appendChild(article);
    });
  }

  const coordinates = indexed.filter(({ record }) => {
    const lat = Number(record.latitude);
    const lng = Number(record.longitude);
    return Number.isFinite(lat) && Number.isFinite(lng) && lat >= 18 && lat <= 72 && lng >= -180 && lng <= -60;
  });

  if (typeof window.L === "undefined") {
    mapNode.replaceChildren(make("p", "conference-map__fallback", "The interactive map could not load. Conference participation and materials are listed below."));
    if (statusNode) statusNode.textContent = "Map library unavailable; use the conference lists below.";
    return;
  }

  mapNode.replaceChildren();
  const map = window.L.map(mapNode, { scrollWheelZoom: false }).setView([39.5, -98.35], 4);
  window.L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  }).addTo(map);

  coordinates.forEach(({ record, index }) => {
    const marker = window.L.marker([Number(record.latitude), Number(record.longitude)], {
      title: text(record.conference) + (year(record.year) ? " (" + year(record.year) + ")" : ""),
      alt: "Conference location: " + text(record.conference)
    }).addTo(map);
    const popup = document.createElement("div");
    const date = dateLabel(record);
    const title = make("strong", "", text(record.conference) + (date ? " — " + date : ""));
    popup.appendChild(title);
    const place = locationLabel(record);
    if (place) popup.appendChild(make("p", "", place));
    if (text(record.status)) popup.appendChild(make("p", "conference-map__marker-status", text(record.status)));
    if (text(record.presentationTitle)) popup.appendChild(make("p", "", text(record.presentationTitle)));
    if (text(record.role)) popup.appendChild(make("p", "", text(record.role)));
    const jump = make("a", "", "View participation details");
    jump.href = "#conference-record-" + index;
    popup.appendChild(jump);
    marker.bindPopup(popup);
  });
  if (coordinates.length > 1) {
    const bounds = window.L.latLngBounds(coordinates.map(({ record }) => [Number(record.latitude), Number(record.longitude)]));
    map.fitBounds(bounds, { padding: [24, 24], maxZoom: 5 });
  } else if (coordinates.length === 1) {
    map.setView([Number(coordinates[0].record.latitude), Number(coordinates[0].record.longitude)], 5);
  }

  if (statusNode) {
    if (!indexed.length) {
      statusNode.textContent = "No conference locations are listed yet. Add verified conference records and coordinates to show map markers.";
    } else if (!coordinates.length) {
      statusNode.textContent = "No mapped locations yet. Add verified U.S. latitude and longitude coordinates to conference records; all conference details remain available below.";
    } else if (coordinates.length < indexed.length) {
      statusNode.textContent = coordinates.length + " conference location(s) shown. Add verified coordinates for the remaining records.";
    } else {
      statusNode.textContent = coordinates.length + " conference location(s) shown. City-center pins are approximate; select a marker for details.";
    }
  }
})();
