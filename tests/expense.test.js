const request = require("supertest");
const app = require("../src/app");

describe("Smart Expense Tracker API", () => {
  test("GET / should return API status message", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      message: "Smart Expense Tracker API is running",
    });
  });

  test("POST /expenses should create a new expense", async () => {
    const newExpense = {
      title: "Notebook",
      amount: 200,
      category: "Education",
      date: "2026-08-02",
    };

    const response = await request(app).post("/expenses").send(newExpense);

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe(newExpense.title);
    expect(response.body.amount).toBe(newExpense.amount);
    expect(response.body.category).toBe(newExpense.category);
    expect(response.body.date).toBe(newExpense.date);
    expect(response.body.id).toBeDefined();
  });

  test("POST /expenses should reject invalid amount", async () => {
    const response = await request(app).post("/expenses").send({
      title: "Notebook",
      amount: -100,
      category: "Education",
      date: "2026-08-02",
    });

    expect(response.statusCode).toBe(400);
    expect(response.body).toEqual({
      message: "Amount must be a positive number",
    });
  });

  test("GET /expenses should return all expenses", async () => {
    const response = await request(app).get("/expenses");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test("GET /expenses should filter expenses by category", async () => {
    const response = await request(app).get("/expenses?category=Food");

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);

    response.body.forEach((expense) => {
      expect(expense.category).toBe("Food");
    });
  });
});
