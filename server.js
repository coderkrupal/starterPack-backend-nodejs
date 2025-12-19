const express = require("express")
const db = require('./db')
const personroutes = require("./routes/Personroute")
const menuroutes = require('./routes/Menuroute')
require('dotenv').config();
const bodyParser = require('body-parser'); // Import body-parser
const app = express();
 

const  PORT = process.env.PORT || 3000;

// Middleware to read JSON
app.use(express.json());
app.use(bodyParser.json());

// Sample in-memory data
let users = [
  { id: 1, name: "Krupal", role: "Developer" },
  { id: 2, name: "Alex", role: "Tester" }
];


// 🔹 GET - Home
app.get("/", (req, res) => {
  res.send("Postman Practice API is running 🚀");
});

// 🔹 GET - All users
app.get("/users", (req, res) => {
  res.json(users);
});

// 🔹 GET - Single user by ID
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  user ? res.json(user) : res.status(404).json({ message: "User not found" });
});

app.use('/person', personroutes)

app.use('/menu', menuroutes)

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
