import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Machine } from 'src/app/sharedModule/Interfaces/machine.interface';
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
    this.id = Number(this.route.snapshot.paramMap.get('id')) || 0;

    this.form = this.fb.group({
      machineName: ['', Validators.required],
      machineSerialNumber: ['', Validators.required],
      machineManufacturerId: [null, Validators.required],
      machineModel: ['', Validators.required],
      yearOfManufacture: [null, Validators.required],
      typeOfMachine: [null, Validators.required],
      locationId: [null, Validators.required]
    });

    this.loadDropdowns();

    if (this.id) {
      this.machineService.getById(this.id).subscribe({
        next: (data: Machine) => {
          this.form.patchValue({
            ...data,
            machineManufacturerId: data.machineManufacturerId,
            typeOfMachine: data.typeOfMachine,
            locationId: data.locationId
          });
        },
        error: (err) => console.error(err)
      });
    }
  }

  loadDropdowns() {
    this.manufacturerService.getAll().subscribe((res: any) => this.manufacturers = res);
    this.locationService.getAll().subscribe((res: any) => this.locations = res);
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Machine = {
      id: this.id || 0,
      machineName: this.form.value.machineName,
      machineSerialNumber: this.form.value.machineSerialNumber,
      machineManufacturerId: Number(this.form.value.machineManufacturerId),
      machineModel: this.form.value.machineModel,
      yearOfManufacture: Number(this.form.value.yearOfManufacture),
      typeOfMachine: Number(this.form.value.typeOfMachine),
      locationId: Number(this.form.value.locationId)
    };

    if (this.id) {
      this.machineService.update(this.id, payload).subscribe({
        next: () => this.router.navigate(['/machine']),
        error: (err) => console.error(err)
      });
    } else {
      this.machineService.create(payload).subscribe({
        next: () => this.router.navigate(['/machine']),
        error: (err) => console.error(err)
      });
    }
  }
}
