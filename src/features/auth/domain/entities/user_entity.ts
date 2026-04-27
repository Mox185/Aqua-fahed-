/**
 * src/features/auth/domain/entities/user_entity.ts
 */

export interface UserEntity {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
}
