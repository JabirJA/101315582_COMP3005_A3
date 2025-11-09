# COMP3005 – Assignment 3  
### Database Interaction with PostgreSQL and Application Programming

## Overview
This project demonstrates basic CRUD (Create, Read, Update, Delete) operations using Node.js and PostgreSQL.  
It connects to a database with a `students` table, performs the required operations through an application, and follows the structure outlined in the assignment instructions.

## Project Structure
students-crud/
│
├── db/
│   ├── schema.sql          # Database schema (CREATE TABLE)
│   └── seed.sql            # Initial data insertion
│
├── src/
│   ├── db.js               # PostgreSQL connection using pg + dotenv
│   ├── students.js         # CRUD logic
│   └── demo.js             # Demonstration script running all operations
│
├── .env.example            # Example environment variables (template)
├── .gitignore              # Ignores node_modules, .env, logs
├── package.json            # Node dependencies and scripts
├── README.md               # Documentation


## Setup Instructions

### 1. Requirements
- PostgreSQL (version 13 or higher)
- Node.js (version 18 or higher)
- npm package manager

### 2. Database Setup
Create and seed the `students` table.

# Create the database
createdb students

# Run schema and seed scripts
psql -d students -f db/schema.sql
psql -d students -f db/seed.sql

Verify data:
psql -d students -c "SELECT * FROM students;"

Expected output:
| student_id | first_name | last_name | email | enrollment_date |
|-------------|-------------|-----------|--------|----------------|
| 1 | John | Doe | john.doe@example.com | 2023-09-01 |
| 2 | Jane | Smith | jane.smith@example.com | 2023-09-01 |
| 3 | Jim | Beam | jim.beam@example.com | 2023-09-02 |

### 3. Environment Variables
Create a `.env` file in the project root (use as a guide):

PGHOST=localhost  
PGPORT=5432  
PGDATABASE=students  
PGUSER=jabirabdussalam  
PGPASSWORD=

Leave `PGPASSWORD` blank if your Postgres user does not require a password.

### 4. Install Dependencies
npm install

### 5. Run the Demo Script
npm run demo

This script performs the following operations:
- getAllStudents() – Fetches all student records  
- addStudent() – Adds a new student  
- updateStudentEmail() – Updates an existing student’s email  
- deleteStudent() – Deletes a student record  

All operations are displayed in the terminal, and the changes can be verified in psql.

## Demonstration Video
A short video demonstrating:
1. PostgreSQL schema creation and data seeding  
2. Execution of the demo script (npm run demo)  
3. Verification of changes in pgAdmin

Video Link: https://youtu.be/17au2gf2gDU

## Author
Name: Jabir Jamal Abdussalam  
Course: COMP 3005 – Database Management Systems  
Date: November 2025
