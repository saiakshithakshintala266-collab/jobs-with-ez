import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Job } from '../models/job';

export interface JobFilters {
  searchTerm: string;
  location: string;
  category: string;
  type: string[];
  salaryRange: { min: number; max: number };
  experience: string;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = 'http://localhost:5000/api/jobs';
  private filtersSubject = new BehaviorSubject<JobFilters>(this.getDefaultFilters());
  public filters$ = this.filtersSubject.asObservable();

  constructor(private http: HttpClient) { }

  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(this.apiUrl);
  }

  // Advanced search endpoint
  searchJobs(filters: JobFilters): Observable<Job[]> {
    return this.http.post<Job[]>(`${this.apiUrl}/search`, filters);
  }

  // Get jobs by employer
  getEmployerJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.apiUrl}/employer/my-jobs`);
  }

  // Add to JobService class
createJob(jobData: any): Observable<Job> {
  return this.http.post<Job>(`${this.apiUrl}/employer/create`, jobData);
}

updateJobStatus(jobId: string, isActive: boolean): Observable<Job> {
  return this.http.put<Job>(`${this.apiUrl}/employer/${jobId}/status`, { isActive });
}

  // Update filters
  updateFilters(filters: Partial<JobFilters>): void {
    const currentFilters = this.filtersSubject.value;
    this.filtersSubject.next({ ...currentFilters, ...filters });
  }

  getCurrentFilters(): JobFilters {
    return this.filtersSubject.value;
  }

   getDefaultFilters(): JobFilters {
    return {
      searchTerm: '',
      location: '',
      category: '',
      type: [],
      salaryRange: { min: 0, max: 200000 },
      experience: ''
    };
  }
}