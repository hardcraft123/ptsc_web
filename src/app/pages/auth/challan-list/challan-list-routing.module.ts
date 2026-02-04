import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ChallanListComponent } from './challan-list.component';


const routes: Routes = [
  {
    path: '',
    component: ChallanListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChallanListRoutingModule { }
