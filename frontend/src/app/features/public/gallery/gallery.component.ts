import { CommonModule } from '@angular/common';
import { Component, Input, signal } from '@angular/core';
import { Photo } from '../../../core/models/wedding-info.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent {
  @Input({ required: true }) photos: Photo[] = [];
  lightboxPhoto = signal<Photo | null>(null);

  constructor(public lang: LangService) {}

  open(photo: Photo): void {
    this.lightboxPhoto.set(photo);
  }

  close(): void {
    this.lightboxPhoto.set(null);
  }

  caption(photo: Photo): string {
    return (this.lang.isAr() ? photo.captionAr : photo.captionEn) || '';
  }
}
