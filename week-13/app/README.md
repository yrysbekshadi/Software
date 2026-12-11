# Smart Campus Room Availability Checker (Week 13)

This app is the Week 12 React + TypeScript Smart Campus availability checker, copied without changing its booking rules.

## Requirements
- Node.js 18 or newer
- npm

## Setup
From this folder (`week-13/app/`), install the dependencies:

```bash
npm install
```

## Tests
Run the Vitest suite:

```bash
npx vitest run
```

The equivalent package script is `npm test`.

## Development and build
Start the Vite development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

The demo uses fictional Room A-101 data only. Existing bookings B1 (10:00–11:00) and B2 (14:00–15:00) are fixed and must not be changed by an availability check.
