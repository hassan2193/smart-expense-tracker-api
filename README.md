# Smart Expense Tracker API

A REST API built with Node.js and Express to manage personal expenses. Data is stored in a local JSON file, and the project includes automated tests using Jest and Supertest.

## Features

- Add an expense
- View all expenses
- Filter expenses by category
- Calculate total expenses (overall and by category)
- Delete an expense
- Input validation
- Automated API tests

## Installation

```bash
npm install
```

## Run the server

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## Run the tests

```bash
npm test
```

## API Endpoints

| Method | Endpoint                        | Description                       |
| ------ | ------------------------------- | --------------------------------- |
| POST   | `/expenses`                     | Add a new expense                 |
| GET    | `/expenses`                     | Get all expenses                  |
| GET    | `/expenses?category=Food`       | Filter expenses by category       |
| GET    | `/expenses/total`               | Get total expenses                |
| GET    | `/expenses/total?category=Food` | Get total expenses for a category |
| DELETE | `/expenses/:id`                 | Delete an expense                 |

## Project Structure

```
smart-expense-tracker-api/
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── data/
│   ├── app.js
│   └── server.js
├── tests/
├── README.md
├── AI_NOTES.md
└── package.json
```

## Tech Stack

- Node.js
- Express
- Jest
- Supertest

## Notes

- Expense data is stored in a local JSON file (`src/data/expenses.json`).
- No external database is required.
- The project follows a layered architecture using routes, controllers, and services.
