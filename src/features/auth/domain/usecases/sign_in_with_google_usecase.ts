/**
 * src/features/auth/domain/usecases/sign_in_with_google_usecase.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { UseCase } from '../../../../core/usecases/base_usecase';
import { UserEntity } from '../entities/user_entity';
import { AuthRepository } from '../repositories/auth_repository';

export class SignInWithGoogleUseCase extends UseCase<UserEntity, void> {
  constructor(private repository: AuthRepository) {
    super();
  }

  async call(): Promise<Either<Failure, UserEntity>> {
    return await this.repository.signInWithGoogle();
  }
}
