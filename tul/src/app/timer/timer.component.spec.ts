import { TestBed } from '@angular/core/testing';
import { AppModule } from '../app.module';
import { TimerComponent } from './timer.component';

describe('TimerComponent', () => {
  it('starts, advances, and clears the timer', async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
    const fixture = TestBed.createComponent(TimerComponent);
    fixture.detectChanges();
    const timer = fixture.componentInstance;
    timer.startTimer();
    try {
      expect(timer.startText).toBe('Stop');
      await new Promise(resolve => setTimeout(resolve, 25));
      expect(timer.counter).toBeGreaterThan(0);
    } finally {
      timer.clearTimer();
    }
    expect(timer.startText).toBe('Start');
    expect(timer.isRunning).toBe(false);
  });
});
