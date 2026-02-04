import { Router } from "@angular/router";
import { CartService } from "app/shared/services/cart.service";

import { Component, OnInit } from "@angular/core";
import { ApiService } from "app/shared/services/api.service";

@Component({
  selector: "app-find-nearestsize",
  templateUrl: "./find-nearestsize.component.html",
  styleUrls: ["./find-nearestsize.component.scss"],
})
export class FindNearestsizeComponent implements OnInit {
  // Unit
  unit: string = "inches";

  // Form model (USED BY HTML)
  form = {
    productGroup: "",
    length: 24,
    width: 36,
    gsm: 350,
    qty: 20006,
  };

  // Product Group Dialog
  productGroups: string[] = [];
  showDialog: boolean = false;
  tempSelectedGroup: string = "";

  // Table Data
  tableData: any[] = [];

  constructor(
    private apiService: ApiService,
    private cartService: CartService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loadMasters();
  }

  /* ==========================
     LOAD PRODUCT GROUPS
  ========================== */
  loadMasters() {
    this.apiService
      .get("API_search/getMasters")
      .then((res: any) => {
        if (res?.data?.product_group) {
          this.productGroups = res.data.product_group.map(
            (p: any) => p.group_name,
          );
        }
      })
      .catch((err) => console.error("Master error", err));
  }

  /* ==========================
     POPUP LOGIC
  ========================== */
  openDialog() {
    this.tempSelectedGroup = this.form.productGroup;
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
    this.tempSelectedGroup = "";
  }

  selectGroup(group: string) {
    this.tempSelectedGroup = group;
  }

  confirmSelection() {
    if (this.tempSelectedGroup) {
      this.form.productGroup = this.tempSelectedGroup;
    }
    this.closeDialog();
  }

  /* ==========================
     SEARCH LOGIC
  ========================== */
  searchSizes() {
    if (!this.form.productGroup) {
      alert("Please select Product Group");
      return;
    }

    if (
      !this.form.length ||
      !this.form.width ||
      !this.form.gsm ||
      !this.form.qty
    ) {
      alert("Length, Width, GSM and QTY are required");
      return;
    }

    const customerId = localStorage.getItem("client_id") || "";
    const payload = {
      length: this.form.length,
      width: this.form.width,
      gsm: this.form.gsm,
      qty: this.form.qty,
      product_group: this.form.productGroup,
      searchSizeBy: this.unit,
      customer_id: customerId,
    };
    this.apiService
      .post("API_search/search_dynamic_column_wise", payload)
      .then((res: any) => {
        this.tableData = res?.data?.list || [];
      })
      .catch((err) => {
        console.error("Search error", err);
        alert("Search failed");
      });
  }

  addToCart(sheet: any) {
    if (this.cartService.isItemExists(sheet.id)) {
      alert("Item already added to cart");
      return;
    }

    const cartItem = {
      stock_id: sheet.id,
      quality: sheet.quality,
      gsm: sheet.gsm,
      size_inch: sheet.Size_INCH,
      total_sheet: sheet.total_sheet,
      gwd: sheet.gwd,
      eta: sheet.eta,
      searchedWith: {
        productGroup: this.form.productGroup,
        length: this.form.length,
        width: this.form.width,
        gsm: this.form.gsm,
        qty: this.form.qty,
        unit: this.unit,
      },
    };

    this.cartService.addToCart(cartItem);
  }
  get hasCartItems(): boolean {
    return this.cartService.getCart().length > 0;
  }
  goToCart() {
    this.router.navigate(["/cart"]);
  }
}
