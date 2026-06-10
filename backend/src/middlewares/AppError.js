export default class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // flag to distinguish expected errors
    Error.captureStackTrace(this, this.constructor);
  }
}
