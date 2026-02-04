import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { ProductGroupListRoutingModule } from "./product-group-list-routing.module";

import { ProductGroupListComponent } from "./product-group-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    ProductGroupListRoutingModule
  ],
  exports: [],
  declarations: [
    ProductGroupListComponent
  ],
  providers: [],
})
export class ProductGroupListModule { }
