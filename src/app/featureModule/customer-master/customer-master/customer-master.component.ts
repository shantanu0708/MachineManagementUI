import { Component, OnInit } from '@angular/core';
import { Customer } from 'src/app/sharedModule/Interfaces/customer.interface';
import { CustomerService } from 'src/app/sharedModule/services/customer.service';

@Component({
  selector: 'app-customer-master',
  templateUrl: './customer-master.component.html',
  styleUrls: ['./customer-master.component.css']
})
export class CustomerMasterComponent implements OnInit {
  customers: Customer[] = [];

  constructor(private customerService: CustomerService) { }

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers() {
    this.customerService.getAll().subscribe(res => {
      this.customers = res;
    });
  }

  deleteItem(id: number) {
    if (confirm("Are you sure you want to delete?")) {
      this.customerService.delete(id).subscribe(() => {
        this.loadCustomers();
      });
    }
  }
}
