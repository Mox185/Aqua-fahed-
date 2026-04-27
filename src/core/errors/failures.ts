/**
 * src/core/errors/failures.ts
 * 
 * Base failure classes for Clean Architecture error handling.
 */

export abstract class Failure {
  constructor(public readonly message: string) {}
}

export class ServerFailure extends Failure {
  constructor(message: string = "A server error occurred") {
    super(message);
  }
}

export class AuthFailure extends Failure {
  constructor(message: string = "Authentication failed") {
    super(message);
  }
}

export class CacheFailure extends Failure {
  constructor(message: string = "Cache operation failed") {
    super(message);
  }
}

export class NetworkFailure extends Failure {
  constructor(message: string = "No internet connection") {
    super(message);
  }
}

export class ValidationFailure extends Failure {
  constructor(message: string = "Validation failed") {
    super(message);
  }
}
