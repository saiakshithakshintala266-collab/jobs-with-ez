import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApplicationService } from '../../services/application.service';
import { AuthService } from '../../services/auth.service';
import { Job } from '../../models/job';

@Component({
  selector: 'app-application-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Apply for {{ job?.title }}</h2>
            <button 
              (click)="close.emit()"
              class="text-gray-400 hover:text-gray-600 text-2xl">
              &times;
            </button>
          </div>

          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Resume URL *</label>
              <input
                type="url"
                [(ngModel)]="applicationData.resume"
                name="resume"
                required
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://drive.google.com/your-resume">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
              <textarea
                [(ngModel)]="applicationData.coverLetter"
                name="coverLetter"
                rows="6"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Tell us why you're a great fit for this position..."></textarea>
            </div>

            <div class="flex space-x-4">
              <button
                type="button"
                (click)="close.emit()"
                class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition duration-200">
                Cancel
              </button>
              <button
                type="submit"
                [disabled]="loading"
                class="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition duration-200 disabled:opacity-50">
                {{ loading ? 'Submitting...' : 'Submit Application' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ApplicationModalComponent implements OnChanges {
  @Input() job!: Job;
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() applicationSubmitted = new EventEmitter<void>();

  applicationData = {
    jobId: '',
    resume: '',
    coverLetter: ''
  };

  loading = false;

  constructor(
    private applicationService: ApplicationService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnChanges(): void {
    if (this.job) {
      this.applicationData.jobId = this.job._id;
    }
  }

  onSubmit(): void {
    if (!this.authService.isAuthenticated()) {
      // Redirect to login with a return URL
      this.router.navigate(['/login'], { 
        queryParams: { returnUrl: '/' } 
      });
      this.close.emit();
      return;
    }

    this.loading = true;
    this.applicationService.applyForJob(this.applicationData).subscribe({
      next: () => {
        this.loading = false;
        this.applicationSubmitted.emit();
        this.close.emit();
        // Reset form
        this.applicationData.resume = '';
        this.applicationData.coverLetter = '';
      },
      error: (error: any) => {
        console.error('Error submitting application:', error);
        this.loading = false;
        // Show error message to user
        alert('Failed to submit application. Please try again.');
      }
    });
  }
}