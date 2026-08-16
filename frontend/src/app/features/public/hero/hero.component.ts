import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements AfterViewInit, OnChanges {
  @Input({ required: true }) info!: WeddingInfo;
  @Input() opened = false;
  @Output() openInvitation = new EventEmitter<void>();

  @ViewChild('heroVideo') private videoRef?: ElementRef<HTMLVideoElement>;

  constructor(public lang: LangService) {}

  ngAfterViewInit(): void {
    console.log('[HeroVideo] ngAfterViewInit fired');
    this.tryPlayVideo();
  }

  ngOnChanges(changes: SimpleChanges): void {
    // The video element's [src] can be set asynchronously (after the
    // wedding info API call resolves), and by then the browser may have
    // already evaluated the `autoplay` attribute once and decided not to
    // play. Explicitly calling play() whenever the URL changes makes
    // playback reliable across Chrome/Firefox/Safari instead of depending
    // solely on the autoplay attribute.
    if (changes['info']) {
      console.log('[HeroVideo] ngOnChanges: info changed, heroVideoUrl =', this.info?.heroVideoUrl);
      // Wait a tick so the @if block has actually rendered the <video>
      // element for this new info value before we look for it via
      // ViewChild (ngOnChanges fires BEFORE the template re-renders).
      setTimeout(() => this.tryPlayVideo(), 0);
    }
  }

  private tryPlayVideo(): void {
    const video = this.videoRef?.nativeElement;
    console.log('[HeroVideo] tryPlayVideo called. video element found =', !!video, 'heroVideoUrl =', this.info?.heroVideoUrl);
    if (!video) {
      console.warn('[HeroVideo] no <video> element found yet (ViewChild empty) — nothing to play.');
      return;
    }
    if (!this.info?.heroVideoUrl) {
      console.warn('[HeroVideo] info.heroVideoUrl is empty — nothing to play.');
      return;
    }

    // Autoplay is only allowed by browsers when the element is guaranteed
    // muted — setting the JS property (not just the HTML attribute) makes
    // this reliable even when the element already existed before the src
    // was assigned.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');

    console.log('[HeroVideo] calling video.play() on', video.currentSrc || video.src);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => console.log('[HeroVideo] playback started OK'))
        .catch((err) => {
          console.error('[HeroVideo] play() was refused by the browser:', err?.name, err?.message);
          // Autoplay was still refused (rare, but happens on some mobile
          // browsers before any user gesture on the page). Retry on the
          // first tap/click anywhere, which the "open invitation" button
          // click already provides in this app.
          const retry = () => {
            video.play()
              .then(() => console.log('[HeroVideo] playback started after user gesture'))
              .catch((e) => console.error('[HeroVideo] retry after gesture also failed:', e?.name, e?.message));
            document.removeEventListener('click', retry);
            document.removeEventListener('touchstart', retry);
          };
          document.addEventListener('click', retry, { once: true });
          document.addEventListener('touchstart', retry, { once: true });
        });
    } else {
      console.warn('[HeroVideo] video.play() returned undefined (very old browser) — cannot confirm playback state.');
    }
  }

  get groomName(): string {
    return this.lang.isAr() ? this.info.groomNameAr : this.info.groomNameEn;
  }

  get brideName(): string {
    return this.lang.isAr() ? this.info.brideNameAr : this.info.brideNameEn;
  }

  get formattedDate(): string {
    if (!this.info.weddingDate) return '';
    const date = new Date(this.info.weddingDate);
    return date.toLocaleDateString(this.lang.isAr() ? 'ar-EG' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
