# Smart Job Portal System

A starter Node.js job portal system built with Express and a lightweight front-end.

## Features

- Job listing and searchs
- Job creation and application flow
- Basic user registration and login flow
- Simple static front-end to interact with the API

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm run dev
```

3. Open `public/index.html` in a browser or visit `http://localhost:4000` if served from the root.

## API Endpoints

- `GET /api/health`
- `GET /api/jobs`
- `GET /api/jobs/:id`
- `POST /api/jobs`
- `POST /api/jobs/:id/apply`
- `POST /api/users/register`
- `POST /api/users/login`
- `GET /api/users/profile?userId=...`

## Notes

This starter app uses in-memory data and is designed for local development and prototype use. For production, add persistent storage, authentication, and validation.
