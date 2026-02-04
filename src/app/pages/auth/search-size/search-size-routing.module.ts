import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchSizeComponent } from './search-size.component';


const routes: Routes = [
  {
    path: '',
    component: SearchSizeComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchSizeRoutingModule { }
