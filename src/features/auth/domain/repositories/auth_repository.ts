/**
 * src/features/auth/domain/repositories/auth_repository.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { UserEntity } from '../entities/user_entity';

export interface AuthRepository {
  signIn(email: string, password: string): Promise<Either<Failure, UserEntity>>;
  signUp(email: string, password: string, displayName?: string): Promise<Either<Failure, UserEntity>>;
  signInWithGoogle(): Promise<Either<Failure, UserEntity>>;
  signOut(): Promise<Either<Failure, void>>;
  getCurrentUser(): Promise<Either<Failure, UserEntity | null>>;
  onAuthStateChanged(callback: (user: UserEntity | null) => void): void;
}
