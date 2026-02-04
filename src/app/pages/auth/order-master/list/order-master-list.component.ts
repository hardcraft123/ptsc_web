import { Component } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-order-master-list',
  templateUrl: './order-master-list.component.html',
  styleUrls: ['./order-master-list.component.scss']
})

export class OrderMasterListComponent {

  itemArray: any = [];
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
    id: '',
    group_id: '',
    date: '',
    company_name: '',
    quality: '',
    size_inch_length: '',
    size_inch_width: '',
    gsm: '',
    qty: '',
    delivery_at: '',
    challan_number: '',
    gwd: '',
    company: '',
    status: '',
    is_reel: ''
  }
  key: any = 'id';
  order: any = 'desc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;

  selectedCompanyName = null;
  selectedCustomerId = null;
  selectedCustomerName = '';

  constructor(private apiService: ApiService, private notifyService: NotifyService) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['id'] = '';
    this.search['group_id'] = '';
    this.search['date'] = '';
    this.search['company_name'] = '';
    this.search['quality'] = '';
    this.search['size_inch_length'] = '';
    this.search['size_inch_width'] = '';
    this.search['gsm'] = '';
    this.search['qty'] = '';
    this.search['delivery_at'] = '';
    this.search['challan_number'] = '';
    this.search['gwd'] = '';
    this.search['company'] = '';
    this.search['status'] = '';
    this.search['is_reel'] = '';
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
    this.selectedCompanyName = null;
    this.selectedCustomerId = null;
    this.selectedCustomerName = null;
    this.apiService.get('order-master?page=' + page +
      '&search[id]=' + this.search.id +
      '&search[date]=' + this.search.date +
      '&search[group_id]=' + this.search.group_id +
      '&search[company_name]=' + this.search.company_name +
      '&search[quality]=' + this.search.quality +
      '&search[size_inch_length]=' + this.search.size_inch_length +
      '&search[size_inch_width]=' + this.search.size_inch_width +
      '&search[gsm]=' + this.search.gsm +
      '&search[qty]=' + this.search.qty +
      '&search[delivery_at]=' + this.search.delivery_at +
      '&search[challan_number]=' + this.search.challan_number +
      '&search[gwd]=' + this.search.gwd +
      '&search[company]=' + this.search.company +
      '&search[is_reel]=' + this.search.is_reel +
      '&search[status]=' + this.search.status +
      '&sort[' + this.key + ']=' + this.order
    ).then((data: any) => {
      let l_data: any = data.data;
      this.itemArray = l_data.data;
      this.itemArray.forEach(item => {
        item.isChecked = false;
      });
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

  isEnabled() {
    return this.itemArray.some(item => item.isChecked);
  }

  onSelect(event, item) {
    if (item.isChecked) {
      this.selectedCustomerId = item.cust_id;
      this.selectedCustomerName = item.company_name;
      this.selectedCompanyName = item.company
    } else {
      if (!this.isEnabled()) {
        this.selectedCustomerId = null;
        this.selectedCompanyName = null;
      }
    }
  }

  isCheckboxVisible(order) {
    return !order.challan_number && (!this.selectedCustomerId && !this.selectedCompanyName) || (this.selectedCustomerId == order.cust_id && this.selectedCompanyName == order.company)
  }

  createChallan() {
    const items = this.itemArray.filter(item => item.isChecked);
    const data: any = {
      customer_name: this.selectedCustomerName,
      orders: items
    };
    this.apiService.post('API_status/get_challan_url', { company: this.selectedCompanyName }).then((urldata: any) => {
      if (urldata?.data?.value) {
        this.apiService.plainpost(urldata.data.value, data)
          .then((res: any) => {
            if (res && res.data) {
              const ids = items.map(a => a.id);
              this.apiService.post('add_challan', {
                challan_id: res.data.id,
                order_ids: ids,
                challan_number: res.data.challan_id
              }).then((res: any) => {
                this.notifyService.show({ title: 'Success', message: 'Challan has been created for ' + this.selectedCustomerName });
                this.getData(this.paginationData.current_page);
              }).catch(err => {
                this.notifyService.show({ title: 'Failed', message: 'Something went wrong, while updating challan in orders ! Kindly punch challan manually.' }, 'error');
              });
            } else {
              this.notifyService.show({ title: 'Failed', message: 'API response is not recieved properly ! Kindly punch challan manually.' }, 'error');
            }
          }).catch(err => {
            this.notifyService.show({ title: 'Failed', message: err?.error?.message || 'API response is not recieved properly ! Kindly punch challan manually.' }, 'error');
          });
      } else {
        this.notifyService.show({ title: 'Failed', message: 'Challan creation URL not set !' }, 'error');
      }
    }).catch(err => {
      this.notifyService.show({ title: 'Failed', message: 'Challan creation URL not set !' }, 'error');
    });
  }
}
