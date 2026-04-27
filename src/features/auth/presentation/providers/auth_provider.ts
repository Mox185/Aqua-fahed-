/**
 * src/features/auth/presentation/providers/auth_provider.ts
 *
 * Auth state management using Zustand.
 */

import { create } from 'zustand';
import { UserEntity } from '../../domain/entities/user_entity';
import { AuthRepositoryImpl } from '../../data/repositories/auth_repository_impl';
import { AuthRemoteDataSourceImpl } from '../../data/datasources/auth_remote_datasource';
import { auth } from '../../../../core/di/injection_container';
import { SignInUseCase } from '../../domain/usecases/sign_in_usecase';
import { SignUpUseCase } from '../../domain/usecases/sign_up_usecase';
import { SignInWithGoogleUseCase } from '../../domain/usecases/sign_in_with_google_usecase';
import { isRight } from 'fp-ts/Either';

// Initialize repo and usecases
const authDataSource = new AuthRemoteDataSourceImpl(auth);
const authRepo = new AuthRepositoryImpl(authDataSource);
const signInUseCase = new SignInUseCase(authRepo);
const signUpUseCase = new SignUpUseCase(authRepo);
const signInWithGoogleUseCase = new SignInWithGoogleUseCase(authRepo);

interface AuthState {
  user: UserEntity | null;
  loading: boolean;
  error: string | null;
  setUser: (user: UserEntity | null) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,
  
  setUser: (user) => set({ user, loading: false }),
  
  signIn: async (email, password) => {
    set({ loading: true, error: null });
    const result = await signInUseCase.call({ email, password });
    if (isRight(result)) {
      set({ user: result.right, loading: false });
    } else {
      set({ error: result.left.message, loading: false });
    }
  },
  
  signUp: async (email, password, displayName) => {
    set({ loading: true, error: null });
    const result = await signUpUseCase.call({ email, password, displayName });
    if (isRight(result)) {
      set({ user: result.right, loading: false });
    } else {
      set({ error: result.left.message, loading: false });
    }
  },

  signInWithGoogle: async () => {
    set({ loading: true, error: null });
    const result = await signInWithGoogleUseCase.call();
    if (isRight(result)) {
      set({ user: result.right, loading: false });
    } else {
      set({ error: result.left.message, loading: false });
    }
  },
  
  logout: async () => {
    set({ loading: true });
    await authRepo.signOut();
    set({ user: null, loading: false });
  },
  
  initialize: () => {
    authRepo.onAuthStateChanged((user) => {
      set({ user, loading: false });
    });
  }
}));
