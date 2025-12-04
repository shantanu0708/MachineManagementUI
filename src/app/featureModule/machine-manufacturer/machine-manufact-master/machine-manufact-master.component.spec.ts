import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineManufactMasterComponent } from './machine-manufact-master.component';

describe('MachineManufactMasterComponent', () => {
  let component: MachineManufactMasterComponent;
  let fixture: ComponentFixture<MachineManufactMasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MachineManufactMasterComponent]
    });
    fixture = TestBed.createComponent(MachineManufactMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
