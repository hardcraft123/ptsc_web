import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { QualityMasterFormComponent } from './quality-master-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: QualityMasterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QualityMasterFormRoutingModule { }
