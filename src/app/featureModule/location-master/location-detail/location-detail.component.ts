import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LocationService } from 'src/app/sharedModule/services/location.service';

@Component({
  selector: 'app-location-detail',
  templateUrl: './location-detail.component.html',
  styleUrls: ['./location-detail.component.css']
})
export class LocationDetailComponent {
  form!: FormGroup;
  id = 0;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = this.id > 0;

    this.form = this.fb.group({
      name: ['', Validators.required],
      latitude: [null, Validators.required],
      longitude: [null, Validators.required]
    });

    if (this.isEdit) {
      this.loadData();
    }
  }

  loadData() {
    this.locationService.getById(this.id).subscribe(res => {
      this.form.patchValue({
        name: res.name,
        latitude: res.latitude,
        longitude: res.longitude
      });
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      id : this.id || 0,
      name: this.form.value.name,
      latitude: Number(this.form.value.latitude),
      longitude: Number(this.form.value.longitude)
    };

    if (this.isEdit) {
      this.locationService.update(this.id, payload).subscribe(() => {
        this.router.navigate(['/location']);
      });
    } else {
      this.locationService.create(payload).subscribe(() => {
        this.router.navigate(['/location']);
      });
    }
  }

  cancel() {
    this.router.navigate(['/location']);
  }
}
