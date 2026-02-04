import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';
import * as _ from 'lodash';

@Component({
  selector: 'app-search-size',
  templateUrl: './search-size.component.html',
  styleUrls: ['./search-size.component.scss']
})

export class SearchSizeComponent {

  itemArray: any;
  itemArrayBK: any;
  itemArrayReel: any;
  itemArrayBKReel: any;
  productGroups = [];
  length = '';
  width = '';
  gsm = '';
  quality = '';
  group_name = '';
  companies = [{
    id: 'PTL',
    label: 'PTL'
  },{
    id: 'Pap Tech',
    label: 'Pap Tech'
  },{
    id: 'Paper Hub',
    label: 'Pap Tech - Ahmedabad'
  },{
    id: 'Parekh',
    label: 'Parekh'
  }];
  company = '';


  search: any = {
    company: '',
    product_group: '',
    quality: '',
    gsm: '',
    Size_INCH: '',
    total_ups: '',
    utiliz: '',
    gwd: '',
    bundle: '',
    total_sheet: ''
  }

  search_reel: any = {
    company: '',
    product_group: '',
    quality: '',
    gsm: '',
    Size_INCH: '',
    total_ups: '',
    utilization: '',
    gwd: '',
    bundle: '',
    total_sheet: ''
  }

  showLoader = false;

  constructor(private apiService: ApiService, private notifyService: NotifyService) {
  }

  ngOnInit() {
    this.getUserLevels();
  }

  getUserLevels() {
    this.apiService.get("all-product-group")
      .then((data: any) => {
        this.productGroups = data.data;
      })
  }

  searchSize() {
    if (this.length != '' && this.width != '' && this.gsm != '') {
      this.showLoader = true;
      this.resetSearch();
      this.apiService.post("search-size", {
        length: this.length,
        width: this.width, gsm: this.gsm, group_name: this.group_name, company: this.company, quality: this.quality
      })
        .then((data: any) => {
          this.itemArray = data.data['list'];
          this.itemArrayBK = data.data['list'];
          this.itemArrayReel = data.data['reel_list'];
          this.itemArrayBKReel = data.data['reel_list'];
          this.showLoader = false;
        })
        .catch(error => {
          this.itemArray = [];
          this.itemArrayBK = [];
          this.itemArrayReel = [];
          this.itemArrayBKReel = [];
          this.showLoader = false;
        })
    } else {
      this.notifyService.show({ title: 'Opps', message: 'Please enter Length/Width/GSM ' }, 'error');
    }
  }

  reverse() {
    let temp = this.length
    this.length = this.width;
    this.width = temp;
    this.searchSize();
  }

  getData() {
    this.itemArray = _.cloneDeep(this.itemArrayBK);
    for (let searchItem in this.search) {
      if (this.search[searchItem] != null && this.search[searchItem] != '') {
        this.itemArray = this.itemArray.filter(item => {
          if (item[searchItem] != null && item[searchItem] != '') {
            return item[searchItem].toString().toLowerCase().indexOf(this.search[searchItem].toString().toLowerCase()) > -1;
          }
          return false;
        });
      }
    }
  }

  getDataReel() {
    this.itemArrayReel = _.cloneDeep(this.itemArrayBKReel);
    for (let searchItem in this.search_reel) {
      if (this.search_reel[searchItem] != null && this.search_reel[searchItem] != '') {
        this.itemArrayReel = this.itemArrayReel.filter(item => {
          if (item[searchItem] != null && item[searchItem] != '') {
            return item[searchItem].toString().toLowerCase().indexOf(this.search_reel[searchItem].toString().toLowerCase()) > -1;
          }
          return false;
        });
      }
    }
  }

  resetSearch() {
    this.search = {
      company: '',
      product_group: '',
      quality: '',
      gsm: '',
      Size_INCH: '',
      total_ups: '',
      utiliz: '',
      gwd: '',
      bundle: '',
      total_sheet: ''
    }
    
    this.search_reel = {
      company: '',
      product_group: '',
      quality: '',
      gsm: '',
      Size_INCH: '',
      total_ups: '',
      utilization: '',
      gwd: '',
      bundle: '',
      total_sheet: ''
    }
  }
}
