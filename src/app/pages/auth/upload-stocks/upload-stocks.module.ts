import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { UploadStocksRoutingModule } from "./upload-stocks-routing.module";

import { UploadStocksComponent } from "./upload-stocks.component";
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    UploadStocksRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    UploadStocksComponent
  ],
  providers: [],
})
export class UploadStocksModule { }
