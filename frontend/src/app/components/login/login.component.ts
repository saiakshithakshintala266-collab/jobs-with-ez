import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div class="bg-primary-600 py-6 px-8">
          <h2 class="text-center text-3xl font-bold text-white">
            Welcome Back
          </h2>
          <p class="mt-2 text-center text-primary-100">
            Sign in to your Jobs with Ez account
          </p>
        </div>
        
        <form class="p-8 space-y-6" (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              [(ngModel)]="credentials.email"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your email">
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <div class="relative">
              <input
                id="password"
                name="password"
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="credentials.password"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200 pr-12"
                placeholder="Enter your password">
              <button
                type="button"
                (click)="togglePasswordVisibility()"
                class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700">
                <span *ngIf="showPassword">👁️</span>
                <span *ngIf="!showPassword">👁️‍🗨️</span>
              </button>
            </div>
          </div>

          <!-- Error Message -->
          <div *ngIf="error" class="bg-red-50 border border-red-200 rounded-lg p-4">
            <div class="flex items-center">
              <span class="text-red-500 text-lg mr-2">⚠️</span>
              <p class="text-red-700 text-sm">{{ error }}</p>
            </div>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            [disabled]="loading"
            class="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            <div class="flex items-center justify-center">
              <span *ngIf="loading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
              {{ loading ? 'Signing In...' : 'Sign In' }}
            </div>
          </button>

          <!-- Register Link -->
          <div class="text-center pt-4 border-t border-gray-200">
            <p class="text-gray-600 text-sm">
              Don't have an account?
              <a routerLink="/register" class="text-primary-600 hover:text-primary-700 font-semibold ml-1">
                Create one here
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };

  showPassword = false;
  loading = false;
  error = '';
  returnUrl = '/';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Get return URL from route parameters or default to home
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    if (!this.credentials.email || !this.credentials.password) {
      this.error = 'Email and password are required';
      this.loading = false;
      return;
    }

    // this.authService.login(this.credentials.email, this.credentials.password).subscribe({
    //   next: () => {
    //     this.loading = false;
    //     this.router.navigate([this.returnUrl]); // Navigate to return URL after login
    //   },
    //   error: (error: any) => {
    //     this.loading = false;
    //     this.error = error.error?.message || 'Login failed. Please check your credentials and try again.';
    //   }
    // });

    this.authService.login(this.credentials.email, this.credentials.password).subscribe({
    next: (response) => {
      this.loading = false;
      
      // Redirect based on user role
      const user = response.user;
      if (user.role === 'employer' || user.role === 'admin') {
        this.router.navigate(['/employer-dashboard']);
      } else {
        this.router.navigate([this.returnUrl]);
      }
    },
    error: (error) => {
      this.loading = false;
      this.error = error.error?.message || 'Login failed. Please check your credentials and try again.';
    }
  });
  }
}