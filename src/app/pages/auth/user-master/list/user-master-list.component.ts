import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-user-master-list',
  templateUrl: './user-master-list.component.html',
  styleUrls: ['./user-master-list.component.scss']
})

export class UserMasterListComponent {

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
    employee_name: '',
    email_id: '',
    userlevel: '',
    user_status: ''
  }
  key: any = 'employee_name';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  constructor(private apiService: ApiService, private modalService: NgbModal, private notifyService: NotifyService) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['employee_name'] = '';
    this.search['email_id'] = '';
    this.search['userlevel'] = '';
    this.search['user_status'] = '';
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
    this.apiService.get('user-master?page=' + page+
    '&search[employee_name]='+this.search.employee_name+
    '&search[email_id]='+this.search.email_id+
    '&search[userlevel]='+this.search.userlevel+
    '&search[user_status]='+this.search.user_status+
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
  // Open default modal
  clearStock(content, vendor_id) {
    this.modalService.open(content).result.then((result) => {
      this.apiService.get("clear_vendor_stock?vendor_id=" + vendor_id)
      .then((data: any) => {
        this.notifyService.show({ title: 'Success', message: 'Vendor stock cleared successfully !' });
      }).catch(err => {
        this.notifyService.show({ title: 'Failed', message: 'Something went wrong !' }, 'error');
      })
    }, (reason) => {
    });
  }
}
