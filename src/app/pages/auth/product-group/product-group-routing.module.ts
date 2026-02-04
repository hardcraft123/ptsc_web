import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/product-group-list.module').then(m => m.ProductGroupListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/product-group-form.module').then(m => m.ProductGroupFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductGroupRoutingModule { }
