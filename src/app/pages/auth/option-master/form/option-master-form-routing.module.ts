import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OptionMasterFormComponent } from './option-master-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: OptionMasterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OptionMasterFormRoutingModule { }
