// middleware/logger.js
// Custom middleware: logs every request with its status code and time taken.

function logger(req, res, next) {
    const startTime = Date.now();

    // "finish" runs after the response has been sent,
    // so we know the final status code
    res.on("finish", () => {
        const duration = Date.now() - startTime;
        console.log(
            `${new Date().toISOString()}  ${req.method} ${req.originalUrl}  ${res.statusCode}  ${duration}ms`
        );
    });

    // Pass control to the next middleware / route
    next();
}

module.exports = logger;