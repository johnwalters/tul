import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('TUL app entry point', () => {
  it('loads the workout list on the default route', async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    fixture.detectChanges();
    expect(router.url).toBe('/workouts');
    expect(fixture.nativeElement.querySelector('app-workouts')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Workouts');
  });
});
