import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-order-master-form',
  templateUrl: './order-master-form.component.html',
  styleUrls: ['./order-master-form.component.scss']
})

export class OrderMasterFormComponent {

  id: any = "new";
  userForm: FormGroup;
  orderDetails: any;
  userLevels = [];
  formTouched: boolean = false;
  isProcessing: boolean = false;
  errors: any;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {

    this.userForm = fb.group({
      "status": [''],
      "challan_number": ['']
    })
    this.resetErrorMessages();
  }

  resetErrorMessages() {
    this.errors = {
      "status": [""],
      "challan_number": [""]
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = +params['id']; // (+) converts string 'id' to a number
      this.getData(this.id);
    });
  }

  getData(id: any) {
    this.apiService.get("order-master/" + id)
      .then((data: any) => {
        let l_data: any = data.data;
        switch(l_data.status) {
          case "Pending":
            l_data.status = "P";
            break;
          case "Booked":
            l_data.status = "B";
            break;
          case "Not In Stock":
            l_data.status = "NS";
            break;
          default:
            l_data.status = "C";
            break;
        }
        this.orderDetails = l_data;
        this.userForm.patchValue(l_data);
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
    this.apiService.put("order-master/" + this.id, userForm.value)
    .then(data => {
      this.isProcessing = false;
      this.notifyService.show({ title: 'Success', message: 'Order updated successfully' });
      this.cancel();
    })
    .catch(error => {
      this.isProcessing = false;
      if (typeof error.errors !== 'undefined')
        this.errors = error.errors;
    })
  }


}

