import express from "express";
import session from "express-session";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth";
import profileRoutes from "./routes/profile";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "supersecret",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, //for dev without HTTPS
  })
);
// conect routes
app.use("/api/auth", authRoutes);

app.use("/api/profile", profileRoutes);

// port ebvironment variable or default 8888
const PORT = process.env.PORT || 8888;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
