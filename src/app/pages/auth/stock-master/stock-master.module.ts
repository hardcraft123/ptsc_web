import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { StockMasterRoutingModule } from "./stock-master-routing.module";

import { StockMasterComponent } from "./stock-master.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    StockMasterRoutingModule
  ],
  exports: [],
  declarations: [
    StockMasterComponent
  ],
  providers: [],
})
export class StockMasterModule { }
