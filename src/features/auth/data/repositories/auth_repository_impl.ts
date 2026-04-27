/**
 * src/features/auth/data/repositories/auth_repository_impl.ts
 */

import { Either, left, right } from 'fp-ts/Either';
import { AuthRepository } from '../../domain/repositories/auth_repository';
import { UserEntity } from '../../domain/entities/user_entity';
import { Failure, AuthFailure, ServerFailure } from '../../../../core/errors/failures';
import { AuthRemoteDataSource } from '../datasources/auth_remote_datasource';

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private dataSource: AuthRemoteDataSource) {}

  async signIn(email: string, password: string): Promise<Either<Failure, UserEntity>> {
    try {
      const userModel = await this.dataSource.signIn(email, password);
      return right(userModel.toEntity());
    } catch (error: any) {
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        return left(new AuthFailure('Invalid email or password'));
      }
      return left(new ServerFailure(error.message));
    }
  }

  async signUp(email: string, password: string, displayName?: string): Promise<Either<Failure, UserEntity>> {
    try {
      const userModel = await this.dataSource.signUp(email, password, displayName);
      return right(userModel.toEntity());
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        return left(new AuthFailure('Email already in use'));
      }
      return left(new ServerFailure(error.message));
    }
  }

  async signInWithGoogle(): Promise<Either<Failure, UserEntity>> {
    try {
      const userModel = await this.dataSource.signInWithGoogle();
      return right(userModel.toEntity());
    } catch (error: any) {
      return left(new ServerFailure(error.message));
    }
  }

  async signOut(): Promise<Either<Failure, void>> {
    try {
      await this.dataSource.signOut();
      return right(undefined);
    } catch (error: any) {
      return left(new ServerFailure(error.message));
    }
  }

  async getCurrentUser(): Promise<Either<Failure, UserEntity | null>> {
    try {
      const userModel = await this.dataSource.getCurrentUser();
      return right(userModel ? userModel.toEntity() : null);
    } catch (error: any) {
      return left(new ServerFailure(error.message));
    }
  }

  onAuthStateChanged(callback: (user: UserEntity | null) => void): void {
    this.dataSource.onAuthStateChanged((userModel) => {
      callback(userModel ? userModel.toEntity() : null);
    });
  }
}
