import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentService } from 'src/app/sharedModule/services/component.service';
import { ComponentoperationService } from 'src/app/sharedModule/services/componentoperation.service';
import { MachineService } from 'src/app/sharedModule/services/machine.service';

@Component({
  selector: 'app-component-operation-detail',
  templateUrl: './component-operation-detail.component.html',
  styleUrls: ['./component-operation-detail.component.css']
})
export class ComponentOperationDetailComponent {
  form!: FormGroup;
  id: number = 0;

  components: any[] = [];
  machines: any[] = [];

  constructor(
    private fb: FormBuilder,
    private service: ComponentoperationService,
    private componentService: ComponentService,
    private machineService: MachineService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      componentId: [null, [Validators.required]],
      machineId: [null, [Validators.required]],
      operationCode: ['', [Validators.required]],
      operationName: ['', [Validators.required]],
      operationDescription: ['', [Validators.required]],
      operationType: [null, [Validators.required]]
    });

    this.loadDropdowns();

    if (this.id) {
      this.service.getById(this.id).subscribe((data: any) => {
        data.operationType = Number(data.operationType);
        this.form.patchValue(data);
      });
    }
  }

  loadDropdowns() {
    this.componentService.getAll().subscribe((res: any) => this.components = res);
    this.machineService.getAll().subscribe((res: any) => this.machines = res);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.value,
      operationType: Number(this.form.value.operationType)
    };

    if (this.id) {
      this.service.update(this.id, payload).subscribe(() => {
        this.router.navigate(['/componentoperation']);
      });
    } else {
      this.service.create(payload).subscribe(() => {
        this.router.navigate(['/componentoperation']);
      });
    }
  }
}
