import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { ApiService } from "app/shared/services/api.service";

@Component({
  selector: "app-orders",
  templateUrl: "./orders.component.html",
  styleUrls: ["./orders.component.scss"],
})
export class OrdersComponent implements OnInit {
  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
  ) {}
  questionIcon = "../../../../assets/img/question.jpg";
  // red question
  checkIcon = "../../../../assets/img/right.png";
  currentUser: any;
  currentId: any;
  ngOnInit(): void {
    this.currentUser = JSON.parse(
      localStorage.getItem("__currentUser__") || "{}",
    );
    console.log("Current User:", this.currentUser, this.currentUser?.id);
    this.currentId = this.currentUser?.id;
    this.getOrders();
  }
  showUpdateDialog = false;
  updatedQty: number | null = null;
  updatedDelivery: string = "";
  updateOrderId: number | null = null;

  openUpdateDialog(order: any) {    
    this.updatedQty = order.qty;
    this.updatedDelivery = order.delivery_at;
    this.updateOrderId = order.id;
    this.showUpdateDialog = true;
  }

  closeUpdateDialog() {
    this.showUpdateDialog = false;
  }

  updateOrder() {
    this.showUpdateDialog = false;
    // Add logic to save changes
    const payload = {
      order_id: this.updateOrderId,
      quantity: this.updatedQty,
      delivery_at: this.updatedDelivery,
    };
    this.apiService
      .post("API_addorder/update_quantity", payload)
      .then((res: any) => {
        if (res.status === "success") {
          this.getOrders();
          console.log("Order quantity updated successfully");
        } else {
          console.error("Failed to update order quantity:", res.message);
        }
      })
      .catch((error) => {
        console.error("Error updating order quantity:", error);
      });
  }
  ordersList = [];
  getOrders() {
    console.log("Fetching orders for customer ID:", this.currentId);
    // ?mobile=8087000299
    this.apiService
      .get(`API_status/get_orders_list?customerId=${this.currentId}`)

      .then((res: any) => {
        if (res.status === "success") {
          this.ordersList = res.data;
        } else {
          console.error("Failed to fetch orders:", res.message);
          this.ordersList = [];
        }
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
      });
  }
}
