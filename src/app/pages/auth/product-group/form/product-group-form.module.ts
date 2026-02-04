import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { ProductGroupFormRoutingModule } from "./product-group-form-routing.module";

import { ProductGroupFormComponent } from "./product-group-form.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ProductGroupFormRoutingModule
  ],
  exports: [],
  declarations: [
    ProductGroupFormComponent
  ],
  providers: [],
})
export class ProductGroupFormModule { }
