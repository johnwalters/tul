import { TestBed } from '@angular/core/testing';
import { ExersizeService } from './exersize.service';
import { LocalStorageService } from './utilities/local-storage.service';

describe('ExersizeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => localStorage.clear());

  it('preserves existing workout and exercise storage keys', () => {
    const service = TestBed.inject(ExersizeService);
    const date = new Date(2025, 0, 31);
    service.createWorkoutForDate(date);
    expect(JSON.parse(localStorage.getItem('tul_workouts'))).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem('tul_exersizes'))).toHaveLength(5);
    const reloaded = new ExersizeService(TestBed.inject(LocalStorageService));
    expect(reloaded.getWorkout(date).exersizeSessions.Keys()).toContain('seated row');
  });
});
