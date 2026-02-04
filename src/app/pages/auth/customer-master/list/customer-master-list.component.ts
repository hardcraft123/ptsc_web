import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';

@Component({
  selector: 'app-customer-master-list',
  templateUrl: './customer-master-list.component.html',
  styleUrls: ['./customer-master-list.component.scss']
})

export class CustomerMasterListComponent {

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
    company_name: '',
    client_name: '',
    email: '',
    mobile: '',
    active: '',
    stock_active: '',
    otp: ''
  }
  key: any = 'company_name';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['company_name'] = '';
    this.search['client_name'] = '';
    this.search['email'] = '';
    this.search['mobile'] = '';
    this.search['active'] = '';
    this.search['stock_active'] = '';
    this.search['otp'] = '';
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
    this.apiService.get('customer-master?page=' + page+
    '&search[company_name]='+this.search.company_name+
    '&search[client_name]='+this.search.client_name+
    '&search[email]='+this.search.email+
    '&search[mobile]='+this.search.mobile+
    '&search[active]='+this.search.active+
    '&search[stock_active]='+this.search.stock_active+
    '&search[otp]='+this.search.otp+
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
