import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { UserMasterFormComponent } from './user-master-form.component';


const routes: Routes = [
  {
    path: ':id',
    component: UserMasterFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserMasterFormRoutingModule { }
