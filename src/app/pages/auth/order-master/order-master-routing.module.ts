import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/order-master-list.module').then(m => m.OrderMasterListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/order-master-form.module').then(m => m.OrderMasterFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderMasterRoutingModule { }
