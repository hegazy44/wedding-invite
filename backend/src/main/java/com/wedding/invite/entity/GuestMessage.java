package com.wedding.invite.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

/**
 * A public well-wish left by a guest (name + short message) - shown on the
 * invitation page as a "guestbook" wall.
 */
@Entity
@Table(name = "guest_message")
@Getter
@Setter
@NoArgsConstructor
public class GuestMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String guestName;

    @Column(nullable = false, length = 500)
    private String message;

    @Column(nullable = false)
    private Instant createdAt;

    public GuestMessage(String guestName, String message) {
        this.guestName = guestName;
        this.message = message;
        this.createdAt = Instant.now();
    }
}
