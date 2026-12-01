# دعوتي | Dawati

Luxury animated wedding invitations (Arabic, RTL). Static site, no build step.

- `index.html`: landing page with the animated invitation in a phone
- `invite.html?g=GuestName`: the live envelope opening, then RSVP form
- `dashboard.html`: couple dashboard (guests, RSVP status) and invitation editor

All names, dates and venues are fake sample data. In this preview, data is stored in the browser (localStorage) only. Music: drop an `assets/music.mp3` and add a `<source>` in `invite.html`.

Stack: HTML, CSS, vanilla JS. Fonts: Amiri and Cairo (Google Fonts).

## القوالب / Templates
Four editable luxury templates (`assets/templates.js`): emerald/gold envelope, burgundy velvet curtain, ivory/rose bloom, midnight/silver light-split. Each has its own opening animation, particles, frame and default font. The editor (`dashboard.html`, tab "تعديل الدعوة") changes template, names, text, date, venue, three colors and the font, with a live preview. Settings are stored in the browser (localStorage). `invite.html?t=<id>` previews a template with sample data.
