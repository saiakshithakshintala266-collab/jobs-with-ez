import { Routes } from '@angular/router';
import { JobListComponent } from './components/job-list/job-list.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { authGuard } from './guards/auth.guard';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { roleGuard } from './guards/role.guard';
import { EmployerDashboardComponent } from './components/employer-dashboard/employer-dashboard.component';

export const routes: Routes = [
  { path: '', component: JobListComponent }, // Home page shows job list
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'jobs', component: JobListComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  { 
  path: 'employer-dashboard', 
  component: EmployerDashboardComponent,
  canActivate: [authGuard, roleGuard],
  data: { roles: ['employer', 'admin'] }
  },
  { 
    path: 'admin-dashboard', 
    component: AdminDashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: { roles: ['admin'] }
  },
  { path: '**', redirectTo: '' } // Redirect unknown routes to home page
];