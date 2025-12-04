import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { LocationMasterComponent } from './location-master/location-master.component';
import { LocationDetailComponent } from './location-detail/location-detail.component';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: LocationMasterComponent},
    {path: 'detail', component: LocationDetailComponent},
    {path: 'detail/:id', component: LocationDetailComponent}
]

@NgModule({
  declarations: [
    LocationMasterComponent,
    LocationDetailComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class LocationMasterModule { }
