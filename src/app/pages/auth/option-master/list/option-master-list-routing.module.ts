import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { OptionMasterListComponent } from './option-master-list.component';


const routes: Routes = [
  {
    path: '',
    component: OptionMasterListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OptionMasterListRoutingModule { }
