const express = require("express");
const bodyParser = require("body-parser");
const app = express();

// Middleware
app.use(bodyParser.json());

// Hardcoded user details

// Login endpoint
app.post("/login", (req, res) => {
  const { username, password, role } = req.body;

  console.log("Request Body:", req.body); // Debug: Log incoming request

  // Find matching user
  const user = users.find(
    (u) =>
      u.username === username &&
      u.password === password &&
      u.role === role
  );

  if (user) {
    res.json({ success: true, message: `Welcome, ${user.role}!` });
  } else {
    console.warn("Invalid credentials!"); // Debug: Log invalid login
    res.status(401).json({ success: false, message: "Invalid credentials!" });
  }
});

// Start the server
const port = 3003; // You can change the port if needed
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
