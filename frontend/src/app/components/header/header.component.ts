import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-sm border-b">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Logo and Main Navigation -->
          <div class="flex items-center space-x-8">
            <a [routerLink]="['/']" class="flex-shrink-0 flex items-center">
              <span class="text-2xl font-bold text-primary-600">Jobs with Ez</span>
            </a>
            <div class="hidden md:flex space-x-4">
              <a [routerLink]="['/']" 
                 class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200">
                Browse Jobs
              </a>
              <a *ngIf="currentUser" [routerLink]="getDashboardLink()" 
                 class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200">
                {{ getDashboardText() }}
              </a>
            </div>
          </div>
          
          <!-- Auth Links -->
          <div class="flex items-center space-x-4">
            <ng-container *ngIf="currentUser; else authLinks">
              <span class="text-gray-700 text-sm hidden sm:block">Welcome, {{ currentUser.name }}</span>
              <button 
                (click)="logout()"
                class="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition duration-200">
                Logout
              </button>
            </ng-container>
            <ng-template #authLinks>
              <a [routerLink]="['/login']" 
                 class="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition duration-200">
                Login
              </a>
              <a [routerLink]="['/register']" 
                 class="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition duration-200">
                Sign Up
              </a>
            </ng-template>
          </div>
        </div>
      </nav>
    </header>
  `
})
export class HeaderComponent implements OnInit, OnDestroy {
  currentUser: any = null;
  private userSubscription: Subscription | undefined;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.userSubscription = this.authService.currentUser$.subscribe(
      user => {
        this.currentUser = user;
      }
    );
  }

  ngOnDestroy(): void {
    if (this.userSubscription) {
      this.userSubscription.unsubscribe();
    }
  }

  getDashboardLink(): string {
    if (!this.currentUser) return '/dashboard';
  
    if (this.currentUser.role === 'employer' || this.currentUser.role === 'admin') {
      return '/employer/dashboard';
    } else {
      return '/dashboard';
    }
  }

  getDashboardText(): string {
    if (!this.currentUser) return 'Dashboard';
  
    switch (this.currentUser.role) {
      case 'employer':
        return 'Employer Dashboard';
      case 'admin':
        return 'Admin Dashboard';
      default:
        return 'My Dashboard';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}