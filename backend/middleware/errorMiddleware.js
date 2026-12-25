const errorMiddleware = (err, req, res, next) => {

    console.error(err.message);

    const statusCode =
        err.name === "CastError" ||
        err.name === "ValidationError"
            ? 400
            : 400;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Something went wrong"
    });
};

module.exports = errorMiddleware;