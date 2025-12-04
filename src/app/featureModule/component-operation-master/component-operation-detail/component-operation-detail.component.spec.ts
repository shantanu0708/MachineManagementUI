import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentOperationDetailComponent } from './component-operation-detail.component';

describe('ComponentOperationDetailComponent', () => {
  let component: ComponentOperationDetailComponent;
  let fixture: ComponentFixture<ComponentOperationDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ComponentOperationDetailComponent]
    });
    fixture = TestBed.createComponent(ComponentOperationDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
