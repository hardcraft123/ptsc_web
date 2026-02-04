import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CustomerMasterFormComponent } from './customer-master-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: CustomerMasterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CustomerMasterFormRoutingModule { }
