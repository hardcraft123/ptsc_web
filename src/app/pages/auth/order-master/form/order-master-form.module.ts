import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { OrderMasterFormRoutingModule } from "./order-master-form-routing.module";

import { OrderMasterFormComponent } from "./order-master-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    OrderMasterFormRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    OrderMasterFormComponent
  ],
  providers: [],
})
export class OrderMasterFormModule { }
