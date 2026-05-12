# Job Tracker API

A REST API for tracking job applications, built with Node.js and Express. This project was built as part of a professional development assignment to demonstrate automated testing skills using Jest and Supertest.

## What It Does

This API allows you to manage job applications by storing and retrieving records with a company name, role, and application status. It supports full CRUD operations:

- Add a job application
- View all job applications
- View a single job application by ID
- Update a job application's status
- Delete a job application

## Skill Demonstrated

This project was built to address a gap identified through job description research: **automated testing**. All five endpoints are covered by integration tests written with Jest and Supertest, including both happy path and error handling scenarios.

## Technologies Used

- Node.js
- Express
- Jest
- Supertest

## Getting Started

### Prerequisites

- Node.js v18 or higher

### Installation

```bash
git clone https://github.com/edgaroj52218/job-tracker-api.git
cd job-tracker-api
npm install
```

### Running the Server

```bash
npm start
```

The server will run on `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /jobs | Add a new job application |
| GET | /jobs | Get all job applications |
| GET | /jobs/:id | Get a single job application |
| PUT | /jobs/:id | Update a job application |
| DELETE | /jobs/:id | Delete a job application |

### Example Request

```bash
curl -X POST http://localhost:3000/jobs \
  -H "Content-Type: application/json" \
  -d '{"company": "WebMD", "role": "Associate Engineer"}'
```

### Example Response

```json
{
  "id": 1,
  "company": "WebMD",
  "role": "Associate Engineer",
  "status": "applied"
}
```

## Running the Tests

```bash
npm test
```

Expected output: 9 tests passing across 5 endpoint groups.

## Why This Project

Through analysis of real job descriptions for Software Engineer and Full Stack Developer roles, automated testing was identified as a skill not represented in my existing project portfolio. This project was scoped specifically to demonstrate that skill in a focused, professional way.