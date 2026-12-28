# Little Lemon – Table Booking Web Application

A responsive React application for the Little Lemon restaurant. Visitors can explore the restaurant and reserve a table using a validated booking form.

## Features

- Responsive restaurant landing page and navigation.
- Accessible table-booking form with labels and validation.
- Available booking times update when the selected date changes.
- Guest count and occasion selection.
- Confirmation screen after a valid reservation.
- Unit tests for booking-time logic and form behaviour.
- Semantic HTML, keyboard-friendly controls and descriptive feedback.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

1. Download or clone this repository.
2. Open a terminal in the project root (the folder containing `package.json`).
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Run tests

```bash
npm test
```

Run the tests once without watch mode:

```bash
npm run test:run
```

## Create a production build

```bash
npm run build
npm run preview
```

The production-ready files are generated in the `dist/` directory.

## Project structure

```text
little-lemon-capstone/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── little-lemon-logo.svg
│   ├── components/
│   │   ├── BookingForm.jsx
│   │   ├── BookingPage.jsx
│   │   ├── Confirmation.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   └── Specials.jsx
│   ├── test/
│   │   ├── BookingForm.test.jsx
│   │   └── setup.js
│   ├── utils/
│   │   └── booking.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Booking data note

This capstone is a front-end demonstration. Reservations are confirmed in the browser only; no production backend or restaurant booking service is connected. The availability helper simulates available times and can later be replaced with an API integration.

## GitHub submission

Create a new **public** GitHub repository named `little-lemon-capstone`. Upload the contents of this project folder (not the ZIP file itself), commit the files, and copy the repository's HTTPS URL for the Coursera submission.
