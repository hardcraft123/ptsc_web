import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { OrderMasterRoutingModule } from "./order-master-routing.module";


@NgModule({
  imports: [
    CommonModule,
    OrderMasterRoutingModule
  ]
})
export class OrderMasterModule { }
