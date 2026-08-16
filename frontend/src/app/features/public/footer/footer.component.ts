import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  @Input({ required: true }) info!: WeddingInfo;

  constructor(public lang: LangService) {}

  get whatsappLink(): string {
    const digits = (this.info.whatsappNumber || '').replace(/[^0-9]/g, '');
    return digits ? `https://wa.me/${digits}` : '';
  }

  get groomName(): string {
    return this.lang.isAr() ? this.info.groomNameAr : this.info.groomNameEn;
  }
  get brideName(): string {
    return this.lang.isAr() ? this.info.brideNameAr : this.info.brideNameEn;
  }
}
