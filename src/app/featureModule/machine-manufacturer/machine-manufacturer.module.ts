import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MachineManufactMasterComponent } from './machine-manufact-master/machine-manufact-master.component';
import { MachineManufactDetailComponent } from './machine-manufact-detail/machine-manufact-detail.component';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: MachineManufactMasterComponent},
    {path: 'detail', component: MachineManufactDetailComponent},
    { path: 'detail/:id', component: MachineManufactDetailComponent }

]

@NgModule({
  declarations: [
    MachineManufactMasterComponent,
    MachineManufactDetailComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class MachineManufacturerModule { }
