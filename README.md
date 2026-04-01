# Node.js School Management Assignment

This project implements the required APIs using Node.js, Express.js, and MySQL.

## Features

- Add School API: `POST /addSchool`
- List Schools API: `GET /listSchools?latitude=<value>&longitude=<value>`
- Input validation with `express-validator`
- Proximity sorting using Haversine distance formula

## Project Structure

```
.
├── postman/
│   └── School-Management-APIs.postman_collection.json
├── schema.sql
├── src/
│   ├── app.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── schoolController.js
│   ├── routes/
│   │   └── schoolRoutes.js
│   ├── utils/
│   │   └── distance.js
│   └── validators/
│       └── schoolValidator.js
└── .env.example
```

## Prerequisites

- Node.js v18+
- MySQL 8+

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env
```

Update `.env` with your MySQL credentials.

3. Create DB and table:

```bash
mysql -u root -p < schema.sql
```

4. Run the server:

```bash
npm run dev
```

Server runs on `http://localhost:3000` by default.

## API Documentation

### 1. Add School

- Endpoint: `POST /addSchool`
- Request Body:

```json
{
  "name": "Green Valley High School",
  "address": "12 MG Road, Bengaluru",
  "latitude": 12.9716,
  "longitude": 77.5946
}
```

- Success Response (`201`):

```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Green Valley High School",
    "address": "12 MG Road, Bengaluru",
    "latitude": 12.9716,
    "longitude": 77.5946
  }
}
```

- Validation Error (`400`):

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "name is required"
    }
  ]
}
```

### 2. List Schools

- Endpoint: `GET /listSchools?latitude=12.9611&longitude=77.6387`

- Success Response (`200`):

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "name": "Green Valley High School",
      "address": "12 MG Road, Bengaluru",
      "latitude": 12.9716,
      "longitude": 77.5946,
      "distanceKm": 4.65
    }
  ]
}
```

## Deployment Options

Use any platform that supports Node.js with environment variables:

- Render
- Railway
- Cyclic
- Fly.io

Make sure to set the environment variables in the hosting dashboard:

- `PORT`
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`

## Postman

Import the collection from:

- `postman/School-Management-APIs.postman_collection.json`

Set `baseUrl` in Postman variable:

- Local: `http://localhost:3000`
- Live: `https://your-deployed-api-url`
