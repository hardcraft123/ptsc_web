import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { ChallanListRoutingModule } from "./challan-list-routing.module";

import { ChallanListComponent } from "./challan-list.component";
import { SharedModule } from 'app/shared/shared.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    ChallanListRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    ChallanListComponent
  ],
  providers: [],
})
export class ChallanListModule { }
