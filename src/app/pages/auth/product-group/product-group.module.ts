import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { ProductGroupRoutingModule } from "./product-group-routing.module";


@NgModule({
  imports: [
    CommonModule,
    ProductGroupRoutingModule
  ]
})
export class ProductGroupModule { }
