import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OutstandingDetailsComponent } from './outstanding-details.component';


const routes: Routes = [
  {
    path: ':id',
    component: OutstandingDetailsComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutstandingDetailsRoutingModule { }
