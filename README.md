# Node.js School Management Assignment

This project implements the required APIs using Node.js, Express.js, and MySQL.

## Features

- Add School API: `POST /addSchool`
- List Schools API: `GET /listSchools?latitude=<value>&longitude=<value>`
- Health API: `GET /health`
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

Update `.env` with your MySQL credentials. Replace `DB_PASSWORD=your_mysql_password` with your real password. The app boots without MySQL, but `POST /addSchool` and `GET /listSchools` only work after the database credentials are valid.

3. Create DB and table:

```bash
mysql -u root -p < schema.sql
```

4. Run the server:

```bash
npm run dev
```

Server runs on `http://localhost:3000` by default.

5. Verify locally:

```bash
curl http://localhost:3000/
curl http://localhost:3000/health
curl "http://localhost:3000/listSchools?latitude=12.9611&longitude=77.6387"
```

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
- `postman/School-Management-APIs.postman_environment.json`

Set `baseUrl` in Postman variable:

- Local: `http://localhost:3000`
- Live: `https://your-deployed-api-url`

## Assignment Deliverable Status

### Deliverable 1 - Source code repository with complete API implementation

Status: Completed in this repository.

Includes:

- MySQL schema in `schema.sql`
- Add School API (`POST /addSchool`)
- List Schools API (`GET /listSchools` with proximity sorting)
- Input validation via `express-validator`
- Postman collection under `postman/`

### Deliverable 2 - Live API endpoints accessible for testing

Status: Pending deployment.

Recommended fastest path (Render):

1. Push this repo to GitHub.
2. Create a managed MySQL instance (Railway/Aiven/PlanetScale or existing cloud MySQL).
3. Run `schema.sql` on the live database.
4. Create a Render Web Service from this repository.
5. If Render asks for configuration, use `render.yaml` from this repo.
6. Configure environment variables in Render:
  - `PORT=3000`
  - `DB_HOST`
  - `DB_USER`
  - `DB_PASSWORD`
  - `DB_NAME`
  - `DB_PORT`
7. Build command: `npm install`
8. Start command: `npm start`
9. Verify endpoints:
  - `GET /`
  - `GET /health`
  - `POST /addSchool`
  - `GET /listSchools?latitude=12.9611&longitude=77.6387`

Submission value for deliverable 2 should be your live base URL, for example:

`https://your-service-name.onrender.com`

### Deliverable 3 - Postman collection shared via email or shared link

Status: Collection prepared and documented; share link/email step pending.

Completed in repo:

- Collection file: `postman/School-Management-APIs.postman_collection.json`
- Environment file: `postman/School-Management-APIs.postman_environment.json`
- Includes request payloads and saved example responses (success + validation errors) for both APIs

To finish:

1. Import collection in Postman.
2. Import the environment file.
3. Update `baseUrl` variable to your live URL.
4. Use Postman "Share" to generate a public/team link, or export JSON and email it.

Submission value for deliverable 3 should be that Postman share URL (or confirmation that JSON file was emailed).

## Submission Template

You can paste this directly into the form after deployment/share:

- Deliverable 1: `<your GitHub repository URL>`
- Deliverable 2: `<your live API base URL>`
- Deliverable 3: `<your Postman shared collection URL or note that JSON was emailed>`
