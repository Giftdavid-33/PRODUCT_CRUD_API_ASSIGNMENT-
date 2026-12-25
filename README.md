# Product CRUD API (Express.js)

A simple Product CRUD API built with Express.js. Products are stored in memory,
so the data resets every time the server restarts.

## Requirements

- Node.js version 18 or newer (download from https://nodejs.org)
- npm (installed automatically with Node.js)

## Install and run

```bash
npm install
npm start
```

For development (auto-restarts when you save changes):

```bash
npm run dev
```

The server runs at http://localhost:3000

## Endpoints

| Method | Endpoint          | Description           |
|--------|-------------------|-----------------------|
| POST   | /products         | Create a product      |
| GET    | /products         | Get all products      |
| GET    | /products/:id     | Get a product by ID   |
| PUT    | /products/:id     | Update a product      |
| DELETE | /products/:id     | Delete a product      |

## Product fields

| Field       | Type    | Required | Notes                     |
|-------------|---------|----------|---------------------------|
| name        | string  | Yes      | Cannot be empty           |
| price       | number  | Yes      | 0 or greater              |
| description | string  | No       | Defaults to empty text    |
| quantity    | integer | No       | 0 or greater, default 0   |

## Sample requests

Create a product:

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 450000, "description": "14 inch", "quantity": 5}'
```

Get all products:

```bash
curl http://localhost:3000/products
```

Get one product:

```bash
curl http://localhost:3000/products/1
```

Update a product:

```bash
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price": 420000}'
```

Delete a product:

```bash
curl -X DELETE http://localhost:3000/products/1
```

## Submission

Repository link: ____________________________ (replace with your GitHub link)
