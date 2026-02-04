import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { OptionMasterFormRoutingModule } from "./option-master-form-routing.module";

import { OptionMasterFormComponent } from "./option-master-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    OptionMasterFormRoutingModule
  ],
  exports: [],
  declarations: [
    OptionMasterFormComponent
  ],
  providers: [],
})
export class OptionMasterFormModule { }
