import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';

@Component({
  selector: 'app-outstanding-list',
  templateUrl: './outstanding-list.component.html',
  styleUrls: ['./outstanding-list.component.scss']
})

export class OutstandingListComponent {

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
    date: '',
    customer_name: '',
    mobile: '',
    voucher_type: '',
    total_amount: '',
    part_paid: '',
    balance: ''
  }
  key: any = 'date';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['date'] = '';
    this.search['customer_name'] = '';
    this.search['mobile'] = '';
    this.search['voucher_type'] = '';
    this.search['total_amount'] = '';
    this.search['part_paid'] = '';
    this.search['balance'] = '';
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
    this.apiService.get('outstanding?page=' + page+
    '&search[date]='+this.search.date+
    '&search[customer_name]='+this.search.customer_name+
    '&search[mobile]='+this.search.mobile+
    '&search[voucher_type]='+this.search.voucher_type+
    '&search[total_amount]='+this.search.total_amount+
    '&search[part_paid]='+this.search.part_paid+
    '&search[balance]='+this.search.balance+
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
