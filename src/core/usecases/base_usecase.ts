/**
 * src/core/usecases/base_usecase.ts
 * 
 * Abstract base class for all use cases in the domain layer.
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../errors/failures';

export abstract class UseCase<Type, Params> {
  abstract call(params: Params): Promise<Either<Failure, Type>>;
}

export class NoParams {}
