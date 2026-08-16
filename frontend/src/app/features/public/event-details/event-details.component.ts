import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent {
  @Input({ required: true }) info!: WeddingInfo;

  constructor(public lang: LangService) {}

  get formattedDate(): string {
    if (!this.info.weddingDate) return '';
    return new Date(this.info.weddingDate).toLocaleDateString(this.lang.isAr() ? 'ar-EG' : 'en-GB', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  formatTime(time: string): string {
    if (!time) return '';
    const [h, m] = time.split(':');
    const d = new Date();
    d.setHours(+h, +m, 0);
    return d.toLocaleTimeString(this.lang.isAr() ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  }

  get venueName(): string {
    return this.lang.isAr() ? this.info.venueNameAr : this.info.venueNameEn;
  }
  get venueAddress(): string {
    return this.lang.isAr() ? this.info.venueAddressAr : this.info.venueAddressEn;
  }
  get dressCode(): string {
    return this.lang.isAr() ? this.info.dressCodeAr : this.info.dressCodeEn;
  }
}
