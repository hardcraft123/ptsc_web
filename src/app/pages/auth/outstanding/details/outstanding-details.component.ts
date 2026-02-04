import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'app/shared/services/api.service';
import { NotifyService } from 'app/shared/services/notify.service';

@Component({
  selector: 'app-outstanding-details',
  templateUrl: './outstanding-details.component.html',
  styleUrls: ['./outstanding-details.component.scss']
})

export class OutstandingDetailsComponent {

  id = null;
  outstandingObj = null;

  constructor(private apiService: ApiService, private route: ActivatedRoute, private fb: FormBuilder, private notifyService: NotifyService,
    private location: Location) {
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = +params['id']; // (+) converts string 'id' to a number
      this.getData(this.id);
    });
  }

  getData(id: any) {
    this.apiService.get("outstanding/" + id)
      .then((data: any) => {
        this.outstandingObj = data.data[0];
      })
  }

  cancel() {
    this.location.back();
  }

}

