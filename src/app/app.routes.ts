import { Routes } from '@angular/router';
import { Home } from './pages/home/home'; 
import { Properties } from './pages/properties/properties';
import { PropertyDetails } from './pages/property-details/property-details';
import { Auth } from './pages/auth/auth';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'properties', component: Properties },
  { path: 'property/:id', component: PropertyDetails },
  { path: 'auth', component: Auth },
  // Example: Admin-only route (uncomment when needed)
  // { path: 'admin', component: AdminComponent, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];