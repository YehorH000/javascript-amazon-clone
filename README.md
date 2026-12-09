# React E-commerce Project

A full-stack e-commerce web app: browse products, add them to a cart, choose delivery options, place orders and track them.

- **Frontend:** React 19, React Router, Axios, Day.js, built with Vite
- **Backend:** Node.js, Express, Sequelize (SQLite via `sql.js`)
- **Testing:** Vitest, React Testing Library, jsdom

## Features

- Home page with a product grid and "Add to cart"
- Checkout page with cart items, delivery options and payment summary
- Orders page with order history
- Order tracking page
- 404 page

## Project structure

```
.
├── backend/    Express API, database models, images, default data
│   ├── routes/         API routes
│   ├── models/         Sequelize models
│   ├── defaultData/    Seed data
│   └── dist/           Production build of the frontend (generated)
└── frontend/   React app (Vite)
    └── src/
        ├── components/ Shared components (Header)
        ├── pages/      home, checkout, orders, tracking, not-found
        └── utils/      Helpers (e.g. money formatting)
```

## Requirements

- [Node.js](https://nodejs.org/) 22 or newer
- npm

## Getting started

### 1. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API runs on <http://localhost:3000> (override with the `PORT` environment variable).

### 2. Start the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (usually <http://localhost:5173>). Vite proxies `/api` and `/images` requests to the backend on port 3000, so the backend must be running.

## Scripts

### Frontend (`frontend/`)

| Command           | Description                                      |
| ----------------- | ------------------------------------------------ |
| `npm run dev`     | Start the Vite dev server                        |
| `npm run build`   | Build for production into `backend/dist`         |
| `npm run preview` | Preview the production build                     |
| `npm run lint`    | Run ESLint                                       |
| `npx vitest`      | Run the tests                                    |

### Backend (`backend/`)

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm start`     | Start the server                     |
| `npm run dev`   | Start the server with nodemon        |

## Production build

```bash
cd frontend
npm run build      # outputs to backend/dist
cd ../backend
npm start
```

The backend serves the built frontend, so the whole app is available at <http://localhost:3000>.

## API

All routes are prefixed with `/api`.

| Method | Route                       | Description                  |
| ------ | --------------------------- | ---------------------------- |
| GET    | `/products`                 | List products                |
| GET    | `/delivery-options`         | List delivery options        |
| GET    | `/cart-items`               | Get cart items               |
| POST   | `/cart-items`               | Add a product to the cart    |
| PUT    | `/cart-items/:productId`    | Update a cart item           |
| DELETE | `/cart-items/:productId`    | Remove a cart item           |
| GET    | `/orders`                   | List orders                  |
| POST   | `/orders`                   | Create an order from the cart|
| GET    | `/orders/:orderId`          | Get one order                |
| GET    | `/payment-summary`          | Get the cart payment summary |
| POST   | `/reset`                    | Reset the database to defaults |

See [backend/documentation.md](backend/documentation.md) for full details.

## Credits

The backend and design assets come from the [SuperSimpleDev ecommerce-project](https://github.com/SuperSimpleDev/ecommerce-project).
