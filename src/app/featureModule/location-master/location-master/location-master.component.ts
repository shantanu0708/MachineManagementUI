import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location1 } from 'src/app/sharedModule/Interfaces/location1.interface';
import { LocationService } from 'src/app/sharedModule/services/location.service';

@Component({
  selector: 'app-location-master',
  templateUrl: './location-master.component.html',
  styleUrls: ['./location-master.component.css']
})
export class LocationMasterComponent implements OnInit {
  locations: Location1[] = [];
  headings : any[] = ["ID", "Name", "Latitude", "Longitude", "Actions"];

  constructor(
    private locationService: LocationService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadLocations();
  }

  loadLocations() {
    this.locationService.getAll().subscribe(res => {
      this.locations = res;
    });
  }

  add_data() {
    this.router.navigate(['detail'], { relativeTo: this.route });
  }

  edit_data(id: number) {
    this.router.navigate(['detail/', id], { relativeTo: this.route });
  }

  delete_data(id: number) {
    if (confirm("Are you sure you want to delete this location?")) {
      this.locationService.delete(id).subscribe(() => {
        this.loadLocations();
      });
    }
  }
}
