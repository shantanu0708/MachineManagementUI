import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Machine } from 'src/app/sharedModule/Interfaces/machine.interface';
import { MachineService } from 'src/app/sharedModule/services/machine.service';


@Component({
  selector: 'app-machine-master',
  templateUrl: './machine-master.component.html',
  styleUrls: ['./machine-master.component.css']
})
export class MachineMasterComponent implements OnInit {

  machines: Machine[] = [];
  headings: any[] = ["Id", "Name", "Serial Number", "Manufacturer", "Model", "Year of Manufacture", "Type of Machine", "Location", "Action"];

  constructor(
    private mservice: MachineService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadMachines();
  }

  loadMachines() {
    this.mservice.getAll().subscribe((res: any) => {
      this.machines = res;
      console.log(res);
    });
  }

  add_data() {
    this.router.navigate(['detail'], { relativeTo: this.route });
  }

  edit_data(id: number) {
    this.router.navigate(['detail/', id], { relativeTo: this.route });
  }

  delete_data(id: number) {
    if (confirm("Are you sure?")) {
      this.mservice.delete(id).subscribe(() => this.loadMachines());
    }
  }
}
