import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GuestMessage, Photo, WeddingInfo } from '../models/wedding-info.model';

@Injectable({ providedIn: 'root' })
export class WeddingService {
  constructor(private http: HttpClient) {}

  getInfo(): Observable<WeddingInfo> {
    return this.http.get<WeddingInfo>('/api/wedding-info');
  }

  updateInfo(info: WeddingInfo): Observable<WeddingInfo> {
    return this.http.put<WeddingInfo>('/api/admin/wedding-info', info);
  }

  uploadHeroVideo(file: File): Observable<WeddingInfo> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<WeddingInfo>('/api/admin/wedding-info/hero-video', form);
  }

  uploadHeroSound(file: File): Observable<WeddingInfo> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<WeddingInfo>('/api/admin/wedding-info/hero-sound', form);
  }

  getPhotos(): Observable<Photo[]> {
    return this.http.get<Photo[]>('/api/photos');
  }

  uploadPhoto(file: File): Observable<Photo> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post<Photo>('/api/admin/photos', form);
  }

  deletePhoto(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/photos/${id}`);
  }

  reorderPhotos(orderedIds: number[]): Observable<void> {
    return this.http.put<void>('/api/admin/photos/reorder', orderedIds);
  }

  getMessages(): Observable<GuestMessage[]> {
    return this.http.get<GuestMessage[]>('/api/messages');
  }

  postMessage(guestName: string, message: string): Observable<GuestMessage> {
    return this.http.post<GuestMessage>('/api/messages', { guestName, message });
  }

  deleteMessage(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/messages/${id}`);
  }
}
