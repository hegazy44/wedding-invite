import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { WeddingInfo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-family-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './family-intro.component.html',
  styleUrl: './family-intro.component.scss'
})
export class FamilyIntroComponent {
  @Input({ required: true }) info!: WeddingInfo;

  constructor(public lang: LangService) {}

  get welcomeMessage(): string {
    return this.lang.isAr() ? this.info.welcomeMessageAr : this.info.welcomeMessageEn;
  }
  get groomFather(): string {
    return this.lang.isAr() ? this.info.groomFatherAr : this.info.groomFatherEn;
  }
  get brideFather(): string {
    return this.lang.isAr() ? this.info.brideFatherAr : this.info.brideFatherEn;
  }
  get groomName(): string {
    return this.lang.isAr() ? this.info.groomNameAr : this.info.groomNameEn;
  }
  get brideName(): string {
    return this.lang.isAr() ? this.info.brideNameAr : this.info.brideNameEn;
  }
}
