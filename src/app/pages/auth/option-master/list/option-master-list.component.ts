import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-option-master-list',
  templateUrl: './option-master-list.component.html',
  styleUrls: ['./option-master-list.component.scss']
})

export class OptionMasterListComponent {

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
    id: '',
    detail: '',
    value: ''
  }
  key: any = 'id';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  constructor(private apiService: ApiService, private notifyService: NotifyService, private modalService: NgbModal) {
  }

  ngOnInit() {
    this.getData();
  }

  getReset() {
    this.search['id'] = '';
    this.search['detail'] = '';
    this.search['value'] = '';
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
    this.apiService.get('option-master?page=' + page +
      '&search[id]=' + this.search.id +
      '&search[detail]=' + this.search.detail +
      '&search[value]=' + this.search.value +
      '&sort[' + this.key + ']=' + this.order
    ).then((data: any) => {
      let l_data: any = data.data;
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
