import { Routes } from '@angular/router';
import { Login } from './login/login';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { HrDashboard } from './hr-dashboard/hr-dashboard';
import { PanelDashboard } from './panel-dashboard/panel-dashboard';
import { CandidateDashboard } from './candidate-dashboard/candidate-dashboard';
import { roleGuard } from './guards/role-guard';
import { Navigation } from './layout/navigation/navigation';
import { Home } from './home/home';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  // Public Route
  { path: 'login', component: Login },

  // Protected Layout (Navbar / Sidebar)
  {
    path: '',
    component: Navigation,
    canActivate: [authGuard], // must be logged in
    children: [

      { path: 'home', component: Home },

      // ADMIN
      { 
        path: 'admin', 
        component: AdminDashboard, 
        canActivate: [roleGuard], 
        data: { role: 'ADMIN' } 
      },

      { 
        path: 'candidate-list', 
        component: AdminDashboard, 
        canActivate: [roleGuard], 
        data: { role: 'ADMIN' } 
      },

      // HR
      { 
        path: 'hr', 
        component: HrDashboard, 
        canActivate: [roleGuard], 
        data: { role: 'HR' } 
      },

      // PANEL
      { 
        path: 'panel', 
        component: PanelDashboard, 
        canActivate: [roleGuard], 
        data: { role: 'PANEL' } 
      },

      // CANDIDATE
      { 
        path: 'candidate', 
        component: CandidateDashboard, 
        canActivate: [roleGuard], 
        data: { role: 'CANDIDATE' } 
      },

    ]
  },

  // Default Routes
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }

];