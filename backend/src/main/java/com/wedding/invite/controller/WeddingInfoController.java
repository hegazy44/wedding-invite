package com.wedding.invite.controller;

import com.wedding.invite.entity.WeddingInfo;
import com.wedding.invite.repository.WeddingInfoRepository;
import com.wedding.invite.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
public class WeddingInfoController {

    private final WeddingInfoRepository repository;
    private final FileStorageService fileStorageService;

    public WeddingInfoController(WeddingInfoRepository repository, FileStorageService fileStorageService) {
        this.repository = repository;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping("/wedding-info")
    public WeddingInfo get() {
        return repository.findById(1L).orElseThrow(() -> new IllegalStateException("Wedding info not seeded"));
    }

    @PutMapping("/admin/wedding-info")
    public ResponseEntity<WeddingInfo> update(@RequestBody WeddingInfo incoming) {
        WeddingInfo existing = repository.findById(1L).orElseThrow();
        incoming.setId(1L);
        // Preserve media URLs unless explicitly changed by the dedicated upload endpoints
        if (incoming.getHeroVideoUrl() == null) incoming.setHeroVideoUrl(existing.getHeroVideoUrl());
        if (incoming.getHeroSoundUrl() == null) incoming.setHeroSoundUrl(existing.getHeroSoundUrl());
        WeddingInfo saved = repository.save(incoming);
        return ResponseEntity.ok(saved);
    }

    @PostMapping(value = "/admin/wedding-info/hero-video", consumes = "multipart/form-data")
    public ResponseEntity<WeddingInfo> uploadHeroVideo(@RequestParam("file") MultipartFile file) {
        WeddingInfo existing = repository.findById(1L).orElseThrow();
        String url = fileStorageService.storeVideo(file);
        if (existing.getHeroVideoUrl() != null) {
            fileStorageService.deleteByUrl(existing.getHeroVideoUrl());
        }
        existing.setHeroVideoUrl(url);
        return ResponseEntity.ok(repository.save(existing));
    }

    @PostMapping(value = "/admin/wedding-info/hero-sound", consumes = "multipart/form-data")
    public ResponseEntity<WeddingInfo> uploadHeroSound(@RequestParam("file") MultipartFile file) {
        WeddingInfo existing = repository.findById(1L).orElseThrow();
        String url = fileStorageService.storeAudio(file);
        if (existing.getHeroSoundUrl() != null) {
            fileStorageService.deleteByUrl(existing.getHeroSoundUrl());
        }
        existing.setHeroSoundUrl(url);
        return ResponseEntity.ok(repository.save(existing));
    }
}
