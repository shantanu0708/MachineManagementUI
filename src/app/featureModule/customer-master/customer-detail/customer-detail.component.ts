import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from 'src/app/sharedModule/services/customer.service';

@Component({
  selector: 'app-customer-detail',
  templateUrl: './customer-detail.component.html',
  styleUrls: ['./customer-detail.component.css']
})
export class CustomerDetailComponent {

  form!: FormGroup;
  id: number = 0;
  isEdit = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private customerService: CustomerService
  ) { }

  ngOnInit(): void {

    this.form = this.fb.group({
      name: ['', Validators.required]
    });

    const routeId = this.route.snapshot.paramMap.get('id');
    this.id = routeId ? Number(routeId) : 0;

    if (this.id > 0) {
      this.isEdit = true;
      this.loadCustomer();
    }
  }

  loadCustomer() {
    this.customerService.getById(this.id).subscribe(res => {
      this.form.patchValue({
        name: res.name
      });
    });
  }

  save() {
    if (this.form.invalid) return;

    const customer = this.form.value;

    if (this.isEdit) {
      this.customerService.update(this.id, customer).subscribe(() => {
        this.router.navigate(['/customer']);
      });
    } else {
      this.customerService.create(customer).subscribe(() => {
        this.router.navigate(['/customer']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/customer']);
  }
}
