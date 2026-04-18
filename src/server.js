// -------------------- IMPORTS --------------------
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import cookie from "cookie";
import dotenv from "dotenv";

dotenv.config();

// -------------------- APP SETUP --------------------
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

// -------------------- CONSTANTS --------------------
const GOOGLE_CLIENT_ID =
  "132142970338-6ld8snv6gfqttaclhic1rnu749jtbufe.apps.googleusercontent.com";

const JWT_SECRET = "super_secret_jwt_key";

// -------------------- GOOGLE CLIENT --------------------
const googleClient = new OAuth2Client(GOOGLE_CLIENT_ID);

// -------------------- MONGODB ATLAS SETUP --------------------

// 🔥 Use .env (recommended)
const user = process.env.MONGO_USER;
const rawPassword = process.env.MONGO_PASS;
const encodedPass = encodeURIComponent(rawPassword);

// replace with your cluster
const cluster = "cluster0.g0yywja.mongodb.net";

// DB name
const dbName = "authApp";

const MONGO_URI =
  process.env.MONGO_URI ||
  `mongodb+srv://${user}:${encodedPass}@${cluster}/${dbName}?retryWrites=true&w=majority`;

const mongoClient = new MongoClient(MONGO_URI);

// collections
let usersCollection;
let todosCollection;

// -------------------- CONNECT DB --------------------
async function connectDB() {
  try {
    await mongoClient.connect();
    console.log("✅ MongoDB Atlas connected");

    const db = mongoClient.db(dbName);

    usersCollection = db.collection("users");
    todosCollection = db.collection("todos");

  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  }
}

connectDB();

// -------------------- AUTH MIDDLEWARE --------------------
function authMiddleware(req, res, next) {
  const cookies = cookie.parse(req.headers.cookie || "");
  const token = cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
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

// -------------------- GET TODO --------------------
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
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- ADD TASK --------------------
app.post("/todos/:todoname/tasks", authMiddleware, async (req, res) => {
  const { googleId } = req.user;
  const { name } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Task name is required" });
  }

  try {
    const user = await usersCollection.findOne({ googleId });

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
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- DELETE TASK --------------------
app.delete("/todos/:todoname/tasks/:taskId", authMiddleware, async (req, res) => {
  const { todoname, taskId } = req.params;
  const { googleId } = req.user;

  try {
    const user = await usersCollection.findOne({ googleId });

    const todo = await todosCollection.findOne({
      title: todoname,
      userId: user._id
    });

    await todosCollection.updateOne(
      { _id: todo._id },
      { $pull: { tasks: { _id: taskId } } }
    );

    res.json({ success: true });

  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- UPDATE TASK --------------------
app.patch("/todos/:todoname/tasks/:taskId", authMiddleware, async (req, res) => {
  const { taskId } = req.params;
  const { googleId } = req.user;
  const { name } = req.body;

  try {
    const user = await usersCollection.findOne({ googleId });

    await todosCollection.updateMany(
      { userId: user._id, "tasks._id": taskId },
      { $set: { "tasks.$.name": name.trim() } }
    );

    res.json({ _id: taskId, name });

  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- TOGGLE TASK --------------------
app.patch("/todos/:todoname/tasks/:taskId/toggle", authMiddleware, async (req, res) => {
  const { todoname, taskId } = req.params;
  const { googleId } = req.user;

  try {
    const user = await usersCollection.findOne({ googleId });

    const todo = await todosCollection.findOne({
      title: todoname,
      userId: user._id
    });

    const task = todo.tasks.find(t => t._id === taskId);

    const newCompleted = !task.completed;

    await todosCollection.updateOne(
      { _id: todo._id, "tasks._id": taskId },
      { $set: { "tasks.$.completed": newCompleted } }
    );

    res.json({ _id: taskId, completed: newCompleted });

  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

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

// -------------------- GET USER --------------------
app.get("/me", authMiddleware, async (req, res) => {
  try {
    const { googleId } = req.user;

    const user = await usersCollection.findOne(
      { googleId },
      { projection: { _id: 0, name: 1, email: 1, picture: 1 } }
    );

    res.json({ user });

  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- START SERVER --------------------
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});