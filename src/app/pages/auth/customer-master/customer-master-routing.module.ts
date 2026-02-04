import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/customer-master-list.module').then(m => m.CustomerMasterListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/customer-master-form.module').then(m => m.CustomerMasterFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerMasterRoutingModule { }
