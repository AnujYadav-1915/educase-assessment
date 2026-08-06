# School Management API

Node.js & Express API for adding schools and finding nearby schools based on user coordinates.

## Tech Stack
- **Node.js** & **Express**
- **MySQL** (`mysql2` connection pool)
- **express-validator** for request payload validation

---

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Setup `.env` file:
   Create a `.env` file in the root directory (refer to `.env.example`):
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_management
   DB_PORT=3306
   ```

3. Import database schema:
   ```bash
   mysql -u root -p < schema.sql
   ```

4. Run the application:
   ```bash
   # Development mode with nodemon
   npm run dev

   # Production mode
   npm start
   ```

---

## API Endpoints

### 1. Add School
* **URL**: `/addSchool`
* **Method**: `POST`
* **Body**:
  ```json
  {
    "name": "City Public School",
    "address": "123 Main Street, Sector 15",
    "latitude": 28.6139,
    "longitude": 77.2090
  }
  ```
* **Success Response (201)**:
  ```json
  {
    "message": "School added successfully",
    "schoolId": 1
  }
  ```

### 2. List Schools (Sorted by Proximity)
* **URL**: `/listSchools?latitude=28.6100&longitude=77.2000`
* **Method**: `GET`
* **Query Params**:
  * `latitude` (required, float)
  * `longitude` (required, float)
* **Success Response (200)**:
  ```json
  [
    {
      "id": 1,
      "name": "City Public School",
      "address": "123 Main Street, Sector 15",
      "latitude": 28.6139,
      "longitude": 77.2090,
      "distance": 0.98
    }
  ]
  ```

---

## Postman Collection
Postman collection and environment files are available in the `postman/` folder.

