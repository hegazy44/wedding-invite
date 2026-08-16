import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { WeddingService } from '../../../../core/services/wedding.service';
import { Photo } from '../../../../core/models/wedding-info.model';

@Component({
  selector: 'app-photos-manager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photos-manager.component.html',
  styleUrl: './photos-manager.component.scss'
})
export class PhotosManagerComponent implements OnInit {
  photos = signal<Photo[]>([]);
  loading = signal(true);
  uploading = signal(false);
  errorMsg = signal<string | null>(null);

  constructor(private weddingService: WeddingService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.weddingService.getPhotos().subscribe((photos) => {
      this.photos.set(photos);
      this.loading.set(false);
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (!files || !files.length) return;
    this.errorMsg.set(null);
    this.uploading.set(true);
    Array.from(files).reduce(
      (chain, file) =>
        chain.then(
          () =>
            new Promise<void>((resolve) => {
              this.weddingService.uploadPhoto(file).subscribe({
                next: (photo) => {
                  this.photos.update((list) => [...list, photo]);
                  resolve();
                },
                error: (err) => {
                  this.errorMsg.set(err?.error?.message || 'فشل رفع الصورة');
                  resolve();
                }
              });
            })
        ),
      Promise.resolve()
    ).then(() => {
      this.uploading.set(false);
      input.value = '';
    });
  }

  delete(photo: Photo): void {
    this.weddingService.deletePhoto(photo.id).subscribe(() => {
      this.photos.update((list) => list.filter((p) => p.id !== photo.id));
    });
  }

  move(photo: Photo, direction: -1 | 1): void {
    const list = [...this.photos()];
    const index = list.findIndex((p) => p.id === photo.id);
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= list.length) return;
    [list[index], list[newIndex]] = [list[newIndex], list[index]];
    this.photos.set(list);
    this.weddingService.reorderPhotos(list.map((p) => p.id)).subscribe();
  }
}
