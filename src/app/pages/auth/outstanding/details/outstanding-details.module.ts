import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { OutstandingDetailsRoutingModule } from "./outstanding-details-routing.module";

import { OutstandingDetailsComponent } from "./outstanding-details.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    OutstandingDetailsRoutingModule
  ],
  exports: [],
  declarations: [
    OutstandingDetailsComponent
  ],
  providers: [],
})
export class OutstandingDetailsModule { }
