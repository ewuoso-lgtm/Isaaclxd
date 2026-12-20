# Adding conference records

The Conferences & Scholarly Engagement page reads its map markers, participation entries, and presentation or proceedings links from `_data/conferences.json`. Add only accurate event details and links. Coordinates already listed are approximate city-center points based on the cities provided; replace them with exact venue coordinates if you want the map to show the conference sites.

## Record fields

- `conference`: official conference name.
- `city` and `state`: conference location in the United States.
- `year`: four-digit year.
- `month`: month number from 1 (January) to 12 (December); the list sorts by year and month.
- `status`: `Attended` for completed events or `Upcoming` for future events.
- `presentationTitle`: talk, poster, panel, or proceedings title, when applicable.
- `role`: your role (for example, presenter, panelist, attendee, or organizer).
- `latitude` and `longitude`: decimal coordinates for the map pin. Current entries use approximate city-center coordinates since exact venue addresses were not supplied. Update them to venue coordinates when known; records without coordinates still appear in the lists.
- `materials`: zero or more links to slides, a presentation recording, an abstract, or published proceedings. Each item has a short `label`, a `type`, and an `http://` or `https://` `url`.

## Template (replace every example value before adding)

This is a schema example only; it does not describe an actual conference or presentation.

```json
[
  {
    "conference": "YOUR_CONFERENCE_NAME",
    "city": "YOUR_CITY",
    "state": "YOUR_STATE",
    "year": 2025,
    "month": 10,
    "status": "Attended",
    "presentationTitle": "YOUR_PRESENTATION_TITLE",
    "role": "Your role",
    "latitude": null,
    "longitude": null,
    "materials": [
      {
        "label": "Replace with the actual presentation or proceedings link",
        "type": "Presentation",
        "url": "https://example.com/replace-with-your-material"
      }
    ]
  }
]
```

Use an empty array (`[]`) when there are no verified records. The map displays a pin only when both coordinates are valid U.S. latitude/longitude values. Keep material links public and confirm that you have permission to share them.
