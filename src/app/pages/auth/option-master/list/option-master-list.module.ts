import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { OptionMasterListRoutingModule } from "./option-master-list-routing.module";

import { OptionMasterListComponent } from "./option-master-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    OptionMasterListRoutingModule
  ],
  exports: [],
  declarations: [
    OptionMasterListComponent
  ],
  providers: [],
})
export class OptionMasterListModule { }
