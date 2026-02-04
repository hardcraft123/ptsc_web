import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';


const routes: Routes = [
  {
    path: 'list',
    loadChildren: () => import('./list/quality-master-list.module').then(m => m.QualityMasterListModule)
  },
  {
    path: 'form',
    loadChildren: () => import('./form/quality-master-form.module').then(m => m.QualityMasterFormModule)
  },
  {
    path: '', redirectTo: 'list', pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QualityMasterRoutingModule { }
