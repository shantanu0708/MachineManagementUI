import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Machinemanufacturer } from 'src/app/sharedModule/Interfaces/machinemanufacturer.interface';
import { ManufacturerService } from 'src/app/sharedModule/services/manufacturer.service';

@Component({
  selector: 'app-machine-manufact-master',
  templateUrl: './machine-manufact-master.component.html',
  styleUrls: ['./machine-manufact-master.component.css']
})
export class MachineManufactMasterComponent implements OnInit {
  manufacturers: Machinemanufacturer[] = [];
  headings: any[] = ["Id", "Manufacturer Name", "Action"];

  constructor(
    private mservice: ManufacturerService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadManufacturers();
  }

  loadManufacturers() {
    this.mservice.getAll().subscribe((res: any) => {
      this.manufacturers = res;
      console.log(res);
    })
  }

  add_data() {
    this.router.navigate(['detail'], { relativeTo: this.route });
  }

  edit_data(id: number) {
    this.router.navigate(['detail/', id], { relativeTo: this.route });
  }

  delete_data(id: number) {
    if (confirm("Are you sure?")) {
      this.mservice.delete(id).subscribe(() => this.loadManufacturers());
    }
  }
}
