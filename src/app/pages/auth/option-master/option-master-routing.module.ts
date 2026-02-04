import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/option-master-list.module').then(m => m.OptionMasterListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/option-master-form.module').then(m => m.OptionMasterFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OptionMasterRoutingModule { }
