import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
    name: 'dateTimePipe'
})
export class DateTimePipe implements PipeTransform {

    constructor() { }

    transform(date, currentFormat = 'YYYY-MM-DD', userFormat = 'DD-MM-YYYY HH:mm:ss'): string {
        if (currentFormat == 'Zformat') {
            return moment(date).format(userFormat);
        }
        return moment(date, currentFormat).format(userFormat);
    }
}
