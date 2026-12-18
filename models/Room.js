import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({

    roomNumber: {
        type: String,
        required: [true, "Room number is required"],
        unique: true,
        trim: true
    },

    roomType: {
        type: String,
        required: [true, "Room type is required"],
        enum: ["Single", "Double", "Deluxe"]
    },

    pricePerNight: {
        type: Number,
        required: [true, "Price per night is required"],
        min: [1, "Price must be greater than zero"]
    },

    capacity: {
        type: Number,
        required: [true, "Room capacity is required"],
        min: [1, "Capacity must be at least 1"],
        validate: {
            validator: Number.isInteger,
            message: "Capacity must be an integer"
        }
    },

    amenities: {
        type: [String],
        default: []
    },

    status: {
        type: String,
        enum: ["Available", "Maintenance"],
        default: "Available"
    }

}, {
    timestamps: { createdAt: true, updatedAt: false }
});

const Room = mongoose.model("Room", roomSchema);

export default Room;