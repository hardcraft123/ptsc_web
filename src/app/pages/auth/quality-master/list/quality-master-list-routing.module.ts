import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { QualityMasterListComponent } from './quality-master-list.component';


const routes: Routes = [
  {
    path: '',
    component: QualityMasterListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QualityMasterListRoutingModule { }
