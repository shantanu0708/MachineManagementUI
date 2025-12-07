import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MachineMasterComponent } from './machine-master/machine-master.component';
import { MachineDetailComponent } from './machine-detail/machine-detail.component';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: MachineMasterComponent},
    {path: 'detail', component: MachineDetailComponent},
    {path: 'detail/:id', component: MachineDetailComponent }
]

@NgModule({
  declarations: [
    MachineMasterComponent,
    MachineDetailComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class MachineMasterModule { }
