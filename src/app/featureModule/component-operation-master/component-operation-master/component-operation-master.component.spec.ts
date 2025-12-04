import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentOperationMasterComponent } from './component-operation-master.component';

describe('ComponentOperationMasterComponent', () => {
  let component: ComponentOperationMasterComponent;
  let fixture: ComponentFixture<ComponentOperationMasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComponentOperationMasterComponent]
    });
    fixture = TestBed.createComponent(ComponentOperationMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
