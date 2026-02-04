import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/user-master-list.module').then(m => m.UserMasterListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/user-master-form.module').then(m => m.UserMasterFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserMasterRoutingModule { }
