import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiUrlService } from '@foodbusinessos/core/api';
import { Observable } from 'rxjs';
import { LoginRequest, LoginResponse, LogoutRequest, RefreshTokenRequest } from './auth-api.types';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  constructor(
    private readonly http: HttpClient,
    private readonly apiUrl: ApiUrlService,
  ) {}

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl.url('auth.login'), request);
  }

  refresh(request: RefreshTokenRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.apiUrl.url('auth.refresh'), request);
  }

  logout(request: LogoutRequest): Observable<void> {
    return this.http.post<void>(this.apiUrl.url('auth.logout'), request);
  }
}
