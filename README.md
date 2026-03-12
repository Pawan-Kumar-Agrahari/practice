# 🏥 Hospital Management API

A robust, production-grade REST API backend tailored for Hospital Management Systems. It facilitates comprehensive patient record administration including registration, status tracking, and specialized search functionality.

## 🔗 Live Link: https://old-hospital-crud-api.onrender.com/api-docs/

## 🚀 Features

* **ES6 Modules Strategy**: Built utilizing modern `import/export` JavaScript modules.
* **Database Agnosticism**: Standardized configurations leveraging `mongodb` and `mongoose`.
* **Central Error Handling**: Implements `ApiError` class throwing formatted HTTP JSON wrappers, bypassing standard Node crashes.
* **Async Wrappers**: Wraps all controller promises safely preventing unhandled rejections via `asyncHandler`.
* **API Documentation**: Pre-configured automatic Swagger documentation UI tracking all endpoint structures.

---

## 📦 Setup & Installation

### 1. Requirements
* [Node.js](https://nodejs.org/) (v16.x or newer)
* [MongoDB](https://www.mongodb.com/try/download/community) (Local instance or Atlas Cluster)

### 2. Configure Environment variables
Create a `.env` file in the root directory duplicating the variables:
```env
PORT=8000
MONGODB_URI=YOUR_MONGO_DB_URI
CORS_ORIGIN=*
NODE_ENV=development
```

### 3. Install packages
Install the required packages using your preferred manager:
```bash
npm install
```

### 4. Run Locally
During standard development:
```bash
npm run dev
```

---

## 🗂 API Reference 

You can interactively test the REST API endpoints directly via [the automatic Swagger Interface:](http://localhost:8000/api-docs/)
`http://localhost:8000/api-docs/`

Alternatively, utilize standard Postman/cURL sequences:

| Method | Endpoint                        | Requirements / Query    | Expected Action                 |
| :----: | ------------------------------- | :---------------------- | :------------------------------ |
| POST   | `/api/v1/patients`              | Body (Full Registration)| Registers a new patient.        |
| GET    | `/api/v1/patients`              | None                    | Returns all admitted patients.  |
| GET    | `/api/v1/patients/search`       | Query `?name={query}`   | Fuzzy search by Name / Disease. |
| GET    | `/api/v1/patients/:id`          | Param `id`              | Retrieve exact patient by ID.   |
| PUT    | `/api/v1/patients/:id`          | Param `id` + Body       | Updates specific patient info.  |
| DELETE | `/api/v1/patients/:id`          | Param `id`              | Permanently discharge/delete.   |
| GET    | `/api/v1/healthcheck`           | None                    | Verifies the API is online.     |

---

## 📋 Schema Design (Patient)

A Patient document requires strict fields ensuring comprehensive hospital logs:

* **`fullName`** - String (Required)
* **`email`** - String (Required, Unique Identifier)
* **`phoneNumber`** - String (Required)
* **`age`** - Number (Required, Positives Only)
* **`gender`** - Enum `["Male", "Female", "Other"]`
* **`disease`** - String (Required)
* **`doctorAssigned`** - String (Required)
* **`admissionDate`** - Default `Date.now()`
* **`roomNumber`** - String (Optional)
* **`patientType`** - Enum `["Inpatient", "Outpatient"]`
* **`status`** - Enum `["Admitted", "Discharged"]` (Default: Admitted)
