import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/outstanding-list.module').then(m => m.OutstandingListModule)
  },
  {
    path: 'details',
    loadChildren: () => import('./details/outstanding-details.module').then(m => m.OutstandingDetailsModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutstandingRoutingModule { }
