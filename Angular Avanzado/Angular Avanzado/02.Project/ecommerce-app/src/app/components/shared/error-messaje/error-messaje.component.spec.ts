import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorMessajeComponent } from './error-messaje.component';

describe('ErrorMessajeComponent', () => {
  let component: ErrorMessajeComponent;
  let fixture: ComponentFixture<ErrorMessajeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorMessajeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErrorMessajeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
