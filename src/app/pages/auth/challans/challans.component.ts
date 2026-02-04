import { Component, OnInit } from '@angular/core';
import { ApiService } from 'app/shared/services/api.service';

@Component({
  selector: 'app-challans',
  templateUrl: './challans.component.html',
  styleUrls: ['./challans.component.scss']
})
export class ChallansComponent implements OnInit {

  constructor(private apiService: ApiService) { }
  questionIcon = '../../../../assets/img/question.jpg'; 
  // red question 
   checkIcon = '../../../../assets/img/right.png';
  //  // green check mark
challans = [ 
  // { number: 'SO-5417', date: '17-01-2026', delivery: 'TAKEN BY PARTY', status: 'PENDING' }, { number: 'SO-5396', date: '16-01-2026', delivery: 'TAKEN BY PARTY', status: 'PENDING' }, { number: 'SO-5394', date: '16-01-2026', delivery: 'TAKEN BY PARTY', status: 'PENDING' }, { number: 'G-5886', date: '15-01-2026', delivery: 'TAKEN BY PARTY', status: 'DELIVERED' }, { number: 'G-5827', date: '13-01-2026', delivery: 'TAKEN BY PARTY', status: 'DELIVERED' } 
];
currentUser: any;
  ngOnInit(): void {
    this.currentUser = JSON.parse(localStorage.getItem('__currentUser__') || '{}');
    console.log('Current User:',this.currentUser, this.currentUser?.userDetails?.mobile_no);
    this.getChallanList();
  }

  selectedChallan: any = null;

openChallanDetails(challan: any) {
  this.selectedChallan = challan;
}

getChallanList() {
  const mobile ="8087000299"
  // this.currentUser?.userDetails?.mobile_no && this.currentUser.userDetails.mobile_no.trim() !== ''
  //   ? this.currentUser.userDetails.mobile_no
  //   : JSON.parse(localStorage.getItem('client_mobile_no') || '""');

    this.apiService.get(`API_status/get_challan_list?mobile=${mobile}`)
    .then((res: any) => {
      if(res.status === 'success') {
        this.challans = res.data;
      } else {
        console.error('Failed to fetch challans:', res.message);
        this.challans = [];
      }
    })
    .catch((error) => {
      console.error('Error fetching challans:', error);
    });
}
}
