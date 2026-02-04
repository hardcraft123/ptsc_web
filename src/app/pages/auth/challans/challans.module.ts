import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChallansRoutingModule } from './challans-routing.module';
import { ChallansComponent } from './challans.component';


@NgModule({
  declarations: [
    ChallansComponent
  ],
  imports: [
    CommonModule,
    ChallansRoutingModule
  ]
})
export class ChallansModule { }
