import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-product-group-list',
  templateUrl: './product-group-list.component.html',
  styleUrls: ['./product-group-list.component.scss']
})

export class ProductGroupListComponent {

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
    group_name: '',
    is_reel: '',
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
    this.search['group_name'] = '';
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
    this.apiService.get('product-group?page=' + page +
      '&search[group_name]=' + this.search.group_name +
      '&search[is_reel]=' + this.search.is_reel +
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

  // Open default modal
  open(content, id) {
    this.modalService.open(content).result.then((result) => {
      this.apiService.delete("product-group/"+id)
      .then((data: any) => {
        this.notifyService.show({ title: 'Success', message: 'Product Group successfully deleted !' });
        this.getData();
      });
    }, (reason) => {
      this.getData();
    });
  }
}
