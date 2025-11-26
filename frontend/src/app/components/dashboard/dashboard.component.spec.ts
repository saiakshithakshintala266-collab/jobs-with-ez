import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { Application } from '../../models/application';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">My Dashboard</h1>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div *ngFor="let stat of statusStats" 
             class="bg-white p-6 rounded-lg shadow-md border-l-4"
             [class]="getStatusBorderClass(stat.status)">
          <h3 class="text-lg font-semibold text-gray-900 capitalize">{{ stat.status }}</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ stat.count }}</p>
        </div>
      </div>

      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-gray-900">My Applications</h2>
        </div>
        
        <div *ngIf="loading" class="flex justify-center items-center h-32">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>

        <div *ngIf="!loading && applications.length === 0" class="text-center py-12">
          <p class="text-gray-500 text-lg">You haven't applied to any jobs yet.</p>
          <a routerLink="/" class="text-primary-600 hover:text-primary-700 mt-2 inline-block">
            Browse Jobs
          </a>
        </div>

        <div *ngIf="!loading" class="divide-y divide-gray-200">
          <div *ngFor="let application of applications" class="p-6 hover:bg-gray-50">
            <div class="flex justify-between items-start mb-2">
              <div>
                <h3 class="text-lg font-semibold text-gray-900">{{ application.job.title }}</h3>
                <p class="text-gray-600">{{ application.job.company }} • {{ application.job.location }}</p>
              </div>
              <span [class]="getStatusBadgeClass(application.status)" class="px-3 py-1 rounded-full text-sm font-medium">
                {{ application.status }}
              </span>
            </div>
            
            <p class="text-gray-700 mb-4">{{ application.job.description | slice:0:150 }}...</p>
            
            <div class="flex justify-between items-center text-sm text-gray-500">
              <span>Applied on {{ application.createdAt | date:'mediumDate' }}</span>
              <a [routerLink]="['/']" class="text-primary-600 hover:text-primary-700">
                View Similar Jobs
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  applications: Application[] = [];
  loading = true;
  statusStats: { status: string; count: number }[] = [];

  constructor(
    private applicationService: ApplicationService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      // This shouldn't happen due to auth guard, but just in case
      return;
    }
    this.loadApplications();
  }

  loadApplications(): void {
    this.applicationService.getMyApplications().subscribe({
      next: (applications) => {
        this.applications = applications;
        this.calculateStatusStats();
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading applications:', error);
        this.loading = false;
      }
    });
  }

  calculateStatusStats(): void {
    const statusCounts = this.applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Define all possible statuses to ensure they appear even with 0 count
    const allStatuses = ['applied', 'in-progress', 'approved', 'rejected'];
    
    this.statusStats = allStatuses.map(status => ({
      status,
      count: statusCounts[status] || 0
    }));
  }

  getStatusBorderClass(status: string): string {
    const baseClasses = 'bg-white p-6 rounded-lg shadow-md border-l-4';
    switch (status) {
      case 'applied':
        return `${baseClasses} border-blue-500`;
      case 'in-progress':
        return `${baseClasses} border-yellow-500`;
      case 'approved':
        return `${baseClasses} border-green-500`;
      case 'rejected':
        return `${baseClasses} border-red-500`;
      default:
        return `${baseClasses} border-gray-500`;
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }
}