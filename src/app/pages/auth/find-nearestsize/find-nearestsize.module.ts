import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FindNearestsizeRoutingModule } from './find-nearestsize-routing.module';
import { FindNearestsizeComponent } from './find-nearestsize.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    FindNearestsizeComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    FindNearestsizeRoutingModule
  ]
})
export class FindNearestsizeModule { }
