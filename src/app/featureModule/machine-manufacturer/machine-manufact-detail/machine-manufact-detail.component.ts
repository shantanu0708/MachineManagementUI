import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ManufacturerService } from 'src/app/sharedModule/services/manufacturer.service';

@Component({
  selector: 'app-machine-manufact-detail',
  templateUrl: './machine-manufact-detail.component.html',
  styleUrls: ['./machine-manufact-detail.component.css']
})
export class MachineManufactDetailComponent {
  form!: FormGroup;
  id: number = 0;

  constructor(
    private fb: FormBuilder,
    private manufacturerService: ManufacturerService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      name: ['', [Validators.required]]
    });

    if (this.id) {
      this.manufacturerService.getById(this.id).subscribe((data:any) => {
        this.form.patchValue(data);
      });
    }
  }

  save() {
    if (this.id) {
      this.manufacturerService.update(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/machine-manufacturer']);
      });
    } else {
      this.manufacturerService.create(this.form.value).subscribe(() => {
        this.router.navigate(['/machine-manufacturer']);
      });
    }
  }
}
