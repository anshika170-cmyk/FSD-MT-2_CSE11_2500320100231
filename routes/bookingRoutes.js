import express from "express";

import {
    createBooking,
    getAllBookings,
    getBookingById,
    getBookingsByCustomer,
    cancelBooking
} from "../controllers/bookingController.js";

const router = express.Router();

// Create booking
router.post("/", createBooking);

// Get all bookings
router.get("/", getAllBookings);

// Get bookings by customer ID
router.get("/customer/:customerId", getBookingsByCustomer);

// Get booking by ID
router.get("/:id", getBookingById);

// Cancel booking
router.put("/:id", cancelBooking);

export default router;