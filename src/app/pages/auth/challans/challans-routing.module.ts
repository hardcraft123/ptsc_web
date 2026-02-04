import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChallansComponent } from './challans.component';

const routes: Routes = [
      { path: '', component: ChallansComponent }
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChallansRoutingModule { }
