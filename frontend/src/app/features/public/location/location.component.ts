import { CommonModule } from '@angular/common';
import { Component, Input, OnDestroy, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './location.component.html',
  styleUrl: './location.component.scss'
})
export class LocationComponent implements OnDestroy {
  private _info!: WeddingInfo;
  safeMapUrl: SafeResourceUrl | null = null;
  mapsLinkHref: string | null = null;

  // If the map iframe hasn't fired its 'load' event within this window,
  // assume something (usually an ad-blocker, or an unembeddable goo.gl link)
  // silently blocked it and show a helpful fallback instead of a permanently
  // empty box.
  mapBlocked = signal(false);
  private loadTimer: ReturnType<typeof setTimeout> | null = null;

  @Input({ required: true })
  set info(value: WeddingInfo) {
    this._info = value;
    this.mapBlocked.set(false);
    if (this.loadTimer) clearTimeout(this.loadTimer);

    const query = this.buildLocationQuery(value);
    const rawEmbed = value?.mapsEmbedUrl ? this.normalizeMapsUrl(value.mapsEmbedUrl) : '';
    const embedUrl = this.isEmbeddable(rawEmbed)
      ? rawEmbed
      : (query ? `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed` : '');

    this.safeMapUrl = embedUrl
      ? this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl)
      : null;

    const rawLink = value?.mapsLinkUrl ? this.normalizeMapsUrl(value.mapsLinkUrl).replace(/[?&]output=embed\b/i, '') : '';
    this.mapsLinkHref = rawLink || (query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : null);

    if (this.safeMapUrl) {
      this.loadTimer = setTimeout(() => this.mapBlocked.set(true), 4000);
    }
  }
  get info(): WeddingInfo {
    return this._info;
  }

  constructor(private sanitizer: DomSanitizer, public lang: LangService) {}

  onMapLoad(): void {
    if (this.loadTimer) clearTimeout(this.loadTimer);
    this.mapBlocked.set(false);
  }

  ngOnDestroy(): void {
    if (this.loadTimer) clearTimeout(this.loadTimer);
  }

  /** Fixes the common copy/paste mistake of prefixing a short maps.app.goo.gl / goo.gl
   *  link with "https://www.google.com/", which produces a dead URL. */
  private normalizeMapsUrl(raw: string): string {
    return raw
      .trim()
      .replace(/^https?:\/\/(www\.)?google\.com\/(maps\.app\.goo\.gl|goo\.gl)/i, 'https://$2');
  }

  /** Short goo.gl / maps.app.goo.gl links redirect to a page that sends
   *  X-Frame-Options and refuses to load inside an <iframe>, so they can
   *  never be used as an embed src even when perfectly well-formed. Only a
   *  proper google.com/maps embed/query URL is safe to embed directly. */
  private isEmbeddable(url: string): boolean {
    return /^https:\/\/(www\.)?google\.com\/maps(\/embed|\?)/i.test(url) && !/goo\.gl/i.test(url);
  }

  private buildLocationQuery(info: WeddingInfo | undefined): string {
    if (!info) return '';
    const name = this.lang.isAr()
      ? (info.venueNameAr || info.venueNameEn)
      : (info.venueNameEn || info.venueNameAr);
    const address = this.lang.isAr()
      ? (info.venueAddressAr || info.venueAddressEn)
      : (info.venueAddressEn || info.venueAddressAr);
    return [name, address].filter(Boolean).join(', ');
  }
}
