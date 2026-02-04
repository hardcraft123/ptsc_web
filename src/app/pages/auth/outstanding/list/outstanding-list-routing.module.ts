import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OutstandingListComponent } from './outstanding-list.component';


const routes: Routes = [
  {
    path: '',
    component: OutstandingListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutstandingListRoutingModule { }
