import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OrderMasterListComponent } from './order-master-list.component';


const routes: Routes = [
  {
    path: '',
    component: OrderMasterListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderMasterListRoutingModule { }
