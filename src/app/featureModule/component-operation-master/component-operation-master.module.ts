import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ComponentOperationMasterComponent } from './component-operation-master/component-operation-master.component';
import { ComponentOperationDetailComponent } from './component-operation-detail/component-operation-detail.component';
import { ReactiveFormsModule } from '@angular/forms';

const routes: Routes = [
    {path: '', component: ComponentOperationMasterComponent},
    {path: 'detail', component: ComponentOperationDetailComponent},
    {path: 'detail/:id', component: ComponentOperationDetailComponent }
]

@NgModule({
  declarations: [
    ComponentOperationMasterComponent,
    ComponentOperationDetailComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)
  ]
})
export class ComponentOperationMasterModule { }
