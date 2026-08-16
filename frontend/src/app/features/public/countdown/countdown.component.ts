import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnDestroy, signal } from '@angular/core';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './countdown.component.html',
  styleUrl: './countdown.component.scss'
})
export class CountdownComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) info!: WeddingInfo;

  remaining = signal<Remaining>({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: false });
  private timerId: ReturnType<typeof setInterval> | null = null;
  private targetMs = 0;

  constructor(public lang: LangService) {}

  ngOnChanges(): void {
    if (!this.info?.weddingDate) return;
    const time = this.info.startTime || '19:00:00';
    this.targetMs = new Date(`${this.info.weddingDate}T${time}`).getTime();
    this.tick();
    if (!this.timerId) {
      this.timerId = setInterval(() => this.tick(), 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
  }

  private tick(): void {
    const diff = this.targetMs - Date.now();
    if (diff <= 0) {
      this.remaining.set({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
      if (this.timerId) clearInterval(this.timerId);
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    this.remaining.set({ days, hours, minutes, seconds, finished: false });
  }
}
