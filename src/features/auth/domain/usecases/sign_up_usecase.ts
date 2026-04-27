/**
 * src/features/auth/domain/usecases/sign_up_usecase.ts
 */

import { Either } from 'fp-ts/Either';
import { Failure } from '../../../../core/errors/failures';
import { UseCase } from '../../../../core/usecases/base_usecase';
import { UserEntity } from '../entities/user_entity';
import { AuthRepository } from '../repositories/auth_repository';

interface SignUpParams {
  email: string;
  password: string;
  displayName?: string;
}

export class SignUpUseCase extends UseCase<UserEntity, SignUpParams> {
  constructor(private repository: AuthRepository) {
    super();
  }

  async call(params: SignUpParams): Promise<Either<Failure, UserEntity>> {
    return await this.repository.signUp(params.email, params.password, params.displayName);
  }
}
