import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CustomerMasterListComponent } from './customer-master-list.component';


const routes: Routes = [
  {
    path: '',
    component: CustomerMasterListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerMasterListRoutingModule { }
