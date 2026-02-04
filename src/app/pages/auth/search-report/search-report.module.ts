import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { SearchReportRoutingModule } from "./search-report-routing.module";

import { SearchReportComponent } from "./search-report.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    SearchReportRoutingModule
  ],
  exports: [],
  declarations: [
    SearchReportComponent
  ],
  providers: [],
})
export class SearchReportModule { }
