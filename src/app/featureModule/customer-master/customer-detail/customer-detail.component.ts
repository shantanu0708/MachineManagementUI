import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Customer } from 'src/app/sharedModule/Interfaces/customer.interface';
import { CustomerService } from 'src/app/sharedModule/services/customer.service';

@Component({
  selector: 'app-customer-detail',
  templateUrl: './customer-detail.component.html',
  styleUrls: ['./customer-detail.component.css']
})
export class CustomerDetailComponent {

  customer: Customer = { id: 0, name: '' };
  id: number = 0;
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private customerService: CustomerService
  ) { }

  ngOnInit(): void {
    const routeId = this.route.snapshot.paramMap.get('id');
    this.id = routeId ? Number(routeId) : 0;

    if (this.id > 0) {
      this.isEdit = true;
      this.loadCustomer();
    }
  }

  loadCustomer() {
    this.customerService.getById(this.id).subscribe(res => {
      this.customer = res;
    });
  }

  save() {
    if (this.isEdit) {
      this.customerService.update(this.customer.id, this.customer).subscribe(() => {
        this.router.navigate(['/customer']);
      });
    } else {
      this.customerService.create(this.customer).subscribe(() => {
        this.router.navigate(['/customer']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/customer']);
  }
}
