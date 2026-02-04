import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { CustomerMasterFormRoutingModule } from "./customer-master-form-routing.module";

import { CustomerMasterFormComponent } from "./customer-master-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    CustomerMasterFormRoutingModule,
    NgSelectModule
  ],
  exports: [],
  declarations: [
    CustomerMasterFormComponent
  ],
  providers: [],
})
export class CustomerMasterFormModule { }
