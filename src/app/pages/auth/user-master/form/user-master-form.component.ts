import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-user-master-form',
  templateUrl: './user-master-form.component.html',
  styleUrls: ['./user-master-form.component.scss']
})

export class UserMasterFormComponent {

  id: any = "new";
  userForm: FormGroup;
  data: any;
  userLevels = [];
  formTouched: boolean = false;
  isProcessing: boolean = false;
  errors: any;

  menus = {
    dashboard: false,
    user_master: false,
    customer_master: false,
    order_master: false,
    challan_list: false,
    outstanding_master: false,
    stock_master: false,
    upload_stock: false,
    option_master: false,
    search_history: false,
    search_report: false,
    push_notification: false,
    search_size: false,
    product_group: false,
    quality_master: false,
    find_nearestsize: false
  }

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {

    this.userForm = fb.group({
      "id": [this.id, Validators.required],
      "employee_name": ["", Validators.required],
      "userlevel": ["", Validators.required],
      "email_id": ["", Validators.required],
      "user_status": ["0", Validators.required],
      "password": [""]
    })
    this.resetErrorMessages();
    this.getUserLevels();
  }

  resetErrorMessages() {
    this.errors = {
      "employee_name": [""],
      "userlevel": [""],
      "email_id": [""],
      "user_status": [""],
      "password": [""]
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id'] == 'new') {
        this.id = "new";
        this.userForm.get("password").setValidators([Validators.required]);
        this.userForm.get("password").updateValueAndValidity();
      } else {
        this.id = +params['id']; // (+) converts string 'id' to a number
        this.getData(this.id);
      }
    });
  }

  getUserLevels() {
    this.apiService.get("user-levels")
      .then((data: any) => {
        this.userLevels = data.data;
      })
  }

  getData(id: any) {
    this.apiService.get("user-master/" + id)
      .then(data => {
        let l_data: any = data;
        this.userForm.patchValue(l_data.data);
        if (l_data?.data?.menus) {
          l_data.data.menus.split(',').forEach(key => {
            this.menus[key] = true;
          })
        }
      })
  }

  cancel() {
    this.location.back();
  }

  addOrUpdate(userForm) {
    this.formTouched = true;
    if (userForm.invalid) {
      return false;
    }
    var result = Object.keys(this.menus).filter(key => { return this.menus[key] }).map(function (key) {
      return key;
    }).join(',');
    this.resetErrorMessages();
    userForm.value.menus = result;
    this.isProcessing = true;
    if (userForm.value.id == "new") {
      this.apiService.post("user-master", userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'User added successfully' });
          this.cancel();
        })
        .catch(error => {
          this.isProcessing = false;
          if (typeof error.errors !== 'undefined')
            this.errors = error.errors;
        })
    } else {
      this.apiService.put("user-master/" + userForm.value.id, userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'User updated successfully' });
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

