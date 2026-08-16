export interface WeddingInfo {
  id: number;
  groomNameAr: string;
  groomNameEn: string;
  brideNameAr: string;
  brideNameEn: string;
  groomFatherAr: string;
  groomFatherEn: string;
  brideFatherAr: string;
  brideFatherEn: string;
  welcomeMessageAr: string;
  welcomeMessageEn: string;
  weddingDate: string; // ISO yyyy-MM-dd
  startTime: string;   // HH:mm:ss
  endTime: string;     // HH:mm:ss
  venueNameAr: string;
  venueNameEn: string;
  venueAddressAr: string;
  venueAddressEn: string;
  mapsEmbedUrl: string;
  mapsLinkUrl: string;
  dressCodeAr: string;
  dressCodeEn: string;
  whatsappNumber: string;
  heroVideoUrl: string | null;
  heroSoundUrl: string | null;
}

export interface Photo {
  id: number;
  url: string;
  captionAr: string | null;
  captionEn: string | null;
  sortOrder: number;
}

export interface GuestMessage {
  id: number;
  guestName: string;
  message: string;
  createdAt: string; // ISO instant
}
