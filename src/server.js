// -------------------- IMPORTS --------------------
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import cookie from "cookie";

// -------------------- APP SETUP --------------------
const app = express();

app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true               // 🔥 REQUIRED FOR COOKIES
}));

app.use(express.json());

// -------------------- CONSTANTS --------------------
const GOOGLE_CLIENT_ID =
  "132142970338-6ld8snv6gfqttaclhic1rnu749jtbufe.apps.googleusercontent.com";

const JWT_SECRET = "super_secret_jwt_key";

// -------------------- GOOGLE CLIENT --------------------
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

// -------------------- MONGODB SETUP --------------------
const mongoClient = new MongoClient("mongodb://localhost:27017");

let usersCollection;
let todosCollection;

// -------------------- CONNECT DB --------------------
async function connectDB() {
  await mongoClient.connect();
  const db = mongoClient.db("authApp");

  usersCollection = db.collection("users");
  todosCollection = db.collection("todos");

  console.log("✅ MongoDB connected");
}

connectDB().catch(console.error);

// -------------------- AUTH MIDDLEWARE (COOKIE BASED) --------------------
function authMiddleware(req, res, next) {
  const cookies = cookie.parse(req.headers.cookie || "");
  const token = cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { googleId }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// -------------------- GOOGLE AUTH --------------------
app.post("/auth/google", async (req, res) => {


  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ success: false, message: "Token missing" });
  }

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: token,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const userData = {
      googleId: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
    };

    let user = await usersCollection.findOne({ googleId: userData.googleId });

    if (!user) {
      const insertResult = await usersCollection.insertOne(userData);
      const userId = insertResult.insertedId;

      const defaultTodos = ["Day1", "Day3", "Day5", "Day7", "Day10"].map(
        title => ({
          title,
          userId,
          createdAt: new Date(),
          tasks: []
        })
      );

      await todosCollection.insertMany(defaultTodos);
    }

    // 🔐 CREATE JWT
    const appToken = jwt.sign(
      { googleId: userData.googleId },
      JWT_SECRET,
      { expiresIn: "7d" }
    );


    res.setHeader(
      "Set-Cookie",
      cookie.serialize("token", appToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false, 
        maxAge: 60 * 60 * 24 * 7,
        path: "/"
      })
    );

    res.json({
      success: true,
      user: userData
    });

  } catch (error) {
    console.error("❌ Google auth error:", error);
    res.status(401).json({
      success: false,
      message: "Invalid Google token",
    });
  }
});


app.get("/todos/:todoname", authMiddleware, async (req, res) => {
  const { todoname } = req.params;
  const { googleId } = req.user;

  try {
    const user = await usersCollection.findOne({ googleId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const todo = await todosCollection.findOne({
      title: todoname,
      userId: user._id
    });

    if (!todo) return res.status(404).json({ message: "Todo not found" });

    res.json(todo);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- CREATE TASK (GLOBAL) --------------------
app.post("/todos/:todoname/tasks", authMiddleware, async (req, res) => {
  const { googleId } = req.user;
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Task name is required" });
  }

  try {
    const user = await usersCollection.findOne({ googleId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const newTask = {
      _id: Date.now().toString(),
      name: name.trim(),
      completed: false
    };

    await todosCollection.updateMany(
      { userId: user._id },
      { $push: { tasks: newTask } }
    );

    res.status(201).json(newTask);

  } catch (err) {
    console.error("Error adding task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- DELETE TASK (LOCAL) --------------------
app.delete("/todos/:todoname/tasks/:taskId", authMiddleware, async (req, res) => {
  const { todoname, taskId } = req.params;
  const { googleId } = req.user;

  try {
    const user = await usersCollection.findOne({ googleId });
    if (!user) return res.status(404).json({ message: "User not found" });

    const todo = await todosCollection.findOne({
      title: todoname,
      userId: user._id
    });

    if (!todo) return res.status(404).json({ message: "Todo not found" });

    await todosCollection.updateOne(
      { _id: todo._id },
      { $pull: { tasks: { _id: taskId } } }
    );

    res.json({ success: true });

  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- UPDATE TASK NAME (GLOBAL) --------------------
app.patch("/todos/:todoname/tasks/:taskId", authMiddleware, async (req, res) => {
  const { taskId } = req.params;
  const { googleId } = req.user;
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Task name is required" });
  }

  try {
    const user = await usersCollection.findOne({ googleId });
    if (!user) return res.status(404).json({ message: "User not found" });

    await todosCollection.updateMany(
      { userId: user._id, "tasks._id": taskId },
      { $set: { "tasks.$.name": name.trim() } }
    );

    res.json({ _id: taskId, name: name.trim() });

  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- TOGGLE TASK (LOCAL) --------------------
app.patch(
  "/todos/:todoname/tasks/:taskId/toggle",
  authMiddleware,
  async (req, res) => {
    const { todoname, taskId } = req.params;
    const { googleId } = req.user;

    try {
      const user = await usersCollection.findOne({ googleId });
      if (!user) return res.status(404).json({ message: "User not found" });

      const todo = await todosCollection.findOne({
        title: todoname,
        userId: user._id
      });

      if (!todo) return res.status(404).json({ message: "Todo not found" });

      const task = todo.tasks.find(t => t._id === taskId);
      if (!task) return res.status(404).json({ message: "Task not found" });

      const newCompletedValue = !task.completed;

      await todosCollection.updateOne(
        { _id: todo._id, "tasks._id": taskId },
        { $set: { "tasks.$.completed": newCompletedValue } }
      );

      res.json({
        _id: taskId,
        name: task.name,
        completed: newCompletedValue
      });

    } catch (err) {
      console.error("Error toggling task:", err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// -------------------- LOGOUT --------------------
app.post("/logout", (req, res) => {
  res.setHeader(
    "Set-Cookie",
    cookie.serialize("token", "", {
      httpOnly: true,
      maxAge: 0,
      path: "/"
    })
  );


  res.json({ success: true });
});

app.get("/me", authMiddleware, async (req, res) => {
  try {
    const { googleId } = req.user;

    const user = await usersCollection.findOne(
      { googleId },
      { projection: { _id: 0, name: 1, email: 1, picture: 1 } }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ user });
  } catch (err) {
    console.error("Error in /me:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// -------------------- START SERVER --------------------
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
