import type { RegisterInput, LoginInput, RefreshTokenInput } from '../schemas/auth';

export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AuthUserResponse {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: AuthUserResponse;
  tokens: AuthTokensResponse;
}

/**
 * Authentication service — business logic layer.
 * Implementation deferred to a future iteration.
 */
export class AuthService {
  async register(_input: RegisterInput): Promise<AuthResponse> {
    throw new Error('Not implemented: register');
  }

  async login(_input: LoginInput): Promise<AuthResponse> {
    throw new Error('Not implemented: login');
  }

  async refresh(_input: RefreshTokenInput): Promise<AuthTokensResponse> {
    throw new Error('Not implemented: refresh');
  }

  async logout(_userId: string, _refreshToken: string): Promise<void> {
    throw new Error('Not implemented: logout');
  }
}

export const authService = new AuthService();
