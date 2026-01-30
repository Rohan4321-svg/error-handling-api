const express = require("express");

const app = express();
app.use(express.json());

/**
 * Fake data
 */
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

/**
 * GET all users
 */
app.get("/users", (req, res) => {
  res.status(200).json(users); // 200 OK
});

/**
 * GET single user by id
 */
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);

  // Invalid id (not a number)
  if (isNaN(id)) {
    return res.status(400).json({
      error: "Invalid user id"
    });
  }

  const user = users.find(u => u.id === id);

  // Not found
  if (!user) {
    return res.status(404).json({
      error: "User not found"
    });
  }

  res.status(200).json(user);
});

/**
 * CREATE user
 */
app.post("/users", (req, res) => {
  const { name } = req.body;

  // Invalid request body
  if (!name || typeof name !== "string") {
    return res.status(400).json({
      error: "Name is required and must be a string"
    });
  }

  const newUser = {
    id: users.length + 1,
    name
  };

  users.push(newUser);

  // Resource created
  res.status(201).json(newUser);
});

/**
 * Global handler for unknown routes
 * (invalid endpoint)
 */
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found"
  });
});

/**
 * Global error handler
 */
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    error: "Internal server error"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

