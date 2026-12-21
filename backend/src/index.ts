
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import passport from "passport";
import { loadEnvironment } from "./env";
import prisma from "./db";

import { initPassport } from "./passport"; // contains GoogleStrategy
import authRoute from "./auth/auth";
import gameRoute from "./auth/gameData";
import interactionRoute from "./auth/userInteraction";
import stockfishRouter from "./auth/stockfish";

loadEnvironment();
const app = express();
const isProd = process.env.NODE_ENV === "production";

// Parsing middlewares
app.use(express.json());
app.use(cookieParser());


// CORS first
const allowedOrigins = (process.env.ALLOWED_HOST || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      let isLocalDevelopmentOrigin = false;
      if (process.env.NODE_ENV === "development" && origin) {
        try {
          const { hostname, protocol } = new URL(origin);
          isLocalDevelopmentOrigin =
            protocol === "http:" &&
            ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
        } catch {
          isLocalDevelopmentOrigin = false;
        }
      }

      if (!origin || allowedOrigins.includes(origin) || isLocalDevelopmentOrigin) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: "GET,POST,PUT,DELETE",
  })
);

app.use("/avatars", express.static("public/avatars"));


// Passport initialization (for Google login only)
initPassport();
app.use(passport.initialize());


// Routes
app.use("/auth", authRoute); // includes Google login + JWT token issuing
app.use("/gameData", gameRoute);
app.use("/social", interactionRoute);
app.use("/stockfish",stockfishRouter);

// Health check route
app.get("/", (req, res) => {
  res.send("✅ Backend is live!");
});

// Server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await prisma.$connect();
    console.log("Database connection established.");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to connect to the database:", error);
    await prisma.$disconnect().catch((disconnectError) => {
      console.error("Failed to disconnect Prisma after startup error:", disconnectError);
    });
    process.exitCode = 1;
  }
}

void startServer();
