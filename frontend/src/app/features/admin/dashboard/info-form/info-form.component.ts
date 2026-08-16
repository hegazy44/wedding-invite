import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { WeddingService } from '../../../../core/services/wedding.service';
import { WeddingInfo } from '../../../../core/models/wedding-info.model';

@Component({
  selector: 'app-info-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './info-form.component.html',
  styleUrl: './info-form.component.scss'
})
export class InfoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private weddingService = inject(WeddingService);

  form = this.fb.group({
    groomNameAr: ['', Validators.required],
    groomNameEn: ['', Validators.required],
    brideNameAr: ['', Validators.required],
    brideNameEn: ['', Validators.required],
    groomFatherAr: [''],
    groomFatherEn: [''],
    brideFatherAr: [''],
    brideFatherEn: [''],
    welcomeMessageAr: [''],
    welcomeMessageEn: [''],
    weddingDate: ['', Validators.required],
    startTime: ['19:00', Validators.required],
    endTime: ['23:00', Validators.required],
    venueNameAr: [''],
    venueNameEn: [''],
    venueAddressAr: [''],
    venueAddressEn: [''],
    mapsEmbedUrl: [''],
    mapsLinkUrl: [''],
    dressCodeAr: [''],
    dressCodeEn: [''],
    whatsappNumber: ['']
  });

  loading = signal(true);
  saving = signal(false);
  savedMsg = signal(false);
  uploadingVideo = signal(false);
  uploadingAudio = signal(false);
  currentInfo: WeddingInfo | null = null;

  ngOnInit(): void {
    this.weddingService.getInfo().subscribe((info) => {
      this.currentInfo = info;
      this.form.patchValue({
        ...info,
        startTime: info.startTime?.slice(0, 5),
        endTime: info.endTime?.slice(0, 5)
      });
      this.loading.set(false);
    });
  }

  submit(): void {
    if (this.form.invalid || !this.currentInfo) return;
    this.saving.set(true);
    this.savedMsg.set(false);
    const payload: WeddingInfo = { ...this.currentInfo, ...(this.form.value as any) };
    this.weddingService.updateInfo(payload).subscribe({
      next: (updated) => {
        this.currentInfo = updated;
        this.saving.set(false);
        this.savedMsg.set(true);
        setTimeout(() => this.savedMsg.set(false), 3000);
      },
      error: () => this.saving.set(false)
    });
  }

  onVideoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.uploadingVideo.set(true);
    this.weddingService.uploadHeroVideo(file).subscribe({
      next: (updated) => {
        this.currentInfo = updated;
        this.uploadingVideo.set(false);
      },
      error: () => this.uploadingVideo.set(false)
    });
  }

  onAudioSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.uploadingAudio.set(true);
    this.weddingService.uploadHeroSound(file).subscribe({
      next: (updated) => {
        this.currentInfo = updated;
        this.uploadingAudio.set(false);
      },
      error: () => this.uploadingAudio.set(false)
    });
  }
}
