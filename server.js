import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import roomRoutes from "./routes/roomRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import bookingRoutes from "./routes/bookingRoutes.js";
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/bookings", bookingRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Hotel Management System API is Running!");
});

// Room routes
app.use("/api/rooms", roomRoutes);

// Error handling
app.use(errorMiddleware);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();