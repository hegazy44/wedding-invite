import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeddingService } from '../../../core/services/wedding.service';
import { LangService } from '../../../core/services/lang.service';
import { WeddingInfo, Photo } from '../../../core/models/wedding-info.model';

import { HeroComponent } from '../hero/hero.component';
import { FamilyIntroComponent } from '../family-intro/family-intro.component';
import { CountdownComponent } from '../countdown/countdown.component';
import { GalleryComponent } from '../gallery/gallery.component';
import { EventDetailsComponent } from '../event-details/event-details.component';
import { LocationComponent } from '../location/location.component';
import { GuestbookComponent } from '../guestbook/guestbook.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HeroComponent,
    FamilyIntroComponent,
    CountdownComponent,
    GalleryComponent,
    EventDetailsComponent,
    LocationComponent,
    GuestbookComponent,
    FooterComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  info = signal<WeddingInfo | null>(null);
  photos = signal<Photo[]>([]);
  opened = signal(false);
  loading = signal(true);
  error = signal(false);
  muted = signal(false);

  @ViewChild('bgAudio') bgAudioRef?: ElementRef<HTMLAudioElement>;

  private scrollAnimationId: number | null = null;
  private userInterrupted = false;

  constructor(private weddingService: WeddingService, public lang: LangService) {}

  ngOnInit(): void {
    this.weddingService.getInfo().subscribe({
      next: (info) => {
        this.info.set(info);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set(true);
      }
    });
    this.weddingService.getPhotos().subscribe({
      next: (photos) => this.photos.set(photos)
    });
  }

  openInvitation(): void {
    this.opened.set(true);

    // Start music immediately, inside the click handler, so browsers treat
    // it as a real user gesture and allow audio with sound.
    const audio = this.bgAudioRef?.nativeElement;
    if (audio) {
      audio.volume = 0.5;
      audio.play().catch(() => {
        /* autoplay blocked - user can still unmute/play via the toggle button */
      });
    }

    // Let Angular render the newly-revealed sections first, then do a slow,
    // cinematic scroll from the top all the way down the page.
    this.userInterrupted = false;
    setTimeout(() => this.slowScrollDown(), 150);

    ['wheel', 'touchstart', 'keydown'].forEach((evt) =>
      window.addEventListener(evt, this.cancelAutoScroll, { once: true, passive: true })
    );
  }

  private cancelAutoScroll = (): void => {
    this.userInterrupted = true;
    if (this.scrollAnimationId !== null) {
      cancelAnimationFrame(this.scrollAnimationId);
      this.scrollAnimationId = null;
    }
  };

  private slowScrollDown(): void {
    const durationMs = 7000;
    const startY = window.scrollY;
    const targetY = Math.max(document.body.scrollHeight - window.innerHeight, 0);
    const startTime = performance.now();
    const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const step = (now: number) => {
      if (this.userInterrupted) {
        this.scrollAnimationId = null;
        return;
      }
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = easeInOutQuad(progress);
      window.scrollTo(0, startY + (targetY - startY) * eased);
      if (progress < 1) {
        this.scrollAnimationId = requestAnimationFrame(step);
      } else {
        this.scrollAnimationId = null;
      }
    };

    this.scrollAnimationId = requestAnimationFrame(step);
  }

  toggleMute(): void {
    const audio = this.bgAudioRef?.nativeElement;
    if (!audio) return;
    audio.muted = !audio.muted;
    this.muted.set(audio.muted);
    if (!audio.muted && audio.paused) {
      audio.play().catch(() => {});
    }
  }

  toggleLang(): void {
    this.lang.toggle();
  }
}
