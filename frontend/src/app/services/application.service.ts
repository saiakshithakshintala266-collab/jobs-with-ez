import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Application } from '../models/application';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private apiUrl = 'http://localhost:5000/api/applications';

  constructor(private http: HttpClient) { }

  applyForJob(applicationData: any): Observable<Application> {
    return this.http.post<Application>(this.apiUrl, applicationData);
  }

  getMyApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/my-applications`);
  }

  getEmployerApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/employer/my-job-applications`);
  }

  updateApplicationStatus(applicationId: string, status: string): Observable<Application> {
    return this.http.put<Application>(`${this.apiUrl}/${applicationId}`, { status });
  }
}