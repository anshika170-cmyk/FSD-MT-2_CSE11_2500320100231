import Booking from "../models/Booking.js";
import Customer from "../models/Customer.js";
import Room from "../models/Room.js";
import mongoose from "mongoose";

// 1. CREATE ROOM BOOKING
export const createBooking = async (req, res, next) => {
    try {
        const {
            customerId,
            roomId,
            checkInDate,
            checkOutDate,
            numberOfGuests
        } = req.body;

        // Check customer ID
        if (!mongoose.Types.ObjectId.isValid(customerId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid customer ID"
            });
        }

        // Check room ID
        if (!mongoose.Types.ObjectId.isValid(roomId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid room ID"
            });
        }

        // Find customer
        const customer = await Customer.findById(customerId);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        // Find room
        const room = await Room.findById(roomId);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        // Check room status
        if (room.status !== "Available") {
            return res.status(400).json({
                success: false,
                message: "Room is under maintenance"
            });
        }

        // Validate dates
        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);

        if (
            !checkInDate ||
            !checkOutDate ||
            isNaN(checkIn.getTime()) ||
            isNaN(checkOut.getTime())
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid check-in and check-out dates are required"
            });
        }

        if (checkIn >= checkOut) {
            return res.status(400).json({
                success: false,
                message: "Check-out date must be after check-in date"
            });
        }

        // Validate number of guests
        if (
            !Number.isInteger(numberOfGuests) ||
            numberOfGuests < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Number of guests must be a positive integer"
            });
        }

        if (numberOfGuests > room.capacity) {
            return res.status(400).json({
                success: false,
                message: "Number of guests exceeds room capacity"
            });
        }

        // Check overlapping bookings
        const existingBooking = await Booking.findOne({
            roomId: roomId,
            bookingStatus: "Confirmed",
            checkInDate: { $lt: checkOut },
            checkOutDate: { $gt: checkIn }
        });

        if (existingBooking) {
            return res.status(409).json({
                success: false,
                message: "Room is already booked for these dates"
            });
        }

        // Calculate total nights
        const millisecondsPerDay = 24 * 60 * 60 * 1000;

        const totalNights = Math.ceil(
            (checkOut - checkIn) / millisecondsPerDay
        );

        // Calculate total amount
        const totalAmount = totalNights * room.pricePerNight;

        // Create booking
        const booking = await Booking.create({
            customerId,
            roomId,
            checkInDate: checkIn,
            checkOutDate: checkOut,
            numberOfGuests,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Room booked successfully",
            data: booking
        });

    } catch (error) {
        next(error);
    }
};