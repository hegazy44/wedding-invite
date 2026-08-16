package com.wedding.invite.controller;

import com.wedding.invite.entity.Photo;
import com.wedding.invite.repository.PhotoRepository;
import com.wedding.invite.service.FileStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PhotoController {

    private final PhotoRepository photoRepository;
    private final FileStorageService fileStorageService;

    public PhotoController(PhotoRepository photoRepository, FileStorageService fileStorageService) {
        this.photoRepository = photoRepository;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping("/photos")
    public List<Photo> list() {
        return photoRepository.findAllByOrderBySortOrderAsc();
    }

    @PostMapping(value = "/admin/photos", consumes = "multipart/form-data")
    public ResponseEntity<Photo> upload(@RequestParam("file") MultipartFile file) {
        String url = fileStorageService.storeImage(file);
        int nextOrder = photoRepository.findAllByOrderBySortOrderAsc().size();
        Photo photo = new Photo(url, nextOrder);
        return ResponseEntity.ok(photoRepository.save(photo));
    }

    @DeleteMapping("/admin/photos/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        Photo photo = photoRepository.findById(id).orElseThrow();
        fileStorageService.deleteByUrl(photo.getUrl());
        photoRepository.delete(photo);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/admin/photos/reorder")
    public ResponseEntity<Void> reorder(@RequestBody List<Long> orderedIds) {
        for (int i = 0; i < orderedIds.size(); i++) {
            Photo photo = photoRepository.findById(orderedIds.get(i)).orElseThrow();
            photo.setSortOrder(i);
            photoRepository.save(photo);
        }
        return ResponseEntity.ok().build();
    }

    @PutMapping("/admin/photos/{id}/caption")
    public ResponseEntity<Photo> setCaption(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Photo photo = photoRepository.findById(id).orElseThrow();
        photo.setCaptionAr(body.get("captionAr"));
        photo.setCaptionEn(body.get("captionEn"));
        return ResponseEntity.ok(photoRepository.save(photo));
    }
}
