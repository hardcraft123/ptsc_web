import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OutstandingsRoutingModule } from './outstandings-routing.module';
import { OutstandingsComponent } from './outstandings.component';


@NgModule({
  declarations: [
    OutstandingsComponent
  ],
  imports: [
    CommonModule,
    OutstandingsRoutingModule
  ]
})
export class OutstandingsModule { }
