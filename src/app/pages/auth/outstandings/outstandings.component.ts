import { Component, OnInit } from "@angular/core";
import { ApiService } from "app/shared/services/api.service";

@Component({
  selector: "app-outstandings",
  templateUrl: "./outstandings.component.html",
  styleUrls: ["./outstandings.component.scss"],
})
export class OutstandingsComponent implements OnInit {

  outstandingList: any = {};
  outstandingData: any[] = [];
  summaryData: any[] = [];
  outstandingTotal = 0;

  companyName: string = "";
  showDownloadOption = false;

  currentUser: any;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.currentUser = JSON.parse(
      localStorage.getItem("__currentUser__") || "{}"
    );

    this.getOptions();          // ✅ Ionic equivalent
    this.getOutstandingList();  // ✅ main data
  }

  /* ---------------- OPTIONS (Download button) ---------------- */

  getOptions() {
    this.apiService
      .get("API_status/option_masters")
      .then((res: any) => {
        if (res?.data) {
          res.data.forEach((option: any) => {
            if (
              option.option === "show_download_invoice_button" &&
              option.value &&
              option.value.trim().toLowerCase() === "yes"
            ) {
              this.showDownloadOption = true;
            }
          });
        }
      })
      .catch(() => {
        this.showDownloadOption = false;
      });
  }

  /* ---------------- OUTSTANDING DATA ---------------- */

  getOutstandingList() {
    const mobile =
      this.currentUser?.userDetails?.mobile_no?.trim() ||
      JSON.parse(localStorage.getItem("client_mobile_no") || '""');

    this.apiService
      .get(`API_outstand/company?mobile=${mobile}`)
      .then((res: any) => {
        if (res.status === "success" && res.data?.length) {

          this.outstandingList = res.data[0];
          this.companyName = this.outstandingList.company_name;

          // ✅ main table
          this.outstandingData = this.outstandingList.oustanding || [];

          // ✅ summary table (missing earlier)
          this.summaryData = this.outstandingList.summary || [];

          // ✅ total amount
          this.outstandingTotal = this.outstandingData.reduce(
            (sum: number, item: any) => sum + Number(item.balance || 0),
            0
          );

        } else {
          this.resetData();
        }
      })
      .catch(() => {
        this.resetData();
      });
  }

  /* ---------------- HELPERS ---------------- */

  resetData() {
    this.outstandingList = {};
    this.outstandingData = [];
    this.summaryData = [];
    this.outstandingTotal = 0;
  }

  formatDays(item: any): string {
    const days = Math.abs(Number(item.days));
    return item.red === "YES" ? days.toString() : "-" + days;
  }

  getRowClass(item: any) {
    return {
      "overdue-red": item.red === "YES",
      "overdue-green": item.red === "NO",
    };
  }

  downloadPdf(url: string) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.download = "invoice.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
