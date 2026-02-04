import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { SearchSizeRoutingModule } from "./search-size-routing.module";

import { SearchSizeComponent } from "./search-size.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    SearchSizeRoutingModule
  ],
  exports: [],
  declarations: [
    SearchSizeComponent
  ],
  providers: [],
})
export class SearchSizeModule { }
