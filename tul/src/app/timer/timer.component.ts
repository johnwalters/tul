import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-timer',
  templateUrl: './timer.component.html',
  styleUrls: ['./timer.component.css']
})
export class TimerComponent implements OnInit {

  counter: number;
  timerRef;
  isRunning = false;
  startText = 'Start';

  constructor() { }

  ngOnInit() {
  }

  startTimer() {
    this.isRunning = !this.isRunning;
    if (this.isRunning) {
      this.startText = 'Stop';
      const startTime = Date.now() - (this.counter || 0);
      this.timerRef = setInterval(() => {
        this.counter = Date.now() - startTime;
      });
    } else {
      this.startText = 'Resume';
      clearInterval(this.timerRef);
    }
  }

  clearTimer() {
    this.isRunning = false;
    this.startText = 'Start';
    this.counter = undefined;
    clearInterval(this.timerRef);
  }

  ngOnDestroy() {
    clearInterval(this.timerRef);
  }




}
