import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { URLS } from 'app/shared/constants/urls';
import { ApiService } from 'app/shared/services/api.service';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-stock-master',
  templateUrl: './stock-master.component.html',
  styleUrls: ['./stock-master.component.scss']
})

export class StockMasterComponent implements OnDestroy {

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
    gsm: '',
    size_inch_length: '',
    size_inch_width: '',
    size_cms_length: '',
    size_cms_width: '',
    pkt_grs_weight: '',
    sheet: '',
    bdls: '',
    pkt_grs: '',
    pkg_mode: '',
    weight: '',
    quality: '',
    gwd: '',
    loc: ''
  }
  key: any = 'id';
  order: any = 'asc';

  class: any = 'fa fa-sort-alpha-desc';

  reverse = true;
  totalStockWeight = '0.00';
  
  location = 'MH';
  private routeSub: Subscription;
  constructor(private apiService: ApiService, private route: ActivatedRoute) {
  }

  ngOnInit() {
    this.routeSub = this.route.paramMap.subscribe(params => {
      const location = params.get('location');
      this.location = location ? location : 'MH';
      this.getTotalStockWeight();
      this.getData();
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }

  getReset() {
    this.search['gsm'] = '';
    this.search['size_inch_length'] = '';
    this.search['size_inch_width'] = '';
    this.search['size_cms_length'] = '';
    this.search['size_cms_width'] = '';
    this.search['pkt_grs_weight'] = '';
    this.search['sheet'] = '';
    this.search['bdls'] = '';
    this.search['pkt_grs'] = '';
    this.search['pkg_mode'] = '';
    this.search['weight'] = '';
    this.search['quality'] = '';
    this.search['gwd'] = '';
    this.search['loc'] = '';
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
    const outsideAPI = this.location == 'GJ' ? URLS.PAPER_HUB_API : null;
    this.apiService.get('stock-master?page=' + page+
    '&search[gsm]='+this.search.gsm+
    '&search[size_inch_length]='+this.search.size_inch_length+
    '&search[size_inch_width]='+this.search.size_inch_width+
    '&search[size_cms_length]='+this.search.size_cms_length+
    '&search[size_cms_width]='+this.search.size_cms_width+
    '&search[pkt_grs_weight]='+this.search.pkt_grs_weight+
    '&search[sheet]='+this.search.sheet+
    '&search[bdls]='+this.search.bdls+
    '&search[pkt_grs]='+this.search.pkt_grs+
    '&search[pkg_mode]='+this.search.pkg_mode+
    '&search[weight]='+this.search.weight+
    '&search[quality]='+this.search.quality+
    '&search[gwd]='+this.search.gwd+
    '&search[loc]='+this.search.loc+
    '&sort['+this.key+']='+ this.order, outsideAPI
    ).then((data: any) => {
			let l_data:any = data.data;
			this.itemArray = l_data.data;
      this.itemArray.forEach(element => {
        element.eta = this.getETAText(element.eta);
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

  getTotalStockWeight() {
    const outsideAPI = this.location == 'GJ' ? URLS.PAPER_HUB_API : null;
    this.apiService.get('total-stock-weight', outsideAPI).then((data: any) => {
      this.totalStockWeight = data.data;
    }).catch(err => {
    })
  }

  getETAText(eta: any) {
    if (!eta) return '';
    const etaDate = new Date(eta);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    etaDate.setHours(0, 0, 0, 0);
    return etaDate <= today ? 'Available' : eta;
  }
}
