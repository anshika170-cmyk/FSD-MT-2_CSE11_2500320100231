import Room from "../models/Room.js";

// CREATE ROOM
export const createRoom = async (req, res, next) => {
    try {
        const {
            roomNumber,
            roomType,
            pricePerNight,
            capacity,
            amenities,
            status
        } = req.body;

        const room = await Room.create({
            roomNumber,
            roomType,
            pricePerNight,
            capacity,
            amenities,
            status
        });

        res.status(201).json({
            success: true,
            message: "Room created successfully",
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// GET ALL ROOMS
export const getAllRooms = async (req, res, next) => {
    try {
        const rooms = await Room.find();

        res.status(200).json({
            success: true,
            count: rooms.length,
            data: rooms
        });

    } catch (error) {
        next(error);
    }
};


// GET ROOM BY ID
export const getRoomById = async (req, res, next) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE ROOM
export const updateRoom = async (req, res, next) => {
    try {
        const room = await Room.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
                omitUndefined: true
            }
        );

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room updated successfully",
            data: room
        });

    } catch (error) {
        next(error);
    }
};


// DELETE ROOM
export const deleteRoom = async (req, res, next) => {
    try {
        const room = await Room.findByIdAndDelete(req.params.id);

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Room deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};
export const getRoomByNumber = async (req, res, next) => {
    try {
        const room = await Room.findOne({
            roomNumber: req.params.roomNumber
        });

        if (!room) {
            return res.status(404).json({
                success: false,
                message: "Room number does not exist"
            });
        }

        res.status(200).json({
            success: true,
            data: room
        });

    } catch (error) {
        next(error);
    }
};
export const updateCustomer = async (req, res, next) => {
    try {
        const customer = await Customer.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: customer
        });

    } catch (error) {
        next(error);
    }
};
export const deleteCustomer = async (req, res, next) => {
    try {
        const customer = await Customer.findByIdAndDelete(req.params.id);

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};