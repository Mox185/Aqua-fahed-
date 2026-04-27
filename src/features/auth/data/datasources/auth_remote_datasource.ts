/**
 * src/features/auth/data/datasources/auth_remote_datasource.ts
 */

import { 
  Auth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  User as FirebaseUser
} from 'firebase/auth';
import { UserModel } from '../models/user_model';

export interface AuthRemoteDataSource {
  signIn(email: string, password: string): Promise<UserModel>;
  signUp(email: string, password: string, displayName?: string): Promise<UserModel>;
  signInWithGoogle(): Promise<UserModel>;
  signOut(): Promise<void>;
  getCurrentUser(): Promise<UserModel | null>;
  onAuthStateChanged(callback: (user: UserModel | null) => void): void;
}

export class AuthRemoteDataSourceImpl implements AuthRemoteDataSource {
  constructor(private auth: Auth) {}

  async signIn(email: string, password: string): Promise<UserModel> {
    const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
    return UserModel.fromFirebase(userCredential.user);
  }

  async signUp(email: string, password: string, displayName?: string): Promise<UserModel> {
    const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }
    return UserModel.fromFirebase(userCredential.user);
  }

  async signInWithGoogle(): Promise<UserModel> {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(this.auth, provider);
    return UserModel.fromFirebase(userCredential.user);
  }

  async signOut(): Promise<void> {
    await signOut(this.auth);
  }

  async getCurrentUser(): Promise<UserModel | null> {
    const user = this.auth.currentUser;
    return user ? UserModel.fromFirebase(user) : null;
  }

  onAuthStateChanged(callback: (user: UserModel | null) => void): void {
    onAuthStateChanged(this.auth, (user: FirebaseUser | null) => {
      callback(user ? UserModel.fromFirebase(user) : null);
    });
  }
}
