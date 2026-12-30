
# Assignment 5 - Student Records REST API with MongoDB

## Objective
Build a persistent Student Management REST API using Node.js, Express.js and MongoDB.

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose

## Student Fields
- Name
- Email (Unique)
- Age (Minimum 18)
- Course
- Enrollment Date

## API Routes

| Method | Route | Operation |
|---|---|---|
| POST | /students | Add student |
| GET | /students | Get all students |
| GET | /students?minAge=20 | Filter by age |
| GET | /students/:id | Get student by ID |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Installation

npm install

## Run Project

node server.js

## Database

MongoDB database: studentDB

## Author

Himpari Agarwal
