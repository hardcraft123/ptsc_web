import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { SearchHistoryRoutingModule } from "./search-history-routing.module";

import { SearchHistoryComponent } from "./search-history.component";
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    SearchHistoryRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    SearchHistoryComponent
  ],
  providers: [],
})
export class SearchHistoryModule { }
