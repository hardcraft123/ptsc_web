import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FindNearestsizeComponent } from './find-nearestsize.component';


const routes: Routes = [
    { path: '', component: FindNearestsizeComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FindNearestsizeRoutingModule { }

