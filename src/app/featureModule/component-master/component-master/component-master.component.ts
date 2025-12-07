import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentService } from 'src/app/sharedModule/services/component.service';
import { Component as ComponentInterface } from 'src/app/sharedModule/Interfaces/component.interface';

@Component({
    selector: 'app-component-master',
    templateUrl: './component-master.component.html',
    styleUrls: ['./component-master.component.css']
})
export class ComponentMasterComponent implements OnInit {
    component: ComponentInterface[] = [];
    headings: any[] = ["Id", "Component Name", "Part No", "ECN", "Customer", "Action"];

    constructor(
        private cservice: ComponentService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.loadComponents();
    }

    loadComponents() {
        this.cservice.getAll().subscribe((res: any) => {
            this.component = res;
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
            this.cservice.delete(id).subscribe(() => this.loadComponents());
        }
    }
}
