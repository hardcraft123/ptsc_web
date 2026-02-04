import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-product-group-form',
  templateUrl: './product-group-form.component.html',
  styleUrls: ['./product-group-form.component.scss']
})

export class ProductGroupFormComponent {

  id: any = "new";
  userForm: FormGroup;
  data: any;
  userLevels = [];
  formTouched: boolean = false;
  isProcessing: boolean = false;
  errors: any;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {

    this.userForm = fb.group({
      "id": [this.id, Validators.required],
      "group_name": ["", Validators.required],
      "pkg_mode": [0, Validators.required],
      "is_reel": ["No", Validators.required]
    })
    this.resetErrorMessages();
  }

  resetErrorMessages() {
    this.errors = {
      "group_name": [""],
      "pkg_mode": [""],
      "is_reel": [""]
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id'] == 'new') {
        this.id = "new";
      } else {
        this.id = +params['id']; // (+) converts string 'id' to a number
        this.getData(this.id);
      }
    });
  }

  getData(id: any) {
    this.apiService.get("product-group/" + id)
      .then(data => {
        let l_data: any = data;
        this.userForm.patchValue(l_data.data);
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
    this.resetErrorMessages();
    this.isProcessing = true;
    if (userForm.value.id == "new") {
      this.apiService.post("product-group", userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'Product Group added successfully' });
          this.cancel();
        })
        .catch(error => {
          this.isProcessing = false;
          if (typeof error.errors !== 'undefined')
            this.errors = error.errors;
        })
    } else {
      this.apiService.put("product-group/" + userForm.value.id, userForm.value)
        .then(data => {
          this.isProcessing = false;
          this.notifyService.show({ title: 'Success', message: 'Product Group updated successfully' });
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

