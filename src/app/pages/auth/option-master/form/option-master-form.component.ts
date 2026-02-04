import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-option-master-form',
  templateUrl: './option-master-form.component.html',
  styleUrls: ['./option-master-form.component.scss']
})

export class OptionMasterFormComponent {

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

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {

    this.userForm = fb.group({
      "id": ["", Validators.required],
      "option": [""],
      "detail": ["", Validators.required],
      "value": ["", Validators.required]
    })
    this.resetErrorMessages();
  }

  resetErrorMessages() {
    this.errors = {
      "option": [""],
      "detail": [""],
      "value": [""]
    }
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = +params['id']; // (+) converts string 'id' to a number
      this.getData(this.id);
    });
  }

  getData(id: any) {
    this.apiService.get("option-master/" + id)
      .then((data: any) => {
        let l_data: any = data.data;
        if (l_data.option == 'admin_show_stocks_from' || l_data.option == 'mobile_show_stocks_from') {
          if (l_data.value) {
            this.option1 = l_data.value.includes('PTL');
            this.option2 = l_data.value.includes('Paper Hub');
            this.option3 = l_data.value.includes('Parekh');
          }
          l_data.value = 'test';
        }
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
    if (userForm.value.option == 'admin_show_stocks_from' || userForm.value.option == 'mobile_show_stocks_from') {
      let value = this.option1 ? 'PTL' : '';
      value = this.option2 ? (value ? value + ',' + 'Paper Hub' : 'Paper Hub') : value;
      value = this.option3 ? (value ? value + ',' + 'Parekh' : 'Parekh') : value;
      userForm.value.value = value;
    }
    this.apiService.put("option-master/" + userForm.value.id, userForm.value)
      .then(data => {
        this.isProcessing = false;
        this.notifyService.show({ title: 'Success', message: 'Option updated successfully' });
        this.cancel();
      })
      .catch(error => {
        this.isProcessing = false;
        if (typeof error.errors !== 'undefined')
          this.errors = error.errors;
      })
  }


}

