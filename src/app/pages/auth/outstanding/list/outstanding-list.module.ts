import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from 'app/shared/shared.module';

import { OutstandingListRoutingModule } from "./outstanding-list-routing.module";

import { OutstandingListComponent } from "./outstanding-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    OutstandingListRoutingModule,
    SharedModule
  ],
  exports: [],
  declarations: [
    OutstandingListComponent
  ],
  providers: [],
})
export class OutstandingListModule { }
