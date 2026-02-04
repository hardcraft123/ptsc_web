import { Injectable } from '@angular/core';
import { NgbDateParserFormatter, NgbDateStruct } from "@ng-bootstrap/ng-bootstrap";
import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})

export class CustomeNgbDatePickerService extends NgbDateParserFormatter {

  public placeholder = '';

  constructor() {
    super();
    this.placeholder = this.getDatePattern((new Intl.DateTimeFormat()).resolvedOptions().locale);
  }

  getDatePattern(locale) {
    return "DD-MM-YYYY";
  }

  parse(value: string): NgbDateStruct {
    if (value) {
      value = value.trim();
      let mdt = moment(value, this.placeholder)
    }
    return null;
  }

  format(date: NgbDateStruct): string {
    if (!date) return '';
    let mdt = moment([date.year, date.month - 1, date.day]);
    if (!mdt.isValid()) return '';
    return mdt.format(this.placeholder);
  }
}