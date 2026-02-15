module.exports = function errorMiddleware(err, req, res, next) {
    console.error(err);
  
    if (res.headersSent) return next(err);
  
    return res.status(500).json({
      error: {
        message: "Internal Server Error",
      },
    });
  };
  