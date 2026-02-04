import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';

@Component({
  selector: 'app-challan-list',
  templateUrl: './challan-list.component.html',
  styleUrls: ['./challan-list.component.scss']
})

export class ChallanListComponent {

  itemArray: any;
  paginationData: any = {
    total: 0,
    from: 0,
    to: 0,
    prev_page_url: null,
    next_page_url: null,
    per_page: 15,
    current_page: 1
  };
  search: any = {
    customer_name: '',
    mobile: '',
    date: '',
    challan_no: '',
    quality: '',
    size_inch_length: '',
    size_inch_width: '',
    gsm: '',
    bdls: '',
    pkt_grs: '',
    sheets: '',
    weight: '',
    delivery_at: '',
    status: ''
  }
  key: any = 'customer_name';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['customer_name'] = '';
    this.search['mobile'] = '';
    this.search['date'] = '';
    this.search['challan_no'] = '';
    this.search['quality'] = '';
    this.search['size_inch_length'] = '';
    this.search['size_inch_width'] = '';
    this.search['gsm'] = '';
    this.search['bdls'] = '';
    this.search['pkt_grs'] = '';
    this.search['sheets'] = '';
    this.search['weight'] = '';
    this.search['delivery_at'] = '';
    this.search['status'] = '';
    this.getData();
  }

  sort(key = '') {
    if (key !== '') {
      this.key = key;
      if (this.reverse) {
        this.order = 'asc';
        this.class = 'fa fa-sort-alpha-asc';
      } else {
        this.order = 'desc';
        this.class = 'fa fa-sort-alpha-desc';
      }
    } else {
      this.key = '';
      this.order = '';
    }
    this.reverse = !this.reverse;
    this.getData(this.paginationData.current_page);
  }

  getData(page = 1) {
    this.apiService.get('challan-list?page=' + page+
    '&search[customer_name]='+this.search.customer_name+
    '&search[mobile]='+this.search.mobile+
    '&search[date]='+this.search.date+
    '&search[challan_no]='+this.search.challan_no+
    '&search[quality]='+this.search.quality+
    '&search[size_inch_length]='+this.search.size_inch_length+
    '&search[size_inch_width]='+this.search.size_inch_width+
    '&search[gsm]='+this.search.gsm+
    '&search[bdls]='+this.search.bdls+
    '&search[pkt_grs]='+this.search.pkt_grs+
    '&search[sheets]='+this.search.sheets+
    '&search[weight]='+this.search.weight+
    '&search[delivery_at]='+this.search.delivery_at+
    '&search[status]='+this.search.status+
    '&sort['+this.key+']='+ this.order
    ).then((data: any) => {
			let l_data:any = data.data;
			this.itemArray = l_data.data;
			this.paginationData = {
				total: l_data.total,
				from: l_data.from,
				to: l_data.to,
				prev_page_url: l_data.prev_page_url,
				next_page_url: l_data.next_page_url,
				per_page: l_data.per_page,
				current_page: l_data.current_page,
				id: 'response-list'
			}
		}).catch(err => {
      this.itemArray = [];
      this.paginationData = {
        total: 0,
        from: 0,
        to: 0,
        prev_page_url: null,
        next_page_url: null,
        per_page: 20,
        current_page: 1,
        id: 'response-list'
      };
    })
  }
}
