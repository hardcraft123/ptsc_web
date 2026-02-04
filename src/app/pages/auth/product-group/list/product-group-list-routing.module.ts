import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProductGroupListComponent } from './product-group-list.component';


const routes: Routes = [
  {
    path: '',
    component: ProductGroupListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductGroupListRoutingModule { }
