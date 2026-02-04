import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { OrderMasterListRoutingModule } from "./order-master-list-routing.module";

import { OrderMasterListComponent } from "./order-master-list.component";
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    OrderMasterListRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    OrderMasterListComponent
  ],
  providers: [],
})
export class OrderMasterListModule { }
