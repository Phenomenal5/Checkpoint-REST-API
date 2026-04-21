import mongoose from "mongoose"
import express from "express"
import dotenv from "dotenv"
import User from "./models/User.js"

dotenv.config({ path: "./config/.env" })

const app = express()

// Middleware to read JSON data from request body
app.use(express.json())

const PORT = process.env.PORT || 3000
const { MONGO_URL } = process.env

if (!MONGO_URL) {
  console.error("Missing MONGO_URL in config/.env")
  process.exit(1)
}

// ---------------- ROUTES ----------------

// GET: Return all users
app.get("/users", async (req, res) => {
  try {

    // Find all users in the database
    const users = await User.find()

    res.status(200).json(users)

  } catch (error) {
    res.status(500).json({ message: "Error fetching users" })
  }
})


// POST: Add a new user
app.post("/users", async (req, res) => {
  const {name, email, password} = req.body
  try {

    // Create a new user
    const newUser = await User.create({name, email, password})

    res.status(201).json(newUser)

  } catch (error) {
    res.status(500).json({ message: "Error creating user" })
  }
})


// PUT: Update a user by ID
app.put("/users/:id", async (req, res) => {
  const {name, email} = req.body
  const userId =  req.params.id
  try {
    // Find user by id and update with new data
    const user = await User.findById(userId)

    if(name) user.name = name
    if(email) user.email = email

    await user.save()

    res.status(200).json(user)

  } catch (error) {
    res.status(500).json({ message: "Error updating user" })
  }
})


// DELETE: Remove a user by ID
app.delete("/users/:id", async (req, res) => {
  const userId = req.params.id
  try {

    // Delete the user by id
    await User.findByIdAndDelete(userId)

    res.status(200).json({ message: "User deleted successfully" })

  } catch (error) {
    res.status(500).json({ message: "Error deleting user" })
  }
})


async function startServer() {
  try {
    await mongoose.connect(MONGO_URL)
    console.log("Database connected successfully")

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error("Database connection failed", error)
    process.exit(1)
  }
}

startServer()
