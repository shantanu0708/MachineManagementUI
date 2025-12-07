import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentOperation } from 'src/app/sharedModule/Interfaces/componentoperation.interface';
import { ComponentoperationService } from 'src/app/sharedModule/services/componentoperation.service';

@Component({
  selector: 'app-component-operation-master',
  templateUrl: './component-operation-master.component.html',
  styleUrls: ['./component-operation-master.component.css']
})
export class ComponentOperationMasterComponent implements OnInit {
  operations: ComponentOperation[] = [];
  headings: any[] = ["Id", "Operation Code", "name", "Description", "Type", "Component", "Machine", "Action"];

  constructor(
    private service: ComponentoperationService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadcomponentOperations();
  }

  loadcomponentOperations() {
    this.service.getAll().subscribe((res: any[]) => {
      this.operations = res;
      console.log(res);
    });
  }

  add_data() {
    this.router.navigate(['detail'], { relativeTo: this.route });
  }

  edit_data(id: number) {
    this.router.navigate(['detail', id], { relativeTo: this.route });
  }

  delete_data(id: number) {
    if (confirm("Are you sure you want to delete this operation?")) {
      this.service.delete(id).subscribe(() => this.loadcomponentOperations());
    }
  }
}
