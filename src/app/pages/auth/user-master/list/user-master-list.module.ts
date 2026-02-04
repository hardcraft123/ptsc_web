import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { UserMasterListRoutingModule } from "./user-master-list-routing.module";

import { UserMasterListComponent } from "./user-master-list.component";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NgxPaginationModule,
    UserMasterListRoutingModule
  ],
  exports: [],
  declarations: [
    UserMasterListComponent
  ],
  providers: [],
})
export class UserMasterListModule { }
