import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { QualityMasterFormRoutingModule } from "./quality-master-form-routing.module";

import { QualityMasterFormComponent } from "./quality-master-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    QualityMasterFormRoutingModule
  ],
  exports: [],
  declarations: [
    QualityMasterFormComponent
  ],
  providers: [],
})
export class QualityMasterFormModule { }
