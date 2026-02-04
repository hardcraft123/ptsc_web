import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { CustomerMasterRoutingModule } from "./customer-master-routing.module";


@NgModule({
  imports: [
    CommonModule,
    CustomerMasterRoutingModule
  ]
})
export class CustomerMasterModule { }
