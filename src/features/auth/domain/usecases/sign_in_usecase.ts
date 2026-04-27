/**
 * src/features/auth/domain/usecases/sign_in_usecase.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { UseCase } from '../../../../core/usecases/base_usecase';
import { UserEntity } from '../entities/user_entity';
import { AuthRepository } from '../repositories/auth_repository';

interface SignInParams {
  email: string;
  password: string;
}

export class SignInUseCase extends UseCase<UserEntity, SignInParams> {
  constructor(private repository: AuthRepository) {
    super();
  }

  async call(params: SignInParams): Promise<Either<Failure, UserEntity>> {
    return await this.repository.signIn(params.email, params.password);
  }
}
