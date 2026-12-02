export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = "AppError";

    Error.captureStackTrace(this, this.constructor);
  }

  static from({ statusCode, message } : { statusCode: number, message: string }) {
    return new AppError(statusCode, message);
  }
}