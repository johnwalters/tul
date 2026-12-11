import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppModule } from '../app.module';
import { ExersizeService } from '../exersize.service';
import { WorkoutComponent } from './workout.component';

describe('WorkoutComponent', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => localStorage.clear());

  it('renders stored exercises for a dated workout route', async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
    TestBed.inject(ExersizeService).createWorkoutForDate(new Date(2025, 0, 31));
    const router = await RouterTestingHarness.create();
    const workout = await router.navigateByUrl('/workout/20250131', WorkoutComponent);
    expect(workout.exersizeSessionModels).toHaveLength(5);
    expect(router.routeNativeElement.textContent).toContain('seated row');
  });
});
