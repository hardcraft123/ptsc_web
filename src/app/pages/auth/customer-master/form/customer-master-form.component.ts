import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-customer-master-form',
  templateUrl: './customer-master-form.component.html',
  styleUrls: ['./customer-master-form.component.scss']
})

export class CustomerMasterFormComponent {

  id: any = "new";
  userForm: FormGroup;
  data: any;
  userLevels = [];
  formTouched: boolean = false;
  isProcessing: boolean = false;
  errors: any;
  option1 = false;
  option2 = false;
  option3 = false;
  option4 = false;
  listProducts = [];
  productsCheckboxValues = [];
  qualities = [];
  selectedQualities = [];

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {

    this.userForm = fb.group({
      "id": [this.id, Validators.required],
      "company_name": ["", Validators.required],
      "client_name": [""],
      "email": [""],
      "mobile": [""],
      "active": ["1"],
      "stock_active": ["0"],
      "password": [""],
      "max_allowed_devices": ["2", [Validators.min(1)]],
      "quality": [true],
      "gsm": [true],
      "size_inch": [true],
      "total_ups": [true],
      "utilization": [true],
      "sheet_weight": [true],
      "bundle": [true],
      "total_sheet": [true],
      "gwd": [true],
      "reel_quality": [true],
      "reel_gsm": [true],
      "reel_size_inch": [true],
      "reel_total_ups": [true],
      "reel_utilization": [true],
      "reel_sheet_weight": [true],
      "reel_bundle": [true],
      "reel_total_sheet": [true],
      "reel_gwd": [true]
    })
    this.resetErrorMessages();
  }

  resetErrorMessages() {
    this.errors = {
      "company_name": [""],
      "client_name": [""],
      "email": [""],
      "mobile": [""],
      "max_allowed_devices": [""],
      "active": [""],
      "stock_active": [""],
      "password": [""]
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.getMasters().then(() => {
        if (params['id'] == 'new') {
          this.id = "new";
        } else {
          this.id = +params['id']; // (+) converts string 'id' to a number
          this.getData(this.id);
        }
      });
    });
  }

  getData(id: any) {
    this.apiService.get("customer-master/" + id)
      .then((data: any) => {
        let l_data: any = data.data;
        l_data.bundle = l_data.stock_columns.bundle == 'Yes' ? true : false;
        l_data.gsm = l_data.stock_columns.gsm == 'Yes' ? true : false;
        l_data.quality = l_data.stock_columns.quality == 'Yes' ? true : false;
        l_data.sheet_weight = l_data.stock_columns.sheet_weight == 'Yes' ? true : false;
        l_data.size_inch = l_data.stock_columns.size_inch == 'Yes' ? true : false;
        l_data.total_sheet = l_data.stock_columns.total_sheet == 'Yes' ? true : false;
        l_data.total_ups = l_data.stock_columns.total_ups == 'Yes' ? true : false;
        l_data.utilization = l_data.stock_columns.utilization == 'Yes' ? true : false;
        l_data.gwd = l_data.stock_columns.gwd == 'Yes' ? true : false;


        l_data.reel_bundle = l_data.stock_columns_reel?.bundle == 'Yes' ? true : false;
        l_data.reel_gsm = l_data.stock_columns_reel?.gsm == 'Yes' ? true : false;
        l_data.reel_quality = l_data.stock_columns_reel?.quality == 'Yes' ? true : false;
        l_data.reel_sheet_weight = l_data.stock_columns_reel?.sheet_weight == 'Yes' ? true : false;
        l_data.reel_size_inch = l_data.stock_columns_reel?.size_inch == 'Yes' ? true : false;
        l_data.reel_total_sheet = l_data.stock_columns_reel?.total_sheet == 'Yes' ? true : false;
        l_data.reel_total_ups = l_data.stock_columns_reel?.total_ups == 'Yes' ? true : false;
        l_data.reel_utilization = l_data.stock_columns_reel?.utilization == 'Yes' ? true : false;
        l_data.reel_gwd = l_data.stock_columns_reel?.gwd == 'Yes' ? true : false;
        l_data.max_allowed_devices = +l_data.max_allowed_devices;
        this.userForm.patchValue(l_data);
        if (l_data.mobile_show_stocks_from) {
          this.option1 = l_data.mobile_show_stocks_from.includes('PTL');
          this.option2 = l_data.mobile_show_stocks_from.includes('Paper Hub');
          this.option3 = l_data.mobile_show_stocks_from.includes('Pap Tech');
          this.option4 = l_data.mobile_show_stocks_from.includes('Parekh');
        }
        const selectedProductsMap = {}
        l_data.selectedProducts.forEach(selectedProductId => {
            selectedProductsMap[selectedProductId] = true;
        });
        this.listProducts.forEach((product, index) => {
          if (selectedProductsMap[product.id]) {
            this.productsCheckboxValues[index] = true;
          }
        });

        this.selectedQualities = l_data.selectedQualities.map(quality => +quality);
      })
  }

  getMasters() {
    return new Promise((res, rej) => {
      this.apiService.get('API_search/getMasters?get_unique_qualities=true')
        .then((response: any) => {
          if (response?.data) {
            this.listProducts = response.data.product_group;
            this.listProducts.forEach(() => this.productsCheckboxValues.push(false));

            this.qualities = response.data.qualities;
            res(true);
          }
        }, err => rej());
    });
  }

  selectAll() {
    this.selectedQualities = this.qualities.map(item => item.id);
  }

  clearAll() {
    this.selectedQualities = [];
  }

  cancel() {
    this.location.back();
  }

  addOrUpdate(userForm) {
    this.formTouched = true;
    if (userForm.invalid) {
      return false;
    }
    this.resetErrorMessages();
    this.isProcessing = true;

    let value = this.option1 ? 'PTL' : '';
    value = this.option2 ? (value ? value + ',' + 'Paper Hub' : 'Paper Hub') : value;
    value = this.option3 ? (value ? value + ',' + 'Pap Tech' : 'Pap Tech') : value;
    value = this.option4 ? (value ? value + ',' + 'Parekh' : 'Parekh') : value;
    userForm.value.mobile_show_stocks_from = value;
    userForm.max_allowed_devices = +userForm.value.max_allowed_devices;
    
    userForm.value.selectedProducts = [];
    this.productsCheckboxValues.forEach((productIsChecked, index) => {
      if (productIsChecked) {
        userForm.value.selectedProducts.push(this.listProducts[index].id);
      }
    });

    if (userForm.value.selectedProducts.length == 0) {
      delete userForm.value.selectedProducts
    }


    if (this.selectedQualities.length > 0) {
      userForm.value.selectedQualities = [];
      this.selectedQualities.forEach(quality => {
        userForm.value.selectedQualities.push(quality);
      })
    }

    if (userForm.value.id == "new") {
      this.apiService.post("customer-master", userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'Customer added successfully' });
          this.cancel();
        })
        .catch(error => {
          this.isProcessing = false;
          if (typeof error.errors !== 'undefined')
            this.errors = error.errors;
        })
    } else {
      this.apiService.put("customer-master/" + userForm.value.id, userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'Customer updated successfully' });
          this.cancel();
        })
        .catch(error => {
          this.isProcessing = false;
          if (typeof error.errors !== 'undefined')
            this.errors = error.errors;
        })
    }
  }


}

