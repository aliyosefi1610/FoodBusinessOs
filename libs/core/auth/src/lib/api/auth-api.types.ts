export interface LoginRequest {
  tenantId: string;
  email: string;
  password: string;
  deviceName?: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tenantId: string;
  userId: string;
  email: string;
  displayName: string;
}

export interface RefreshTokenRequest {
  tenantId: string;
  refreshToken: string;
}

export interface LogoutRequest {
  tenantId: string;
  refreshToken: string;
}
