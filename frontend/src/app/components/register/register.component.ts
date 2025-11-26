import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div class="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div class="bg-primary-600 py-6 px-8">
          <h2 class="text-center text-3xl font-bold text-white">
            Join Jobs with Ez
          </h2>
          <p class="mt-2 text-center text-primary-100">
            Create your account and start your career journey
          </p>
        </div>
        
        <form class="p-8 space-y-6" (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <!-- Full Name -->
          <div>
            <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              [(ngModel)]="userData.name"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your full name">
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              [(ngModel)]="userData.email"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your email">
          </div>

          <!-- Phone -->
          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              [(ngModel)]="userData.phone"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your phone number">
          </div>

          <!-- Role Selection - ADD THIS NEW SECTION -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              I am a *
            </label>
            <div class="grid grid-cols-2 gap-3">
              <label *ngFor="let roleOption of roleOptions" 
                     class="flex items-center justify-center p-3 border rounded-lg cursor-pointer transition duration-200"
                     [class.border-primary-500]="userData.role === roleOption.value"
                     [class.bg-primary-50]="userData.role === roleOption.value"
                     [class.border-gray-300]="userData.role !== roleOption.value">
                <input
                  type="radio"
                  name="role"
                  [value]="roleOption.value"
                  [(ngModel)]="userData.role"
                  (change)="onRoleChange()"
                  required
                  class="sr-only">
                <span class="text-sm font-medium">{{ roleOption.label }}</span>
              </label>
            </div>
          </div>

          
          <div *ngIf="userData.role === 'employer'">
            <label for="company" class="block text-sm font-medium text-gray-700 mb-1">
              Company Name *
            </label>
            <input
              id="company"
              name="company"
              type="text"
              [(ngModel)]="userData.company"
              [required]="userData.role === 'employer'"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your company name">
          </div>

          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Gender *
            </label>
            <div class="grid grid-cols-3 gap-3">
              <label *ngFor="let genderOption of genderOptions" 
                     class="flex items-center justify-center p-3 border rounded-lg cursor-pointer transition duration-200"
                     [class.border-primary-500]="userData.gender === genderOption.value"
                     [class.bg-primary-50]="userData.gender === genderOption.value"
                     [class.border-gray-300]="userData.gender !== genderOption.value">
                <input
                  type="radio"
                  name="gender"
                  [value]="genderOption.value"
                  [(ngModel)]="userData.gender"
                  required
                  class="sr-only">
                <span class="text-sm font-medium">{{ genderOption.label }}</span>
              </label>
            </div>
          </div>

          
          <div>
            <label for="age" class="block text-sm font-medium text-gray-700 mb-1">
              Age *
            </label>
            <input
              id="age"
              name="age"
              type="number"
              [(ngModel)]="userData.age"
              required
              min="18"
              max="100"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200"
              placeholder="Enter your age">
          </div>

          
          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <div class="relative">
              <input
                id="password"
                name="password"
                [type]="showPassword ? 'text' : 'password'"
                [(ngModel)]="userData.password"
                required
                minlength="6"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition duration-200 pr-12"
                placeholder="Create a password (min. 6 characters)">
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

          
          <button
            type="submit"
            [disabled]="loading"
            class="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            <div class="flex items-center justify-center">
              <span *ngIf="loading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
              {{ loading ? 'Creating Account...' : 'Create Account' }}
            </div>
          </button>

          
          <div class="text-center pt-4 border-t border-gray-200">
            <p class="text-gray-600 text-sm">
              Already have an account?
              <a routerLink="/login" class="text-primary-600 hover:text-primary-700 font-semibold ml-1">
                Login here
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  `
})
export class RegisterComponent {
  userData = {
    name: '',
    email: '',
    phone: '',
    gender: '',
    age: null as number | null,
    password: '',
    role: 'job_seeker' as 'job_seeker' | 'employer', // ADD THIS - Default role
    company: '' 
  };

  genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' }
  ];

  roleOptions = [
    { value: 'job_seeker', label: 'Job Seeker' },
    { value: 'employer', label: 'Employer' }
  ];

  showPassword = false;
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // ADD THIS METHOD - Handle role change
  onRoleChange(): void {
    if (this.userData.role !== 'employer') {
      this.userData.company = '';
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.loading = true;
    this.error = '';

    // Basic validation
    if (!this.userData.name || !this.userData.email || !this.userData.phone || 
        !this.userData.gender || !this.userData.age || !this.userData.password || !this.userData.role) {
      this.error = 'All fields are required';
      this.loading = false;
      return;
    }

    if (this.userData.role === 'employer' && !this.userData.company) {
      this.error = 'Company name is required for employers';
      this.loading = false;
      return;
    }

    if (this.userData.password.length < 6) {
      this.error = 'Password must be at least 6 characters long';
      this.loading = false;
      return;
    }

    if (this.userData.age < 18 || this.userData.age > 100) {
      this.error = 'Age must be between 18 and 100';
      this.loading = false;
      return;
    }

    this.authService.register(
      this.userData.name,
      this.userData.email,
      this.userData.password,
      this.userData.phone,
      this.userData.gender,
      this.userData.age!,
      this.userData.role,
      this.userData.company
    ).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.user.role === 'employer') {
        this.router.navigate(['/employer-dashboard']);
      } else {
        this.router.navigate(['/dashboard']);
      }
    },
      error: (error) => {
        this.loading = false;
        this.error = error.error?.message || 'Registration failed. Please try again.';
      }
    });
  }
}