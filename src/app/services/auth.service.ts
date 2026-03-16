import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

// الآن نستخدم username بدل email
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
  // ممكن تضيف أي حقول إضافية حسب API
}

export interface AuthResponse {
  token: string;
  refreshToken?: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private loginUrl = 'https://dummyjson.com/auth/login';
  private registerUrl = 'https://dummyjson.com/auth/register';
  private refreshUrl = 'https://dummyjson.com/auth/refresh';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  getToken(): string | null {
    if (this.isBrowser()) {
      return localStorage.getItem('access_token');
    }
    return null;
  }

  getRefreshToken(): string | null {
    if (this.isBrowser()) {
      return localStorage.getItem('refresh_token');
    }
    return null;
  }

  private setTokens(token: string, refreshToken?: string): void {
    if (this.isBrowser()) {
      localStorage.setItem('auth_token', token);
      if (refreshToken) {
        localStorage.setItem('refresh_token', refreshToken);
      }
    }
  }

  clearTokens(): void {
    if (this.isBrowser()) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
    }
  }

  // تسجيل الدخول باستخدام username/password
  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.loginUrl, credentials).pipe(
      tap((res) => {
        this.setTokens(res.token, res.refreshToken);
      })
    );
  }

  // التسجيل باستخدام username/password
  register(userData: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.registerUrl, userData).pipe(
      tap((res) => {
        this.setTokens(res.token, res.refreshToken);
      })
    );
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    return this.http.post<AuthResponse>(this.refreshUrl, { refreshToken }).pipe(
      tap((res) => {
        this.setTokens(res.token, res.refreshToken);
      })
    );
  }
}