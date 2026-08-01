# AI Usage Notes

## Project setup and architecture

### AI-assisted work

- ChatGPT helped plan the Express project structure using separate routes, controllers, services, data, and test folders.
- ChatGPT explained the request flow between `server.js`, `app.js`, routes, controllers, and services.
- Codex CLI generated the initial version of `src/services/expenseService.js`.

### Work I completed and reviewed

- I created the Node.js and Express project and configured the `start` and `test` scripts.
- I created the route, controller, service, and local JSON storage structure.
- I verified the separation of responsibilities between routes, controllers, services, and the data layer.
- I reviewed the Codex-generated service implementation instead of accepting it without changes.
- I manually verified that the service uses asynchronous file operations through `fs/promises`.
- I confirmed that `path.join()` is used so the JSON file path works across operating systems.
- I reviewed the read-modify-write flow used to preserve existing expenses when adding a new one.

### Changes made to AI-generated code

- The original Codex implementation returned an empty array when `expenses.json` contained invalid JSON.
- I changed this behavior because silently treating corrupted data as empty could cause existing data to be overwritten.
- Invalid JSON now throws the clear error: `Expenses data file contains invalid JSON`.
- I added a check to ensure the parsed JSON value is an array.
- I added explicit UTF-8 encoding when writing the JSON file.

### AI suggestions not used

- I did not keep the suggestion to ignore malformed JSON and continue with an empty array because that could hide data corruption and cause data loss.
- I chose local JSON-file persistence rather than in-memory-only storage so expenses remain available after restarting the server.

---

## View all expenses endpoint

### AI-assisted work

- Used Codex CLI to generate the initial implementation of the `getAllExpenses()` service.
- Used ChatGPT to review the generated code and explain why the existing `readExpenses()` helper should be reused.

### Work I completed and reviewed

- Verified that `getAllExpenses()` reuses the existing `readExpenses()` helper instead of duplicating file-reading logic.
- Confirmed that the service returns the complete expense array from the local JSON file.
- Connected the controller to the new service function for handling `GET /expenses` requests.

### Changes made to AI-generated code

- No functional changes were required because the generated implementation was already minimal and correctly reused the existing helper.

### AI suggestions not used

- I did not duplicate the file-reading logic inside `getAllExpenses()` because reusing the helper follows the DRY (Don't Repeat Yourself) principle and keeps future maintenance simpler.

---

## Filter expenses by category

### AI-assisted work

- Used Codex CLI to generate the initial `getExpensesByCategory()` service.
- Used ChatGPT to review the implementation and improve the API design by using a query parameter instead of creating a separate endpoint.

### Work I completed and reviewed

- Verified that the filtering logic reuses the existing `readExpenses()` helper.
- Updated the controller so that a single `GET /expenses` endpoint supports both listing all expenses and filtering by category using `req.query.category`.
- Removed the unnecessary dedicated controller and route for category filtering to keep the API RESTful.
- Tested the endpoint with multiple expense categories to verify that filtering returns only matching results.

### Changes made to AI-generated code

- Replaced the initial separate filtering endpoint with a query-parameter based approach (`GET /expenses?category=Food`) to better follow REST API conventions.

### AI suggestions not used

- I did not keep a separate `/expenses/category` endpoint because filtering is better represented as a query parameter on the existing collection endpoint.

---

## Calculate total expenses

### AI-assisted work

- Used Codex CLI to generate the initial `calculateTotalExpenses()` service implementation.
- Used ChatGPT to review the implementation and explain the use of JavaScript `reduce()` for calculating totals.

### Work I completed and reviewed

- Verified that the service reuses the existing `readExpenses()` helper.
- Confirmed that the total is calculated for all expenses when no category is provided.
- Confirmed that the total is calculated only for matching expenses when a category query parameter is supplied.
- Connected the controller and route to expose the `GET /expenses/total` endpoint.
- Tested both overall totals and category-specific totals with sample data.

### Changes made to AI-generated code

- No functional changes were required after reviewing the generated implementation.

### AI suggestions not used

- I did not create separate implementations for overall totals and category totals because a single function with an optional category parameter keeps the code simpler and avoids duplication.

---

## Delete expense endpoint

### AI-assisted work

- Used Codex CLI to generate the initial `deleteExpense()` service implementation.
- Used ChatGPT to review the implementation and identify a type mismatch between the route parameter and the stored expense ID.

### Work I completed and reviewed

- Verified that the service reuses the existing `readExpenses()` helper.
- Converted the route parameter from a string to a number before comparing expense IDs.
- Confirmed that the updated expense list is written back to the JSON file after deletion.
- Connected the controller and route for the `DELETE /expenses/:id` endpoint.
- Tested both successful deletion and deletion of a non-existent expense.

### Changes made to AI-generated code

- Updated the ID comparison to use `Number(id)` because route parameters are received as strings while stored IDs are numbers.

### AI suggestions not used

- I did not use loose equality (`==`) for comparing IDs because explicit type conversion with strict equality is clearer and less error-prone.

---

## Input validation

### AI-assisted work

- Used Codex CLI to generate the initial validation logic for the add-expense controller.
- Used ChatGPT to review the generated validation and identify an edge case involving `NaN` and infinite numeric values.

### Work I completed and reviewed

- Verified that `title`, `category`, and `date` must be non-empty strings.
- Verified that `amount` must be a positive finite number.
- Tested a valid request and confirmed that it returns HTTP 201.
- Tested an empty title and confirmed that it returns HTTP 400.
- Tested a negative amount and confirmed that it returns HTTP 400.

### Changes made to AI-generated code

- Replaced the original `typeof amount !== "number"` check with `Number.isFinite(amount)` because `NaN` and `Infinity` are also reported as numbers by JavaScript.

### AI suggestions not used

- I did not move validation into the service layer because this validation is directly related to the incoming HTTP request and fits clearly in the controller for this assignment.

---

## Automated testing

### AI-assisted work

- Used ChatGPT to explain how Jest and Supertest work together for API testing.
- Used Codex CLI to generate the initial API test cases.

### Work I completed and reviewed

- Verified the project structure so that `app.js` exports the Express application while `server.js` starts the HTTP server.
- Wrote and organized automated tests inside a single Jest `describe()` block.
- Tested the API status endpoint.
- Tested successful expense creation.
- Tested validation failure for invalid input.
- Tested retrieving all expenses.
- Tested filtering expenses by category.
- Ran the complete test suite using `npm test` and confirmed that all automated API tests passed successfully.

### Changes made to AI-generated code

- Reorganized the generated test cases into a single `describe()` block to improve readability and test reporting.

### AI suggestions not used

- I did not start the HTTP server during automated tests because Supertest can directly test the Express application without calling `app.listen()`, making the tests faster and simpler.
