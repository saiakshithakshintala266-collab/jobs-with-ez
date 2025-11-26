import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';
import { JobItemComponent } from '../job-item/job-item.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, RouterModule, JobItemComponent],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Hero Section -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold text-gray-900 mb-4">Find Your Dream Job</h1>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover amazing opportunities that match your skills and career aspirations. 
          Start your journey with Jobs with Ez today.
        </p>
        
        <!-- Call to Action for Non-Logged in Users -->
        <div *ngIf="!isAuthenticated" class="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto">
          <h3 class="text-lg font-semibold text-blue-900 mb-2">Ready to Apply?</h3>
          <p class="text-blue-700 mb-4">Create an account or login to start applying to jobs</p>
          <div class="flex justify-center space-x-4">
            <a [routerLink]="['/register']" 
               class="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition duration-200">
              Sign Up Free
            </a>
            <a [routerLink]="['/login']" 
               class="border border-primary-600 text-primary-600 px-6 py-2 rounded-lg font-semibold hover:bg-primary-50 transition duration-200">
              Login
            </a>
          </div>
        </div>
      </div>

      <!-- Jobs Count -->
      <div class="mb-6">
        <h2 class="text-2xl font-semibold text-gray-900">
          Available Jobs 
          <span class="text-primary-600">({{ jobs.length }})</span>
        </h2>
      </div>

      <div *ngIf="loading" class="flex justify-center items-center h-32">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>

      <div *ngIf="!loading && jobs.length === 0" class="text-center py-12">
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
          <p class="text-yellow-800 text-lg">No jobs available at the moment.</p>
          <p class="text-yellow-600 mt-2">Please check back later for new opportunities.</p>
        </div>
      </div>

      <div *ngIf="!loading" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <app-job-item 
          *ngFor="let job of jobs" 
          [job]="job"
          (apply)="onApply($event)">
        </app-job-item>
      </div>
    </div>
  `
})
export class JobListComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  isAuthenticated = false;

  constructor(
    private jobService: JobService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadJobs();
    this.isAuthenticated = this.authService.isAuthenticated();
  }

  loadJobs(): void {
    this.jobService.getJobs().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading jobs:', error);
        this.loading = false;
      }
    });
  }

  onApply(jobId: string): void {
    // This will be handled by the job item component
  }
}