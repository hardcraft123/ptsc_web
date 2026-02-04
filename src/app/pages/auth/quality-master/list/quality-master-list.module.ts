import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { QualityMasterListRoutingModule } from "./quality-master-list-routing.module";

import { QualityMasterListComponent } from "./quality-master-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    QualityMasterListRoutingModule
  ],
  exports: [],
  declarations: [
    QualityMasterListComponent
  ],
  providers: [],
})
export class QualityMasterListModule { }
