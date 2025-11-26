import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Job } from '../../models/job';
import { ApplicationModalComponent } from '../application-modal/application-modal.component';

@Component({
  selector: 'app-job-item',
  standalone: true,
  imports: [CommonModule, ApplicationModalComponent],
  template: `
    <div class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200">
      <div class="flex items-start justify-between mb-4">
        <div class="flex items-center space-x-4">
          <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <span class="text-primary-600 font-bold text-lg">{{ job.company.charAt(0) }}</span>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-gray-900">{{ job.title }}</h3>
            <p class="text-gray-600">{{ job.company }}</p>
          </div>
        </div>
        <span class="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
          {{ job.type }}
        </span>
      </div>

      <p class="text-gray-700 mb-4 line-clamp-3">{{ job.description }}</p>

      <div class="space-y-2 mb-4">
        <div class="flex items-center text-sm text-gray-600">
          <span class="font-medium">Location:</span>
          <span class="ml-2">{{ job.location }}</span>
        </div>
        <div class="flex items-center text-sm text-gray-600">
          <span class="font-medium">Salary:</span>
          <span class="ml-2">{{ job.salary }}</span>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">{{ job.createdAt | date:'MMM d, y' }}</span>
        <button 
          (click)="showApplyModal = true"
          class="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition duration-200 text-sm font-medium">
          Apply Now
        </button>
      </div>

      <app-application-modal
        [job]="job"
        [isOpen]="showApplyModal"
        (close)="showApplyModal = false"
        (applicationSubmitted)="onApplicationSubmitted()">
      </app-application-modal>
    </div>
  `
})
export class JobItemComponent {
  @Input() job!: Job;
  @Output() apply = new EventEmitter<string>();
  
  showApplyModal = false;

  onApplicationSubmitted(): void {
    this.showApplyModal = false;
    this.apply.emit(this.job._id);
  }
}