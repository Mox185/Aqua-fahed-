/**
 * src/features/auth/data/models/user_model.ts
 */

import { UserEntity } from '../../domain/entities/user_entity';
import { User as FirebaseUser } from 'firebase/auth';

export class UserModel implements UserEntity {
  constructor(
    public uid: string,
    public email: string | null,
    public displayName: string | null,
    public photoURL: string | null,
    public emailVerified: boolean
  ) {}

  static fromFirebase(user: FirebaseUser): UserModel {
    return new UserModel(
      user.uid,
      user.email,
      user.displayName,
      user.photoURL,
      user.emailVerified
    );
  }

  toEntity(): UserEntity {
    return {
      uid: this.uid,
      email: this.email,
      displayName: this.displayName,
      photoURL: this.photoURL,
      emailVerified: this.emailVerified,
    };
  }
}
