import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { User, LoginRequest, RegisterRequest, AuthResponse } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8000/api'; // Laravel API URL
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    // Mock data for development (remove when Laravel API is ready)
    this.initializeMockUsers();
  }

  private initializeMockUsers() {
    // Mock users stored in localStorage for demo
    if (!localStorage.getItem('mockUsers')) {
      const mockUsers = [
        {
          email: 'admin@estatein.com',
          password: 'admin123',
          user: { id: 1, email: 'admin@estatein.com', firstName: 'Admin', lastName: 'User', role: 'admin' as const }
        },
        {
          email: 'user@estatein.com',
          password: 'user123',
          user: { id: 2, email: 'user@estatein.com', firstName: 'John', lastName: 'Doe', role: 'user' as const }
        }
      ];
      localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
    }
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    // Mock implementation - replace with actual API call
    const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const existingUser = mockUsers.find((u: any) => u.email === data.email);
    
    if (existingUser) {
      return throwError(() => new Error('Email already exists'));
    }

    const newUser: User = {
      id: mockUsers.length + 1,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: 'user'
    };

    mockUsers.push({
      email: data.email,
      password: data.password,
      user: newUser
    });
    localStorage.setItem('mockUsers', JSON.stringify(mockUsers));

    const token = this.generateMockToken(newUser);
    const response: AuthResponse = { token, user: newUser };
    
    this.setAuthData(response);
    return of(response);

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
    //   tap(response => this.setAuthData(response)),
    //   catchError(error => {
    //     console.error('Registration error:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    // Mock implementation - replace with actual API call
    const mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');
    const user = mockUsers.find((u: any) => u.email === data.email && u.password === data.password);
    
    if (!user) {
      return throwError(() => new Error('Invalid credentials'));
    }

    const token = this.generateMockToken(user.user);
    const response: AuthResponse = { token, user: user.user };
    
    this.setAuthData(response);
    return of(response);

    // Real API call (uncomment when Laravel API is ready):
    // return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data).pipe(
    //   tap(response => this.setAuthData(response)),
    //   catchError(error => {
    //     console.error('Login error:', error);
    //     return throwError(() => error);
    //   })
    // );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: 'user' | 'admin'): boolean {
    const user = this.currentUserSubject.value;
    return user?.role === role;
  }

  isAdmin(): boolean {
    return this.hasRole('admin');
  }

  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  private setAuthData(response: AuthResponse): void {
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  private generateMockToken(user: User): string {
    // Simple mock token generation (in production, this comes from the server)
    return btoa(JSON.stringify({ userId: user.id, email: user.email, role: user.role }));
  }
}
