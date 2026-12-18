const errorMiddleware = (err, req, res, next) => {

    console.log(err);

    // Duplicate room number
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Room number already exists"
        });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: Object.values(err.errors).map(
                error => error.message
            )
        });
    }

    // Invalid MongoDB ID
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid room ID"
        });
    }

    // Other errors
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

export default errorMiddleware;