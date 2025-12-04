import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LocationService } from 'src/app/sharedModule/services/location.service';
import { MachineService } from 'src/app/sharedModule/services/machine.service';
import { ManufacturerService } from 'src/app/sharedModule/services/manufacturer.service';

@Component({
  selector: 'app-machine-detail',
  templateUrl: './machine-detail.component.html',
  styleUrls: ['./machine-detail.component.css']
})
export class MachineDetailComponent implements OnInit {
  form!: FormGroup;
  id: number = 0;

  manufacturers: any[] = [];
  locations: any[] = [];

  constructor(
    private fb: FormBuilder,
    private machineService: MachineService,
    private manufacturerService: ManufacturerService,
    private locationService: LocationService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.form = this.fb.group({
      machineName: ['', [Validators.required]],
      machineSerialNumber: ['', [Validators.required]],
      machineManufacturerId: [, [Validators.required]],
      machineModel: ['', [Validators.required]],
      yearOfManufacture: [, [Validators.required]],
      typeOfMachine: [, [Validators.required]],
      locationId: []
    });

    this.loadDropdowns();

    if (this.id) {
      this.machineService.getById(this.id).subscribe((data:any) => {
        this.form.patchValue(data);
      });
    }
  }

  loadDropdowns() {
    this.manufacturerService.getAll().subscribe((res:any) => this.manufacturers = res);
    this.locationService.getAll().subscribe((res:any) => this.locations = res);
  }

  save() {
    if (this.id) {
      this.machineService.update(this.id, this.form.value).subscribe(() => {
        this.router.navigate(['/machine']);
      });
    } else {
      this.machineService.create(this.form.value).subscribe(() => {
        this.router.navigate(['/machine']);
      });
    }
  }
}
