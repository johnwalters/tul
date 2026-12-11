import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppModule } from '../app.module';
import { ExersizeService } from '../exersize.service';
import { SessionComponent } from './session.component';

describe('SessionComponent', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('starts and stops a dated exercise session, then persists it', async () => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
    const service = TestBed.inject(ExersizeService);
    service.createWorkoutForDate(new Date(2025, 0, 31));
    const router = await RouterTestingHarness.create();
    const session = await router.navigateByUrl('/session/20250131/seated%20row', SessionComponent);
    session.startTimer();
    expect(session.timerText).toBe('Stop');
    await new Promise(resolve => setTimeout(resolve, 25));
    session.startTimer();
    expect(session.timerText).toBe('Resume');
    expect(session.exersizeSession.TimeUnderLoadSeconds).toBeGreaterThan(0);
    expect(localStorage.getItem('tul_workouts')).toContain('seated row');
  });
});
