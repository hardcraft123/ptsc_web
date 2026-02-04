import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OrderMasterFormComponent } from './order-master-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: OrderMasterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderMasterFormRoutingModule { }
