import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddExersizeComponent } from './add-exersize.component';

import { AppModule } from '../app.module';

describe('AddExersizeComponent', () => {
  let component: AddExersizeComponent;
  let fixture: ComponentFixture<AddExersizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddExersizeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
