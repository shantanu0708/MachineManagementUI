import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './home-page/home-page.component';

const routes: Routes = [
  { path: '', component: HomePageComponent },
  
  { path: 'machine', 
    loadChildren: () => import('./featureModule/machine-master/machine-master.module')
    .then(m => m.MachineMasterModule) 
  },
  { path: 'component', 
    loadChildren: () => import('./featureModule/component-master/component-master.module')
    .then(m => m.ComponentMasterModule) 
  },
  { path: 'customer', 
    loadChildren: () => import('./featureModule/customer-master/customer-master.module')
    .then(m => m.CustomerMasterModule) 
  },
  { path: 'machine-manufacturer', 
    loadChildren: () => import('./featureModule/machine-manufacturer/machine-manufacturer.module')
    .then(m => m.MachineManufacturerModule) 
  },
  { path: 'location', 
    loadChildren: () => import('./featureModule/location-master/location-master.module')
    .then(m => m.LocationMasterModule) 
  },
  { path: 'componentoperation', 
    loadChildren: () => import('./featureModule/component-operation-master/component-operation-master.module')
    .then(m => m.ComponentOperationMasterModule) 
  },
  
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
