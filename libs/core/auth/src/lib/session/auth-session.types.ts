export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  tenantId: string;
  userId: string;
  email: string;
  displayName: string;
}

export interface AuthLoginFormValue {
  tenantId: string;
  email: string;
  password: string;
  deviceName: string;
}
