package com.wedding.invite.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "photo")
@Getter
@Setter
@NoArgsConstructor
public class Photo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String url;

    private String captionAr;
    private String captionEn;

    private Integer sortOrder = 0;

    public Photo(String url, Integer sortOrder) {
        this.url = url;
        this.sortOrder = sortOrder;
    }
}
