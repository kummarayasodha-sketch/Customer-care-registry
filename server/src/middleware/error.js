export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  let status = error.status || 500;
  let message = error.message || "Internal server error";
  if (error.name === "ValidationError") { status = 400; message = Object.values(error.errors).map((item) => item.message).join(", "); }
  if (error.code === 11000) { status = 409; message = `${Object.keys(error.keyValue)[0]} already exists`; }
  if (error.name === "CastError") { status = 400; message = "Invalid resource identifier"; }
  res.status(status).json({ success: false, message, ...(process.env.NODE_ENV === "development" ? { stack: error.stack } : {}) });
}
