import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";

import { AuthRoutingModule } from "./auth-routing.module";
import { ChallanDetailsComponent } from './challan-details/challan-details.component';


@NgModule({
  imports: [
    CommonModule,
    AuthRoutingModule
  ],
  exports: [],
  declarations: [
  
  
    ChallanDetailsComponent
  ],
  providers: [],
})
export class AuthModule { }
