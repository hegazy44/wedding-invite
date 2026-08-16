package com.wedding.invite.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Singleton-style entity (always id = 1) holding all editable wedding content.
 */
@Entity
@Table(name = "wedding_info")
@Getter
@Setter
public class WeddingInfo {

    @Id
    private Long id = 1L;

    // Couple names
    private String groomNameAr;
    private String groomNameEn;
    private String brideNameAr;
    private String brideNameEn;

    // Families
    private String groomFatherAr;
    private String groomFatherEn;
    private String brideFatherAr;
    private String brideFatherEn;

    @Column(length = 2000)
    private String welcomeMessageAr;
    @Column(length = 2000)
    private String welcomeMessageEn;

    // Date & time
    private LocalDate weddingDate;
    private LocalTime startTime;
    private LocalTime endTime;

    // Venue
    private String venueNameAr;
    private String venueNameEn;
    private String venueAddressAr;
    private String venueAddressEn;
    @Column(length = 2000)
    private String mapsEmbedUrl;
    @Column(length = 1000)
    private String mapsLinkUrl;

    private String dressCodeAr;
    private String dressCodeEn;

    private String whatsappNumber;

    // Media
    private String heroVideoUrl;
    private String heroSoundUrl;
}
