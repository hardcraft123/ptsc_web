import { Routes, RouterModule } from '@angular/router';
import { AuthResolver } from '../auth/auth.resolver';


//Route for content layout with sidebar, navbar and footer.

export const Full_ROUTES: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('../../pages/auth/auth.module').then(m => m.AuthModule),
    resolve: [AuthResolver]

  },
  {
    path: '',
    redirectTo: 'auth', pathMatch: 'full'
  }
];
