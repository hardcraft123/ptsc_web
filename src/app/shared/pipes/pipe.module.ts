import { NgModule } from '@angular/core';
import {CommonModule} from "@angular/common";

import { FilterPipe } from './filter.pipe';
import { SearchPipe } from './search.pipe';
import { ShortNamePipe } from './short-name.pipe';
import { DateTimePipe } from './date.pipe';

@NgModule({
  declarations:[FilterPipe, SearchPipe, ShortNamePipe, DateTimePipe],
  imports:[CommonModule],
  exports:[FilterPipe, SearchPipe, ShortNamePipe, DateTimePipe]
})

export class PipeModule{}
