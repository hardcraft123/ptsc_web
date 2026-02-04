import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { UserMasterFormRoutingModule } from "./user-master-form-routing.module";

import { UserMasterFormComponent } from "./user-master-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    UserMasterFormRoutingModule
  ],
  exports: [],
  declarations: [
    UserMasterFormComponent
  ],
  providers: [],
})
export class UserMasterFormModule { }
