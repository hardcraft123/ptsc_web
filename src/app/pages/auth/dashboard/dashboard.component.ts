import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';
import { IMyDrpOptions } from 'mydaterangepicker';
import * as moment from 'moment';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent {
  active = 1;
  hasDataLoaded = {
    "1": false,
    "2": false,
    "3": false,
    "4": false
  }

  public myDateRangePickerOptions: IMyDrpOptions = {
    dateFormat: 'dd-mm-yyyy',
    editableDateRangeField: false,
    selectorWidth: '100%',
  };
  
  sales_date: any = {
    beginDate: null,
    endDate: null
  };
  salesArray = [];

  customer_outstanding_date: any = {
    beginDate: null,
    endDate: null
  };
  outstandingArray = [];

  fastestSellingArrayActual = [];
  fastestSellingArray = [];
  fastestSellingSearch = {
    size: '',
    gsm: '',
    total_weight: '',
    quality: '',
  }

  popupModel;
  searchSizeArray = [];

  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
    this.activeIdChange();
  }

  activeIdChange() {
    if (!this.hasDataLoaded[this.active]) {
      const prevFiveDate = moment().add(-5, 'days');
      const currentDate = moment();
      switch(this.active) {
        case 1:
          this.sales_date.beginDate = {
            year: prevFiveDate.year(),
            month: prevFiveDate.month()+1,
            day: prevFiveDate.date()
          };
          this.sales_date.endDate = {
            year: currentDate.year(),
            month: currentDate.month()+1,
            day: currentDate.date()
          }
          this.getSalesTile(prevFiveDate.format("DD-MM-YYYY") + ' - ' + currentDate.format("DD-MM-YYYY"));
          break;
        case 2:
          this.customer_outstanding_date.beginDate = {
            year: prevFiveDate.year(),
            month: prevFiveDate.month()+1,
            day: prevFiveDate.date()
          };
          
          this.customer_outstanding_date.endDate = {
            year: currentDate.year(),
            month: currentDate.month()+1,
            day: currentDate.date()
          }
          this.getOutstandingTile(prevFiveDate.format("DD-MM-YYYY") + ' - ' + currentDate.format("DD-MM-YYYY"));
          break;
        case 3:
          this.GetFastestSellingTile();
          break;
        case 4:
          this.popupModel = {
            year: currentDate.year(),
            month: currentDate.month()+1,
            day: currentDate.date()
          }
          this.GetCustomerSearchHistory(currentDate.format("DD-MM-YYYY"));
          break;
      }
      this.hasDataLoaded[this.active] = true;
    }
  }

  getSalesTile(date) {
    const dateRange = date.split(" - ");
    this.apiService.get('sales_tile?start=' + moment(dateRange[0], "DD-MM-YYYY").format("YYYY-MM-DD") + '&end=' + moment(dateRange[1], "DD-MM-YYYY").format("YYYY-MM-DD")
    ).then((data: any) => {
      this.salesArray = data;
		}).catch(err => {
      this.salesArray = [];
    })
  }

  GetFastestSellingTile() {
    this.apiService.get('fastest_selling_tile').then((data: any) => {
      this.fastestSellingArrayActual = data;
      this.fastestSellingArray = data;
		}).catch(err => {
      this.fastestSellingArrayActual = [];
      this.fastestSellingArray = [];
    })
  }

  GetFastestSellingTileSearch() {
    let fastestSellingArray0 = [];
    this.fastestSellingArrayActual.forEach(item => {
      let isPresent = true;
      if (this.fastestSellingSearch.size && this.fastestSellingSearch.size != ''){
        const text = item.size_inch_length + " X " + item.size_inch_width;
        if (!text.includes(this.fastestSellingSearch.size)) {
          isPresent = false;
        }
      }
      if (isPresent) {
        fastestSellingArray0.push(item);
      }
    })
    let fastestSellingArray1 = [];
    fastestSellingArray0.forEach(item => {
      let isPresent = true;
      if (this.fastestSellingSearch.gsm && this.fastestSellingSearch.gsm != ''){
        if (!item.gsm.includes(this.fastestSellingSearch.gsm)) {
          isPresent = false;
        }
      }
      if (isPresent) {
        fastestSellingArray1.push(item);
      }
    })
    let fastestSellingArray2 = [];
    fastestSellingArray1.forEach(item => {
      let isPresent = true;
      if (this.fastestSellingSearch.total_weight && this.fastestSellingSearch.total_weight != ''){
        if (!item.total_weight.includes(this.fastestSellingSearch.total_weight)) {
          isPresent = false;
        }
      }
      if (isPresent) {
        fastestSellingArray2.push(item);
      }
    })
    let fastestSellingArray3 = [];
    fastestSellingArray2.forEach(item => {
      let isPresent = true;
      if (this.fastestSellingSearch.quality && this.fastestSellingSearch.quality != ''){
        if (!item.quality.includes(this.fastestSellingSearch.quality)) {
          isPresent = false;
        }
      }
      if (isPresent) {
        fastestSellingArray3.push(item);
      }
    })
    this.fastestSellingArray = fastestSellingArray3;
  }

  getOutstandingTile(date) {
    const dateRange = date.split(" - ");
    this.apiService.get('outstanding_tile?start=' + moment(dateRange[0], "DD-MM-YYYY").format("YYYY-MM-DD") + '&end=' + moment(dateRange[1], "DD-MM-YYYY").format("YYYY-MM-DD")
    ).then((data: any) => {
      this.outstandingArray = data;
		}).catch(err => {
      this.outstandingArray = [];
    })
  }

  GetCustomerSearchHistory(date) {
    this.apiService.get('customer_search_history_tile?date=' + moment(date, "DD-MM-YYYY").format("YYYY-MM-DD")).then((data: any) => {
      this.searchSizeArray = data;
		}).catch(err => {
      this.searchSizeArray = [];
    })
  }

  onSalesDateRangeSelection(event): void {
    if (event.formatted && event.formatted != '') {
      this.getSalesTile(event.formatted);
    } else {
      this.salesArray = [];
    }
  }

  onOutstandingDateRangeSelection(event): void {
    if (event.formatted && event.formatted != '') {
      this.getOutstandingTile(event.formatted);
    } else {
      this.outstandingArray = [];
    }
  }

  changeDate(event) {
    if (event && typeof event === 'object' && event.year != null) {
      this.GetCustomerSearchHistory(event.day + "-" + event.month + "-" + event.year );
    }
  }
}
