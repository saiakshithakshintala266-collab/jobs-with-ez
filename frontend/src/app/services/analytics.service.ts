import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnalyticsData {
  totalJobs: number;
  totalApplications: number;
  popularCategories: { category: string; count: number }[];
  applicationsByStatus: { status: string; count: number }[];
  monthlyTrends: { month: string; applications: number; jobs: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private apiUrl = 'http://localhost:5000/api/analytics';

  constructor(private http: HttpClient) { }

  // Track job view
  trackJobView(jobId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/job-view`, { jobId });
  }

  // Track application
  trackApplication(jobId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/application`, { jobId });
  }

  // Get admin analytics
  getAdminAnalytics(): Observable<AnalyticsData> {
    return this.http.get<AnalyticsData>(`${this.apiUrl}/admin`);
  }

  // Get employer analytics
  getEmployerAnalytics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/employer`);
  }
}