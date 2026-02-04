import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ProductGroupFormComponent } from './product-group-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: ProductGroupFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductGroupFormRoutingModule { }
