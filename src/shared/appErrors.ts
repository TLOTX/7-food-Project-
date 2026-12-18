export class AppError extends Error {
  status: number;
  details?: unknown;
  

  constructor(message: string, status = 400, details?: unknown) {
    super(message); // the normal Error message
    this.status = status; // 404, 401, 409 ...
    this.details = details; // for example a list of bad form fields
  }
}

// INHERITANCE: each child "is an" AppError. It only fixes the status code
// and writes a friendly default message, so the rest of the code stays short.
// The error handler treats all of them the same way, because they ARE AppErrors.

export class BadRequestError extends AppError {
  constructor(message = 'Bad request') {
    super(message, 400); // 400 = the request itself does not make sense
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Please log in first') {
    super(message, 401); // 401 = we do not know who you are
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'You are not allowed to do this') {
    super(message, 403); // 403 = we know who you are, but the answer is no
  }
}

export class NotFoundError extends AppError {
  constructor(what = 'Resource') {
    super(`${what} not found`, 404); // new NotFoundError('Product') -> "Product not found"
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Conflict') {
    super(message, 409); // 409 = this clashes with the current state of things
  }
}

export class ValidationError extends AppError {
  constructor(details: unknown) {
    super('Validation failed', 422, details); // 422 = the data you sent is not acceptable
  }
}

export class TooManyRequestsError extends AppError {
  constructor(message = 'Too many requests. Please wait a moment.') {
    super(message, 429);
  }
}