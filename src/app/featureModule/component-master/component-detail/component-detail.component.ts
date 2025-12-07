import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentService } from 'src/app/sharedModule/services/component.service';
import { CustomerService } from 'src/app/sharedModule/services/customer.service';

@Component({
  selector: 'app-component-detail',
  templateUrl: './component-detail.component.html',
  styleUrls: ['./component-detail.component.css']
})
export class ComponentDetailComponent {
  form!: FormGroup;
  id = 0;

  customers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private service: ComponentService,
    private customerService: CustomerService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      customerId: [null, Validators.required],
      componentName: ['', [Validators.required]],
      partNo: ['', [Validators.required]],
      ecn: ['', [Validators.required]]
    });

    this.customerService.getAll().subscribe((res: any) => {
      this.customers = res;
    });

    if (this.id) {
      this.service.getById(this.id).subscribe((data: any) => {
        this.form.patchValue(data);
      });
    }
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      id : this.id || 0,
      customerId: Number(this.form.value.customerId),
      componentName: this.form.value.componentName,
      partNo: this.form.value.partNo?.toString(),
      ecn: this.form.value.ecn?.toString()
    };

    if (this.id) {
      this.service.update(this.id, payload).subscribe(() => {
        this.router.navigate(['/component']);
      });
    } else {
      this.service.create(payload).subscribe(() => {
        this.router.navigate(['/component']);
      });
    }
  }
}
