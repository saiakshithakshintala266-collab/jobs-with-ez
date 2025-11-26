import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JobService, JobFilters } from '../../services/job.service';

@Component({
  selector: 'app-job-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white p-6 rounded-lg shadow-md mb-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Filter Jobs</h3>
      
      <!-- Search Term -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
        <input
          type="text"
          [(ngModel)]="filters.searchTerm"
          (input)="onFilterChange()"
          placeholder="Job title, company, or keywords"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
      </div>

      <!-- Location -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Location</label>
        <input
          type="text"
          [(ngModel)]="filters.location"
          (input)="onFilterChange()"
          placeholder="City, state, or remote"
          class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
      </div>

      <!-- Job Type -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
        <div class="space-y-2">
          <label *ngFor="let type of jobTypes" class="flex items-center">
            <input
              type="checkbox"
              [value]="type"
              [checked]="filters.type.includes(type)"
              (change)="onTypeChange(type, $event)"
              class="rounded border-gray-300 text-primary-600 focus:ring-primary-500">
            <span class="ml-2 text-sm text-gray-700">{{ type }}</span>
          </label>
        </div>
      </div>

      <!-- Salary Range -->
      <div class="mb-4">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Salary Range: \${{filters.salaryRange.min}} - \${{filters.salaryRange.max}}
        </label>
        <div class="grid grid-cols-2 gap-4">
          <input
            type="number"
            [(ngModel)]="filters.salaryRange.min"
            (input)="onFilterChange()"
            placeholder="Min"
            class="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
          <input
            type="number"
            [(ngModel)]="filters.salaryRange.max"
            (input)="onFilterChange()"
            placeholder="Max"
            class="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent">
        </div>
      </div>

      <!-- Reset Filters -->
      <button
        (click)="resetFilters()"
        class="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-200 transition duration-200">
        Reset Filters
      </button>
    </div>
  `
})
export class JobFiltersComponent implements OnInit {
  // PROPERLY INITIALIZE THE FILTERS PROPERTY
  filters: JobFilters = {
    searchTerm: '',
    location: '',
    category: '',
    type: [],
    salaryRange: { min: 0, max: 200000 },
    experience: ''
  };

  jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    // Initialize with current filters from service
    this.filters = { ...this.jobService.getCurrentFilters() };
    
    // Subscribe to filter changes
    this.jobService.filters$.subscribe(filters => {
      this.filters = { ...filters };
    });
  }

  onFilterChange(): void {
    this.jobService.updateFilters(this.filters);
  }

  onTypeChange(type: string, event: any): void {
    if (event.target.checked) {
      if (!this.filters.type.includes(type)) {
        this.filters.type.push(type);
      }
    } else {
      this.filters.type = this.filters.type.filter(t => t !== type);
    }
    this.onFilterChange();
  }

  resetFilters(): void {
    this.filters = this.jobService.getDefaultFilters();
    this.jobService.updateFilters(this.filters);
  }
}