import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineManufactDetailComponent } from './machine-manufact-detail.component';

describe('MachineManufactDetailComponent', () => {
  let component: MachineManufactDetailComponent;
  let fixture: ComponentFixture<MachineManufactDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MachineManufactDetailComponent]
    });
    fixture = TestBed.createComponent(MachineManufactDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
