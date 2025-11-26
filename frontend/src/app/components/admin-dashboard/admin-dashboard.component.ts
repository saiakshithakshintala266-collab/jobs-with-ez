import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService, AnalyticsData } from '../../services/analytics.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 class="text-lg font-semibold text-gray-900">Total Jobs</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ analyticsData?.totalJobs || 0 }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 class="text-lg font-semibold text-gray-900">Total Applications</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ analyticsData?.totalApplications || 0 }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 class="text-lg font-semibold text-gray-900">Active Users</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ userCount || 0 }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 class="text-lg font-semibold text-gray-900">Popular Category</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ popularCategory || 'N/A' }}</p>
        </div>
      </div>

      <!-- Applications by Status -->
      <div class="bg-white shadow-md rounded-lg overflow-hidden mb-8">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-gray-900">Applications by Status</h2>
        </div>
        <div class="p-6">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div *ngFor="let stat of analyticsData?.applicationsByStatus || []" 
                 class="text-center p-4 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-600 capitalize">{{ stat.status }}</p>
              <p class="text-2xl font-bold text-gray-900">{{ stat.count }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Popular Categories -->
      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200">
          <h2 class="text-xl font-semibold text-gray-900">Popular Job Categories</h2>
        </div>
        <div class="p-6">
          <div class="space-y-3">
            <div *ngFor="let category of analyticsData?.popularCategories || []" 
                 class="flex justify-between items-center">
              <span class="text-gray-700">{{ category.category }}</span>
              <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                {{ category.count }} jobs
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  analyticsData: AnalyticsData | null = null;
  userCount = 0;
  popularCategory = '';

  constructor(
    private analyticsService: AnalyticsService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  loadAnalytics(): void {
    this.analyticsService.getAdminAnalytics().subscribe({
      next: (data) => {
        this.analyticsData = data;
        this.popularCategory = data.popularCategories[0]?.category || '';
      },
      error: (error) => {
        console.error('Error loading analytics:', error);
      }
    });
  }
}