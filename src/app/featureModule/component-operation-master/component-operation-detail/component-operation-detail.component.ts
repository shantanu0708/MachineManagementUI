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
      componentId: [],
      machineId: [],
      operationCode: ['', [Validators.required]],
      operationName: ['', [Validators.required]],
      operationDescription: ['', [Validators.required]],
      operationType: [, [Validators.required]]
    });

    this.loadDropdowns();

    if (this.id) {
      this.service.getById(this.id).subscribe((data: any) => {
        this.form.patchValue(data);
      });
    }
  }

  loadDropdowns() {
    this.componentService.getAll().subscribe((res: any) => this.components = res);
    this.machineService.getAll().subscribe((res: any) => this.machines = res);
  }

  save() {
    if (this.id) {
      this.service.update(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/componentoperation']);
      });
    } else {
      this.service.create(this.form.value).subscribe(() => {
        this.router.navigate(['/componentoperation']);
      });
    }
  }
}
