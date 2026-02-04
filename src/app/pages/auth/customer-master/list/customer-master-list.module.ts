import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { CustomerMasterListRoutingModule } from "./customer-master-list-routing.module";

import { CustomerMasterListComponent } from "./customer-master-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    CustomerMasterListRoutingModule
  ],
  exports: [],
  declarations: [
    CustomerMasterListComponent
  ],
  providers: [],
})
export class CustomerMasterListModule { }
