import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">Employer Dashboard</h1>

      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 class="text-lg font-semibold text-gray-900">Total Jobs Posted</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalJobs }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 class="text-lg font-semibold text-gray-900">Active Jobs</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.activeJobs }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 class="text-lg font-semibold text-gray-900">Closed Jobs</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.closedJobs }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <h3 class="text-lg font-semibold text-gray-900">Total Applications</h3>
          <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.totalApplications }}</p>
        </div>
      </div>

      <!-- My Job Postings Section -->
      <div class="bg-white shadow-md rounded-lg overflow-hidden mb-8">
        <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 class="text-xl font-semibold text-gray-900">My Job Postings</h2>
          <button 
            (click)="showCreateJobModal = true"
            class="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700 transition duration-200">
            + Create New Job
          </button>
        </div>
        
        <div *ngIf="jobsLoading" class="flex justify-center items-center h-32">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>

        <div *ngIf="!jobsLoading && jobs.length === 0" class="text-center py-12">
          <p class="text-gray-500 text-lg mb-4">You haven't posted any jobs yet.</p>
          <button 
            (click)="showCreateJobModal = true"
            class="bg-primary-600 text-white px-6 py-2 rounded-md font-semibold hover:bg-primary-700 transition duration-200">
            Create Your First Job Posting
          </button>
        </div>

        <div *ngIf="!jobsLoading && jobs.length > 0" class="divide-y divide-gray-200">
          <div *ngFor="let job of jobs" class="p-6 hover:bg-gray-50">
            <div class="flex justify-between items-start mb-4">
              <div class="flex-1">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ job.title }}</h3>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                  <div class="flex items-center">
                    <span class="font-medium">Company:</span>
                    <span class="ml-2">{{ job.company }}</span>
                  </div>
                  <div class="flex items-center">
                    <span class="font-medium">Location:</span>
                    <span class="ml-2">{{ job.location }}</span>
                  </div>
                  <div class="flex items-center">
                    <span class="font-medium">Type:</span>
                    <span class="ml-2">{{ job.type }}</span>
                  </div>
                  <div class="flex items-center">
                    <span class="font-medium">Salary:</span>
                    <span class="ml-2">{{ job.salary }}</span>
                  </div>
                </div>
                <p class="text-gray-700 mb-4">{{ job.description }}</p>
                
                <div class="flex items-center justify-between">
                  <div class="text-sm text-gray-500">
                    <span>Posted on {{ job.createdAt | date:'mediumDate' }}</span>
                    <span class="mx-2">•</span>
                    <span>{{ getApplicationCount(job._id) }} applications</span>
                  </div>
                  <div class="flex items-center space-x-3">
                    <button 
                      (click)="toggleJobStatus(job._id, !job.isActive)"
                      [class]="job.isActive ? 
                        'bg-yellow-100 text-yellow-800 hover:bg-yellow-200' : 
                        'bg-green-100 text-green-800 hover:bg-green-200'"
                      class="px-4 py-2 rounded-md text-sm font-medium transition duration-200">
                      {{ job.isActive ? 'Close Job' : 'Open Job' }}
                    </button>
                    <button 
                      (click)="viewJobApplications(job._id)"
                      class="bg-blue-100 text-blue-800 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-200 transition duration-200">
                      View Applications
                    </button>
                    <button 
                      (click)="editJob(job)"
                      class="bg-gray-100 text-gray-800 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition duration-200">
                      Edit
                    </button>
                  </div>
                </div>
              </div>
              <span [class]="getJobStatusClass(job.isActive)" class="ml-4 px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                {{ job.isActive ? 'Open' : 'Closed' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Create Job Modal -->
      <div *ngIf="showCreateJobModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h2 class="text-2xl font-bold text-gray-900">Create New Job Posting</h2>
              <button 
                (click)="closeCreateJobModal()"
                class="text-gray-400 hover:text-gray-600 text-2xl">
                &times;
              </button>
            </div>

            <form (ngSubmit)="createJob()" class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Job Title -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                  <input
                    type="text"
                    [(ngModel)]="newJob.title"
                    name="title"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="e.g., Senior Frontend Developer">
                </div>

                <!-- Company -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                  <input
                    type="text"
                    [(ngModel)]="newJob.company"
                    name="company"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Your company name">
                </div>

                <!-- Location -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                  <input
                    type="text"
                    [(ngModel)]="newJob.location"
                    name="location"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="e.g., Remote, New York, NY">
                </div>

                <!-- Job Type -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Job Type *</label>
                  <select
                    [(ngModel)]="newJob.type"
                    name="type"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option value="">Select job type</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>

                <!-- Category -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    [(ngModel)]="newJob.category"
                    name="category"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option value="">Select category</option>
                    <option value="Software Development">Software Development</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Product">Product</option>
                    <option value="Operations">Operations</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>

                <!-- Salary -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Salary</label>
                  <input
                    type="text"
                    [(ngModel)]="newJob.salary"
                    name="salary"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="e.g., $80,000 - $100,000">
                </div>

                <!-- Requirements -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Requirements *</label>
                  <textarea
                    [(ngModel)]="newJob.requirements"
                    name="requirements"
                    required
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="List key requirements and skills (one per line)"></textarea>
                  <p class="text-sm text-gray-500 mt-1">Enter each requirement on a new line</p>
                </div>

                <!-- Job Description -->
                <div class="md:col-span-2">
                  <label class="block text-sm font-medium text-gray-700 mb-2">Job Description *</label>
                  <textarea
                    [(ngModel)]="newJob.description"
                    name="description"
                    required
                    rows="6"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Describe the role, responsibilities, and what you're looking for in a candidate..."></textarea>
                </div>
              </div>

              <!-- Error Message -->
              <div *ngIf="createJobError" class="bg-red-50 border border-red-200 rounded-lg p-4">
                <div class="flex items-center">
                  <span class="text-red-500 text-lg mr-2">⚠️</span>
                  <p class="text-red-700 text-sm">{{ createJobError }}</p>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="flex space-x-4 pt-4">
                <button
                  type="button"
                  (click)="closeCreateJobModal()"
                  class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition duration-200">
                  Cancel
                </button>
                <button
                  type="submit"
                  [disabled]="createJobLoading"
                  class="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition duration-200 disabled:opacity-50">
                  <div class="flex items-center justify-center">
                    <span *ngIf="createJobLoading" class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></span>
                    {{ createJobLoading ? 'Creating Job...' : 'Create Job' }}
                  </div>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class EmployerDashboardComponent implements OnInit {
  jobs: Job[] = [];
  jobsLoading = true;
  showCreateJobModal = false;
  createJobLoading = false;
  createJobError = '';

  newJob = {
    title: '',
    company: '',
    description: '',
    requirements: '',
    location: '',
    salary: '',
    type: '',
    category: ''
  };

  stats = {
    totalJobs: 0,
    activeJobs: 0,
    closedJobs: 0,
    totalApplications: 0
  };

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadEmployerJobs();
  }

  loadEmployerJobs(): void {
    this.jobsLoading = true;
    this.jobService.getEmployerJobs().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.calculateStats();
        this.jobsLoading = false;
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
        this.jobsLoading = false;
      }
    });
  }

  calculateStats(): void {
    this.stats.totalJobs = this.jobs.length;
    this.stats.activeJobs = this.jobs.filter(job => job.isActive).length;
    this.stats.closedJobs = this.jobs.filter(job => !job.isActive).length;
    // For now, we'll set a placeholder for applications
    this.stats.totalApplications = this.jobs.reduce((total, job) => total + (job as any).applicationCount || 0, 0);
  }

  getApplicationCount(jobId: string): number {
    // Placeholder - in real app, you'd get this from backend
    return Math.floor(Math.random() * 10); // Random number for demo
  }

  getJobStatusClass(isActive: boolean): string {
    return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  }

  toggleJobStatus(jobId: string, newStatus: boolean): void {
    this.jobService.updateJobStatus(jobId, newStatus).subscribe({
      next: (updatedJob) => {
        // Update local job list
        const index = this.jobs.findIndex(job => job._id === jobId);
        if (index !== -1) {
          this.jobs[index] = updatedJob;
          this.calculateStats();
        }
      },
      error: (error) => {
        console.error('Error updating job status:', error);
        alert('Failed to update job status. Please try again.');
      }
    });
  }

  createJob(): void {
    this.createJobLoading = true;
    this.createJobError = '';

    // Convert requirements string to array
    const jobData = {
      ...this.newJob,
      requirements: this.newJob.requirements.split('\n').filter(req => req.trim() !== '')
    };

    this.jobService.createJob(jobData).subscribe({
      next: (createdJob) => {
        this.jobs.unshift(createdJob);
        this.calculateStats();
        this.closeCreateJobModal();
        this.createJobLoading = false;
      },
      error: (error) => {
        this.createJobLoading = false;
        this.createJobError = error.error?.message || 'Failed to create job. Please try again.';
      }
    });
  }

  closeCreateJobModal(): void {
    this.showCreateJobModal = false;
    this.createJobError = '';
    // Reset form
    this.newJob = {
      title: '',
      company: '',
      description: '',
      requirements: '',
      location: '',
      salary: '',
      type: '',
      category: ''
    };
  }

  viewJobApplications(jobId: string): void {
    // Navigate to applications page or show in modal
    console.log('View applications for job:', jobId);
    alert(`Viewing applications for job ${jobId}. This feature will be implemented next.`);
  }

  editJob(job: Job): void {
    // Implement edit functionality
    console.log('Edit job:', job);
    alert(`Editing job: ${job.title}. This feature will be implemented next.`);
  }
}