# Twistable Interface Elements

Interactive prototype with 3D card rotations and REST-driven content updates.

## Features

- Smooth CSS 3D twists on hover and click.
- New data is loaded when a card is twisted.
- REST API powered by Node.js (Express).

## Run

> Requires Node.js 18+.

### Install dependencies

```bash
npm install
npm install --prefix client
npm install --prefix server
```

### Development (both servers)

```bash
npm run dev
```

- Client: http://localhost:5173
- API server: http://localhost:4000

### Run separately

```bash
npm run server
npm run client
```

## API

- `GET /api/items` — list items
- `POST /api/items/:id/refresh` — refresh item on twist
