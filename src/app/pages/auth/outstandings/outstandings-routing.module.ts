import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OutstandingsComponent } from './outstandings.component';

const routes: Routes = [
  {path: '', component: OutstandingsComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OutstandingsRoutingModule { }
