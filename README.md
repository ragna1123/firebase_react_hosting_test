# firebase_react_hosting_test

React + TypeScript + Vite project for Firebase Hosting.

## Setup

```sh
npm install
```

The current UI runs with local dummy profile data for screen and CRUD checks.
Firestore connection helpers are included for the next integration step.

When connecting Firestore, copy `.env.example` to `.env` and set the Firebase
web app values.

```sh
cp .env.example .env
```

The app reads and writes profile cards from the `profiles` collection in
Cloud Firestore.

For local browsing through Tailscale or another hostname, set a comma-separated
allowlist in `.env`.

```sh
VITE_ALLOWED_HOSTS=your-local-hostname.example
```

## Development

```sh
npm run dev
```

The development server usually starts at `http://localhost:5173`.

## Build

```sh
npm run build
```

The production files are generated in `dist/`.

## Lint

```sh
npm run lint
```
