import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ComponentMasterComponent } from './component-master/component-master.component';
import { ComponentDetailComponent } from './component-detail/component-detail.component';
import { ReactiveFormsModule } from '@angular/forms';


export const routes: Routes = [
    {path: '', component: ComponentMasterComponent},
    {path: 'detail', component: ComponentDetailComponent},
    { path: 'detail/:id', component: ComponentDetailComponent }
]

@NgModule({
  declarations: [
    ComponentMasterComponent,
    ComponentDetailComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ComponentMasterModule { }
