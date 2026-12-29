# Utsav — Har Celebration Ki Jagah

Utsav is an event-venue discovery and booking marketplace. This repository contains Milestone 01: the responsive customer homepage and client-side venue search experience.

## Current features

- Responsive React + Vite customer website
- Ivory, maroon and antique-gold visual identity
- Search by city, event date, guest count and budget
- Client-side venue filtering and sorting
- Venue cards with photos, capacity, price and booking mode
- Venue detail quick-view modal
- Enquiry and instant-booking UI entry points
- Mobile navigation

## Tech stack

- React 18
- Vite 6
- Tailwind CSS 3
- Lucide React icons

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    CategoryStrip.jsx
    Footer.jsx
    Header.jsx
    SearchPanel.jsx
    VenueCard.jsx
    VenueModal.jsx
  data/
    venues.js
  pages/
    HomePage.jsx
  App.jsx
  index.css
  main.jsx
```

## Important MVP notes

- Venue data is currently demo data in `src/data/venues.js`.
- Search and filters run in the browser. They are not connected to a database yet.
- Booking and enquiry buttons are UI prototypes; no payment is collected and no reservation is created.
- Before real bookings, implement server-side availability checks, temporary slot holds, atomic booking confirmation, payment-provider webhooks, cancellation rules and owner availability management.
- Demo venue photos use remote Unsplash source URLs. Replace these with verified venue photography before a public launch.

## Next milestone

Build the Express API, MongoDB models, authentication and owner/admin venue management. Then replace the demo venue dataset with API-backed search results.
