import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SearchReportComponent } from './search-report.component';


const routes: Routes = [
  {
    path: '',
    component: SearchReportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SearchReportRoutingModule { }
